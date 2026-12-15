import "server-only";
import { Resend } from "resend";
import { siteUrl, emailFrom, discountPct } from "./config";

const resend = new Resend(process.env.RESEND_API_KEY);

interface SendVerificationEmailProps {
    to: string;
    token: string;
    eventName: string;
}

export async function sendVerificationEmail({ to, token, eventName }: SendVerificationEmailProps): Promise<boolean> {
    const link = siteUrl + "/verify?token=" + encodeURIComponent(token);
    const { error } = await resend.emails.send({
        from: emailFrom,
        to: to,
        subject: `Confirmation for ${eventName} event`,
        text: `Good day. Thank you for expressing interest to be notified about the ${eventName} event. As promised, below is the link to confirm your email and get your voucher worth ${discountPct}% off at the event. \n\n${link}\n\nNote that the link expires in 24 hours. We hope to see you soon. \nIf you didn't sign up, you can ignore this email. \n\nSena,\nDrizzle Hydration.`,
    });

    if (error) {
        console.error(error);
        return false;
    }

    return true;
}