import { voucherState, VoucherState } from "@/lib/voucher-state";
import { getVoucher } from "@/lib/vouchers";
import { notFound } from "next/navigation";
import { Suspense } from "react";


async function VoucherContent({ params }: { params: Promise<{ token: string }> }) {
    const { token } = await params;
    const voucher = await getVoucher(token);

    if (!voucher) {
        notFound();
    }

    const state = voucherState(voucher.redeemedAt, voucher.expiresAt, Math.floor(Date.now() / 1000));

    const message: Record<VoucherState, string> = {
        "valid": "Show this at the event to get your discount",
        "redeemed": "This voucher has already been used",
        "expired": "This voucher has expired"
    };

    return (
        <section>
            {voucher.signupName && (
                <h1>Hi, {voucher.signupName}</h1>
            )}

            <h1>{voucher.discountPct}% off.</h1>
            <h2>{voucher.code}</h2>
            <h2>{voucher.eventName}</h2>
            <h2>{new Date(voucher.eventStartsAt * 1000).toISOString()}</h2>
            <p>{message[state]}</p>
        </section>
    );
}


export default function VoucherPage({ params }: { params: Promise<{ token: string }> }) {
    return (
        <Suspense fallback="Loading...">
            <VoucherContent params={params} />
        </Suspense>
    );
}