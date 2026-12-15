import "server-only";
import { randomBytes, createHash, randomInt } from "node:crypto";

const VOUCHER_PREFIX = "DGR-";
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateToken(): string {
    return randomBytes(32).toString("base64url");
}


export function hashToken(token: string): string {
    return createHash("sha256").update(token).digest("hex");
}


export function generateVoucherCode(): string {
    let random = "";

    for (let i = 0; i < 6; i++) {
        random += ALPHABET[randomInt(ALPHABET.length)];
    }

    return VOUCHER_PREFIX + random;
}

