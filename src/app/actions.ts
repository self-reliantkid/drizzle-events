"use server";

import { currentEventSlug } from "@/lib/config";
import { sendVerificationEmail } from "@/lib/email";
import { getEvent } from "@/lib/events";
import { isValidEmail } from "@/lib/normalize";
import { SignupState } from "@/lib/signup-state";
import { createSignup, verifySignup, VerifyResult } from "@/lib/signups";
import { redirect } from "next/navigation";

export async function signup(_prev: unknown, formData: FormData): Promise<SignupState> {
    const emailValue = formData.get("email");
    const email = typeof emailValue === "string" ? emailValue.trim() : "";
    const nameValue = formData.get("name");
    const name = typeof nameValue === "string" ? nameValue.trim().slice(0, 100) || undefined : undefined;

    if (!isValidEmail(email)) {
        return { status: "invalid" };
    }

    try {
        const event = await getEvent(currentEventSlug);

        if (!event) {
            return { status: "error" };
        }

        const result = await createSignup({ eventId: event.id, email: email, name: name });
        if (result.status === "created") {
            const sentEmail = await sendVerificationEmail({ to: email, token: result.token, eventName: event.name });

            if (!sentEmail) {
                return { status: "error" };
            }
        }
    } catch (err) {
        console.error(err);
        return { status: "error" };
    }

    return { status: "sent" };
}


export async function confirmEmail(formData: FormData) {
    const tokenValue = formData.get("token");
    const token = typeof tokenValue === "string" ? tokenValue : "";

    if (!token) {
        redirect("/verify/invalid");
    }

    let result: VerifyResult | null = null;
    let failed = false;

    try {
        result = await verifySignup(token);
    } catch (err) {
        console.error(err);
        failed = true;
    }

    if (failed) {
        redirect("/verify/error");
    }

    if (result && result.status === "verified") {
        redirect("/voucher/" + encodeURIComponent(result.viewToken));
    }

    redirect("/verify/invalid");
}