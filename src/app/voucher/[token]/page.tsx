import { voucherState, VoucherState } from "@/lib/voucher-state";
import { getVoucher } from "@/lib/vouchers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Ticket } from "@/components/Ticket";
import { PartyIcon } from "@/components/PartyIcon";
import { dateFormat } from "@/lib/format";
import { VoucherQR } from "@/components/VoucherQr";


export const metadata = { robots: { index: false } };

const heading: Record<VoucherState, { title: string; subtitle: string }> = {
    valid: { title: "Congrats!", subtitle: "Your voucher has been issued successfully" },
    redeemed: { title: "Already used", subtitle: "This voucher has already been redeemed" },
    expired: { title: "Expired", subtitle: "This voucher is no longer valid" },
};

const message: Record<VoucherState, string> = {
    "valid": "Redeem this at the Drizzle Shop to get your discount",
    "redeemed": "This voucher has already been used",
    "expired": "This voucher has expired"
};

const tone: Record<VoucherState, string> = {
    valid: "rounded-lg p-3 text-sm bg-success/15",
    redeemed: "rounded-lg p-3 text-sm bg-error/15 font-bold uppercase",
    expired: "rounded-lg p-3 text-sm bg-error/15 font-bold uppercase",
};


function getCurrentUnixTimestamp(): number {
    return Math.floor(Date.now() / 1000);
}


function TopVoucher({ name, state }: { name: string | null, state: VoucherState }) {
    const { title, subtitle } = heading[state];
    return (
        <div className="flex flex-col items-center justify-center gap-2">
            <div className={state === "valid" ? "" : "grayscale opacity-40"}>
                <PartyIcon />
            </div>
            <div className="text-center">
                {name && <p className="text-sm text-neutral-dark/70 mb-1">Hi, {name}</p>}
                <h1 className="text-3xl mb-2 font-semibold">{title}</h1>
                <p className="text-base leading-none text-neutral-dark/80">{subtitle}</p>
            </div>
        </div>
    );
}


async function VoucherContent({ params }: { params: Promise<{ token: string }> }) {
    const { token } = await params;
    const voucher = await getVoucher(token);

    if (!voucher) {
        notFound();
    }

    const state = voucherState(voucher.redeemedAt, voucher.expiresAt, getCurrentUnixTimestamp());

    return (
        <Ticket top={<TopVoucher name={voucher.signupName} state={state} />} bottom={
            <section className="flex flex-col gap-5">
                <dl>
                    <dt className="text-sm text-neutral-dark/70 leading-none font-medium">Event</dt>
                    <dd className="leading-none">{voucher.eventName}</dd>
                </dl>
                <dl>
                    <dt className="text-sm text-neutral-dark/70 leading-none font-medium">Opens</dt>
                    <dd className="leading-none">{dateFormat(voucher.eventStartsAt)}</dd>
                </dl>
                {voucher.expiresAt !== null && (
                    <dl>
                        <dt className="text-sm text-neutral-dark/70 leading-none font-medium">Valid until</dt>
                        <dd className="leading-none">{dateFormat(voucher.expiresAt)}</dd>
                    </dl>
                )}
                <div className="flex justify-between items-center">
                    <dl>
                        <dt className="text-sm text-neutral-dark/70 leading-none font-medium">Voucher Code</dt>
                        <dd className="font-pixel text-3xl tracking-wider">{voucher.code}</dd>
                    </dl>
                    <dl>
                        <dt className="text-sm text-neutral-dark/70 leading-none font-medium">Discount</dt>
                        <dd>{voucher.discountPct}% off</dd>
                    </dl>
                </div>

                <p className={tone[state]}>{message[state]}</p>
            </section>}
            stub={
                state === "valid" ? (
                    <>
                        <VoucherQR value={voucher.code} />
                    </>
                ) : (
                    <div className="size-50 rounded-lg border-2 border-dashed border-neutral-dark/30 flex items-center justify-center">
                        <span className="font-bold uppercase tracking-wider text-neutral-dark/50">Not valid</span>
                    </div>
                )
            }
        />
    );
}


export default function VoucherPage({ params }: { params: Promise<{ token: string }> }) {
    return (
        <main className="flex flex-col items-center justify-center min-h-dvh px-6 py-4">
            <Suspense fallback={<div className="w-full max-w-xl h-96 bg-white rounded-2xl animate-pulse" />}>
                <div className="flex flex-col items-center gap-4 w-full">
                    <VoucherContent params={params} />
                    <p className="text-sm text-neutral-dark/70 text-center max-w-xl">Save or screenshot this page. Lost it? Sign up again with the same email for a new link.</p>
                </div>
            </Suspense>
        </main>
    );
}