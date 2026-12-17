"use client";
import { useActionState } from "react";
import { signup } from "@/app/actions";
import { SignupState } from "@/lib/signup-state";
import { BackButton } from "./BackButton";
import Link from "next/link";


export function SignupForm() {
    const [state, formAction, pending] = useActionState<SignupState, FormData>(signup, { status: "idle" });

    const message: Record<SignupState["status"], string> = {
        "sent": "",
        "invalid": "That email doesn't look right.",
        "error": "Something went wrong, please try again.",
        "idle": "",
        "limited": "Too many attempts. Please wait a few minutes and try again.",
        "busy": "We're at capacity today. Please try again tomorrow.",
    };

    const tone: Record<SignupState["status"], string> = {
        sent: "",
        invalid: "mt-4 rounded-lg p-3 text-sm bg-error/15",
        error: "mt-4 rounded-lg p-3 text-sm bg-error/15",
        limited: "mt-4 rounded-lg p-3 text-sm bg-error/15",
        busy: "mt-4 rounded-lg p-3 text-sm bg-error/15",
        idle: "",
    };

    if (state.status === "sent") {
        return (
            <div className="max-w-xl w-full my-auto">
                <div className="flex flex-col items-center gap-4 rounded-lg bg-white p-8 border border-black/10 text-center">
                    <h1 className="text-3xl font-bold">Check your inbox</h1>
                    <p className="text-neutral-dark/80 max-w-md">We sent a link to confirm your email. It works for 24 hours. If you do not see it, check your spam folder. Typed the wrong email? Refresh this page to try again.</p>
                    <Link href="/" className="block w-full text-center text-neutral-dark px-8 py-3 font-medium rounded-lg border-2 border-neutral-dark text-lg bg-primary hover:bg-primary-dark active:bg-primary-darker transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-dark">Back to home</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-xl w-full mx-auto">
            <div className="mb-6">
                <BackButton />
                <h1 className="text-4xl font-medium text-neutral-dark tracking-tight">Get Notified</h1>
            </div>

            <div className="flex flex-col gap-7 rounded-lg bg-white p-5 border border-black/10 mb-6">
                <div className="flex gap-4">
                    <div className="text-3xl tracking-tight flex h-6 w-6 justify-center shrink-0">1. </div>
                    <dl>
                        <dt className="font-medium ">Enter your email:</dt>
                        <dd className="text-sm leading-tight">Fill the form below with your name and email and click Notify me.</dd>
                    </dl>
                </div>
                <div className="flex gap-4">
                    <div className="text-3xl tracking-tight flex h-6 w-6 justify-center shrink-0">2. </div>
                    <dl>
                        <dt className="font-medium">Confirm inbox:</dt>
                        <dd className="text-sm leading-tight">Check your email inbox (or spam) for an email from Drizzle Events.</dd>
                    </dl>
                </div>
                <div className="flex gap-4">
                    <div className="text-3xl tracking-tight flex h-6 w-6 justify-center shrink-0">3. </div>
                    <dl>
                        <dt className="font-medium">Get voucher:</dt>
                        <dd className="text-sm leading-tight">Click the link in the email and tap Confirm to get access to your voucher.</dd>
                    </dl>
                </div>
            </div>

            <form action={formAction} className="rounded-lg bg-white p-5 flex flex-col gap-6 border border-black/10">
                <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-medium text-neutral-dark">Email <span className="text-error">*</span>
                    </label>
                    <input id="email" type="email" name="email" placeholder="example@email.com" required className="h-11 px-3 border border-black/15 focus:border-neutral-dark rounded-sm text-sm text-neutral-dark placeholder:text-black/45 outline-none focus:ring-2 focus:ring-primary" />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs font-medium text-neutral-dark">Name</label>
                    <input id="name" type="text" name="name" placeholder="John Doe" maxLength={100} className="h-11 px-3 border border-black/15 focus:border-neutral-dark rounded-sm text-sm text-neutral-dark placeholder:text-black/45 outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <button type="submit" disabled={pending} className="w-full py-4 bg-primary text-neutral-dark text-sm tracking-[1px] font-semibold rounded-sm uppercase hover:bg-primary-dark active:bg-primary-darker transition-colors cursor-pointer disabled:bg-black/20 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-dark">{pending ? "Sending..." : "Notify me"}</button>
            </form>
            <div role="status" className={tone[state.status]}>{message[state.status]}</div>
        </div>
    );
}