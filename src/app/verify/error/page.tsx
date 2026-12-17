import Link from "next/link";

export const metadata = { robots: { index: false } };

export default function ErrorPage() {
    return (
        <main className="flex flex-col items-center justify-center min-h-dvh px-5 gap-4 text-center">
            <h1 className="text-2xl font-bold">Something went wrong</h1>
            <p className="text-neutral-dark/80 max-w-md">We could not reach our server. Your link has not been used. Wait a moment, then click the link in your email again.</p>
            <div className="w-full max-w-xl">
                <Link href="/" className="w-full max-w-xl block text-center text-neutral-dark px-8 py-3 font-medium rounded-lg border-2 border-neutral-dark text-lg bg-primary hover:bg-primary-dark active:bg-primary-darker transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-dark">Back to home</Link>
            </div>
        </main>
    );
}