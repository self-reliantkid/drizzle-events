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
            <h1>Confirm your email to get your voucher</h1>
            <form action={confirmEmail}>
                <input type="hidden" name="token" value={token} />
                <button type="submit">Confirm my email</button>
            </form>
        </div>
    );
}


export default function VerifyPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
    return (
        <Suspense fallback="Loading...">
            <VerifyContent searchParams={searchParams} />
        </Suspense>
    );
}