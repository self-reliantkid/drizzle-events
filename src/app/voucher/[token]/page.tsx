import { voucherState, VoucherState } from "@/lib/voucher-state";
import { getVoucher } from "@/lib/vouchers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Ticket } from "@/components/Ticket";
import { PartyIcon } from "@/components/PartyIcon";
import { dateFormat } from "@/lib/format";


function getCurrentUnixTimestamp(): number {
    return Math.floor(Date.now() / 1000);
}

async function VoucherContent({ params }: { params: Promise<{ token: string }> }) {
    const { token } = await params;
    const voucher = await getVoucher(token);

    if (!voucher) {
        notFound();
    }

    const state = voucherState(voucher.redeemedAt, voucher.expiresAt, getCurrentUnixTimestamp());

    const message: Record<VoucherState, string> = {
        "valid": "Show this at the event to get your discount",
        "redeemed": "This voucher has already been used",
        "expired": "This voucher has expired"
    };

    return (
        <section className="flex flex-col gap-5">

            <dl>
                <dt className="text-sm text-neutral-dark/60 leading-none font-medium">Event</dt>
                <dd className="leading-none">{voucher.eventName}</dd>
            </dl>

            <dl>
                <dt className="text-sm text-neutral-dark/60 leading-none font-medium">Date & Time</dt>
                <dd className="leading-none">{dateFormat(voucher.eventStartsAt)}</dd>
            </dl>

            <div className="flex justify-between items-center">
                <dl>
                    <dt className="text-sm text-neutral-dark/60 leading-none font-medium">Voucher Code</dt>
                    <dd className="font-pixel text-3xl tracking-wider">{voucher.code}</dd>
                </dl>
                <dl>
                    <dt className="text-sm text-neutral-dark/60 leading-none font-medium">Discount</dt>
                    <dd>{voucher.discountPct}% off</dd>
                </dl>
            </div>

            <dl className={`rounded-lg p-3 text-sm ${state === "valid" ? "bg-success/15" : "bg-error/15"}`}>
                <dd>{message[state]}</dd>
            </dl>
        </section>
    );
}

export function TopVoucher() {
    return (
        <div className="flex flex-col items-center justify-center gap-2">
            <PartyIcon />
            <div className="text-center">
                <h1 className="text-3xl mb-1">Congrats!</h1>
                <p className="text-base leading-none text-neutral-dark/80">Your voucher has been issued successfully</p>
            </div>
        </div>
    );
}


export default function VoucherPage({ params }: { params: Promise<{ token: string }> }) {
    return (
        <main className="flex flex-col items-center min-h-dvh px-6 py-4">
            <Suspense fallback="Loading...">
                <Ticket top={<TopVoucher />} bottom={<VoucherContent params={params} />} />
            </Suspense >
        </main>
    );
}