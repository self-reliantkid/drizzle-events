import "server-only";
import { turso } from "./db";
import { normalizeEmail } from "./normalize";
import { generateToken, hashToken, generateVoucherCode } from "./codes";
import { discountPct } from "./config";

const RESEND_COOLDOWN_SECONDS = 300;

type CreateSignupResult = { status: "exists" } | { status: "created"; token: string } | { status: "resend-verification"; token: string; email: string } | { status: "resend-voucher"; viewToken: string; email: string };

export type VerifyResult = { status: "invalid" } | { status: "verified"; viewToken: string };

interface CreateSignupProps {
    eventId: number;
    email: string;
    name?: string;
}

export async function createSignup({ eventId, email, name }: CreateSignupProps): Promise<CreateSignupResult> {
    const SECONDS_PER_DAY = 24 * 3600;
    const now = Math.floor(Date.now() / 1000);
    const expiresAt = now + SECONDS_PER_DAY
    const normalizedEmail = normalizeEmail(email);
    const token = generateToken();
    const tokenHash = hashToken(token);

    const result = await turso.execute({
        sql: "INSERT into signups(event_id, email, email_normalized, name, verify_token_hash, verify_token_expires_at, created_at, last_emailed_at) VALUES(?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT(event_id, email_normalized) DO NOTHING",
        args: [eventId, email.trim(), normalizedEmail, name ?? null, tokenHash, expiresAt, now, now],
    });

    const rowsAffected = result.rowsAffected;

    if (rowsAffected === 0) {
        const claim = await turso.execute({
            sql: "UPDATE signups SET last_emailed_at = ? WHERE event_id = ? AND email_normalized = ? AND (last_emailed_at IS NULL OR last_emailed_at < ?) RETURNING id, verified_at, email",
            args: [now, eventId, normalizedEmail, now - RESEND_COOLDOWN_SECONDS],
        });

        if (claim.rows.length === 0) {
            return { status: "exists" };
        }

        const signupId = Number(claim.rows[0].id);
        const verifiedAt = claim.rows[0].verified_at;

        if (verifiedAt === null) {
            const tokenUpdate = await turso.execute({
                sql: "UPDATE signups SET verify_token_hash = ?, verify_token_expires_at = ? WHERE id = ? AND verified_at IS NULL",
                args: [tokenHash, expiresAt, signupId],
            });

            if (tokenUpdate.rowsAffected === 0) {
                return { status: "exists" };
            }

            return { status: "resend-verification", token, email: String(claim.rows[0].email) };

        }

        const viewToken = generateToken();

        const voucherUpdate = await turso.execute({
            sql: "UPDATE vouchers SET view_token_hash = ? WHERE signup_id = ?",
            args: [hashToken(viewToken), signupId],
        });

        if (voucherUpdate.rowsAffected === 0) {
            return { status: "exists" };
        }

        return { status: "resend-voucher", viewToken, email: String(claim.rows[0].email) };
    }

    return { status: "created", token };
}


export async function verifySignup(token: string): Promise<VerifyResult> {
    const now = Math.floor(Date.now() / 1000);
    const tokenHash = hashToken(token);
    const tx = await turso.transaction("write");

    try {
        const result = await tx.execute({
            sql: "UPDATE signups set verified_at = ? WHERE verify_token_hash = ? AND verified_at IS NULL AND verify_token_expires_at > ? RETURNING id",
            args: [now, tokenHash, now],
        });

        if (result.rows.length === 0) {
            await tx.rollback();
            return { status: "invalid" };
        }

        const id = Number(result.rows[0].id);

        const voucherResult = await tx.execute({
            sql: "SELECT events.voucher_expires_at FROM signups JOIN events ON events.id = signups.event_id WHERE signups.id = ?",
            args: [id],
        });

        if (voucherResult.rows.length === 0) {
            await tx.rollback();
            throw new Error("Could not create voucher");
        }

        const rawExpiry = voucherResult.rows[0].voucher_expires_at;

        if (rawExpiry === null) {
            await tx.rollback();
            throw new Error("Event has no voucher expiry");
        }

        const voucherExpiresAt = Number(rawExpiry);

        const viewToken = generateToken();
        const viewTokenHash = hashToken(viewToken);

        let created = false;

        for (let i = 0; i < 5; i++) {
            const code = generateVoucherCode();
            const { rowsAffected } = await tx.execute({
                sql: "INSERT INTO vouchers(signup_id, code, view_token_hash, discount_pct, created_at, expires_at) VALUES(?, ?, ?, ?, ?, ?) ON CONFLICT (code) DO NOTHING",
                args: [id, code, viewTokenHash, discountPct, now, voucherExpiresAt],
            });

            if (rowsAffected === 1) {
                created = true;
                break;
            }
        }

        if (!created) {
            await tx.rollback();
            throw new Error("Could not create voucher");
        }

        await tx.commit();
        return { status: "verified", viewToken };

    } finally {
        tx.close();
    }
}