import "server-only";
import { turso } from "./db";
import { normalizeEmail } from "./normalize";
import { generateToken, hashToken, generateVoucherCode } from "./codes";
import { discountPct } from "./config";

type CreateSignupResult = { status: "exists" } | { status: "created"; token: string };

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
        sql: "INSERT into signups(event_id, email, email_normalized, name, verify_token_hash, verify_token_expires_at, created_at) VALUES(?, ?, ?, ?, ?, ?, ?) ON CONFLICT(event_id, email_normalized) DO NOTHING",
        args: [eventId, email.trim(), normalizedEmail, name ?? null, tokenHash, expiresAt, now],
    });

    const rowsAffected = result.rowsAffected;

    if (rowsAffected === 0) {
        return { status: "exists" }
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
        const viewToken = generateToken();
        const viewTokenHash = hashToken(viewToken);

        let created = false;

        for (let i = 0; i < 5; i++) {
            const code = generateVoucherCode();
            const { rowsAffected } = await tx.execute({
                sql: "INSERT INTO vouchers(signup_id, code, view_token_hash, discount_pct, created_at) VALUES(?, ?, ?, ?, ?) ON CONFLICT (code) DO NOTHING",
                args: [id, code, viewTokenHash, discountPct, now],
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