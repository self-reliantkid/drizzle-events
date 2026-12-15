import "server-only";
import { turso } from "./db";
import { normalizeEmail } from "./normalize";
import { generateToken, hashToken } from "./codes";

type CreateSignupResult = { status: "exists" } | { status: "created"; token: string };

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