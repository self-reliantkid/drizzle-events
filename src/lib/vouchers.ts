import "server-only";

import { hashToken } from "./codes";
import { turso } from "./db";

export type VoucherRecord = {
    code: string;
    discountPct: number;
    expiresAt: number | null;
    redeemedAt: number | null;
    signupName: string | null;
    eventName: string;
    eventStartsAt: number;
};


export async function getVoucher(viewToken: string): Promise<VoucherRecord | null> {
    const viewTokenHash = hashToken(viewToken);
    const result = await turso.execute({
        sql: "SELECT vouchers.code, vouchers.discount_pct, vouchers.expires_at, vouchers.redeemed_at, signups.name AS signup_name, events.name AS event_name, events.starts_at AS event_starts_at FROM vouchers JOIN signups ON signups.id = vouchers.signup_id JOIN events ON events.id = signups.event_id WHERE vouchers.view_token_hash = ?",
        args: [viewTokenHash],
    });

    if (result.rows.length === 0) {
        return null;
    }

    const row = result.rows[0];

    const voucher: VoucherRecord = {
        code: String(row.code),
        discountPct: Number(row.discount_pct),
        expiresAt: row.expires_at === null ? null : Number(row.expires_at),
        redeemedAt: row.redeemed_at === null ? null : Number(row.redeemed_at),
        signupName: row.signup_name === null ? null : String(row.signup_name),
        eventName: String(row.event_name),
        eventStartsAt: Number(row.event_starts_at),
    }

    return voucher;
}