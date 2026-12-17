import Link from "next/link";

export const metadata = { robots: { index: false } };

export default function InvalidPage() {
    return (
        <main className="flex flex-col items-center justify-center min-h-dvh px-5 gap-4 text-center">
            <h1 className="text-2xl font-bold">This link is not valid</h1>
            <p className="text-neutral-dark/80 max-w-md">It may have expired or already been used. Sign up again with the same email and we will send you a new one.</p>
            <div className="w-full max-w-xl">
                <Link href="/notify" className="w-full max-w-xl block text-center text-neutral-dark px-8 py-3 font-medium rounded-lg border-2 border-neutral-dark text-lg bg-primary hover:bg-primary-dark active:bg-primary-darker transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-dark">Get a new link</Link>
                <Link href="/" className="text-neutral-dark text-center px-8 py-3 block font-medium bg-semantic mt-2 rounded-lg border-2 border-neutral-dark text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-dark">Back to home</Link>
            </div>
        </main>
    );
}