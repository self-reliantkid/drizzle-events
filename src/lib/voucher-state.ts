export type VoucherState = "valid" | "redeemed" | "expired";


export function voucherState(redeemedAt: number | null, expiresAt: number | null, time: number): VoucherState {
    if (redeemedAt !== null) {
        return "redeemed";
    }

    if (expiresAt !== null && expiresAt < time) {
        return "expired";
    }

    return "valid";
}