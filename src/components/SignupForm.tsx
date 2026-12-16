"use client";
import { useActionState } from "react";
import { signup } from "@/app/actions";
import { SignupState } from "@/lib/signup-state";
import { BackButton } from "./BackButton";

export function SignupForm() {
    const [state, formAction, pending] = useActionState<SignupState, FormData>(signup, { status: "idle" });

    const message: Record<SignupState["status"], string> = {
        "sent": "Check your inbox (or spam folder) to confirm your email.",
        "invalid": "That email doesn't look right.",
        "error": "Something went wrong, please try again.",
        "idle": "",
        "limited": "Too many attempts. Please wait a few minutes and try again.",
        "busy": "We're at capacity today. Please try again tomorrow.",
    };

    const tone: Record<SignupState["status"], string> = {
        sent: "mt-4 rounded-lg p-3 text-sm bg-success/15",
        invalid: "mt-4 rounded-lg p-3 text-sm bg-error/15",
        error: "mt-4 rounded-lg p-3 text-sm bg-error/15",
        limited: "mt-4 rounded-lg p-3 text-sm bg-error/15",
        busy: "mt-4 rounded-lg p-3 text-sm bg-error/15",
        idle: "",
    };

    return (
        <div className="max-w-xl w-full mx-auto">
            <div className="mb-8">
                <BackButton />
                <h1 className="text-4xl font-medium text-neutral-dark tracking-tight">Get Notified</h1>
            </div>
            <form action={formAction} className="rounded-lg bg-white p-6 flex flex-col gap-6 border border-black/10">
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