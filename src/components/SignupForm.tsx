"use client";
import { useActionState } from "react";
import { signup } from "@/app/actions";
import { SignupState } from "@/lib/signup-state";

export function SignupForm() {
    const [state, formAction, pending] = useActionState<SignupState, FormData>(signup, { status: "idle" });

    const message = {
        "sent": "Check your inbox to confirm your email.",
        "invalid": "That email doesn't look right.",
        "error": "Something went wrong, please try again.",
        "idle": "",
    } as Record<SignupState["status"], string>;

    return (
        <div>
            <form action={formAction}>
                <label htmlFor="email">Email</label>
                <input id="email" type="email" name="email" placeholder="Email" required />
                <label htmlFor="name">Name</label>
                <input id="name" type="text" name="name" placeholder="Name" maxLength={100} />
                <button type="submit" disabled={pending}>Notify me</button>
            </form>
            {state.status !== "idle" && (
                <span role="status">{message[state.status]}</span>
            )}
        </div>
    );
}