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
        subject: `Confirm your email for ${eventName}`,
        text: `Good day. Thank you for expressing interest to be notified about the ${eventName}. \n\nAs promised, below is the link to confirm your email and get your voucher worth ${discountPct}% off at the Drizzle Shop. \n\n${link}\n\n Drizzle shop opens on Sunday, 20 December at 7:00 PM GMT, and the voucher can be used at checkout until 11:59 PM GMT that night. \n\nNote that the link expires in 24 hours. If you didn't sign up, you can ignore this email. \n\nSena,\nDrizzle Hydration.`,
    });

    if (error) {
        console.error(error);
        return false;
    }

    return true;
}



interface SendVoucherEmailProps {
    to: string;
    viewToken: string;
    eventName: string;
}

export async function sendVoucherEmail({ to, viewToken, eventName }: SendVoucherEmailProps): Promise<boolean> {
    const link = siteUrl + "/voucher/" + encodeURIComponent(viewToken);

    const { error } = await resend.emails.send({
        from: emailFrom,
        to: to,
        subject: `Your voucher link for ${eventName}`,
        text: `You asked for your voucher link again. \n\n${link}\n\nRedeem this voucher at the Drizzle Shop to get your ${discountPct}% off at checkout. This voucher is valid on Sunday, 20 December, from 7:00 PM until 11:59 PM GMT. Note that the previous link sent no longer works.\n\nIf you didn't ask for this, you can ignore this email. \n\nSena,\nDrizzle Hydration.`,
    });

    if (error) {
        console.error(error);
        return false;
    }

    return true;
}