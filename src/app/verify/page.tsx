import { redirect } from "next/navigation";
import { Suspense } from "react";
import { confirmEmail } from "../actions";
import { discountPct } from "@/lib/config";
import { ConfirmButton } from "@/components/ConfirmButton";

export const metadata = { robots: { index: false } };

async function VerifyContent({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
    const { token } = await searchParams;

    if (!token) {
        redirect("/verify/invalid");
    }

    return (
        <>
            <h1 className="text-2xl font-bold">Confirm your email</h1>
            <p className="text-neutral-dark/80 max-w-md">Tap the button below to confirm your email and get your {discountPct}% voucher.</p>
            <div className="w-full max-w-xl">
                <form action={confirmEmail}>
                    <input type="hidden" name="token" value={token} />
                    <ConfirmButton />
                </form>
            </div>
        </>
    );
}


export default function VerifyPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
    return (
        <main className="flex flex-col items-center justify-center min-h-dvh px-5 gap-4 text-center">
            <Suspense fallback={<p>Loading...</p>}>
                <VerifyContent searchParams={searchParams} />
            </Suspense>
        </main>
    );
}