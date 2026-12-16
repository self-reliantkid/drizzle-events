import { redirect } from "next/navigation";
import { Suspense } from "react";
import { confirmEmail } from "../actions";

async function VerifyContent({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
    const { token } = await searchParams;

    if (!token) {
        redirect("/verify/invalid");
    }

    return (
        <div>
            <h1 className="text-2xl font-bold">Confirm your email to get your voucher</h1>
            <form action={confirmEmail}>
                <input type="hidden" name="token" value={token} />
                <button type="submit" className="w-full max-w-xl cursor-pointer block text-center text-neutral-dark px-8 py-3 font-medium rounded-lg border-2 border-neutral-dark text-lg bg-primary hover:bg-primary-dark active:bg-primary-darker transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-dark">Confirm my email</button>
            </form>
        </div>
    );
}


export default function VerifyPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
    return (
        <main className="flex flex-col items-center justify-center min-h-dvh px-5 gap-4 text-center">
            <Suspense fallback="Loading...">
                <VerifyContent searchParams={searchParams} />
            </Suspense>
        </main>
    );
}