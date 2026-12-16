"use server";

import { currentEventSlug } from "@/lib/config";
import { sendVerificationEmail, sendVoucherEmail } from "@/lib/email";
import { getEvent } from "@/lib/events";
import { isValidEmail } from "@/lib/normalize";
import { SignupState } from "@/lib/signup-state";
import { createSignup, verifySignup, VerifyResult } from "@/lib/signups";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { rateLimit } from "@/lib/ratelimit";


export async function signup(_prev: unknown, formData: FormData): Promise<SignupState> {
    const emailValue = formData.get("email");
    const email = typeof emailValue === "string" ? emailValue.trim() : "";
    const nameValue = formData.get("name");
    const name = typeof nameValue === "string" ? nameValue.trim().slice(0, 100) || undefined : undefined;

    if (!isValidEmail(email)) {
        return { status: "invalid" };
    }

    try {
        const request = await headers();

        const ip = (request.get("x-real-ip") ?? request.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";

        const allowed = await rateLimit("signup:ip:" + ip, 20, 600);

        if (!allowed) {
            return { status: "limited" };
        }

        const event = await getEvent(currentEventSlug);

        if (!event) {
            return { status: "error" };
        }

        const result = await createSignup({ eventId: event.id, email: email, name: name });

        if (result.status !== "exists") {
            const emailAllowed = await rateLimit("emails:daily", 90, 86400);

            if (!emailAllowed) {
                return { status: "busy" };
            }
        }

        if (result.status === "created" || result.status === "resend-verification") {
            const to = result.status === "created" ? email : result.email

            const sentEmail = await sendVerificationEmail({ to: to, token: result.token, eventName: event.name });

            if (!sentEmail) {
                return { status: "error" };
            }
        }

        if (result.status === "resend-voucher") {
            const resentVoucherEmail = await sendVoucherEmail({ to: result.email, viewToken: result.viewToken, eventName: event.name });

            if (!resentVoucherEmail) {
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