import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/lib/ratelimit";
import { turso } from "@/lib/db";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Accra",
});

function isAuthorized(authHeader: string | null): boolean {
    const secret = process.env.SHEET_SYNC_SECRET;
    if (!secret || !authHeader) return false;

    const expected = `Bearer ${secret}`;
    const a = Buffer.from(authHeader);
    const b = Buffer.from(expected);
    if (a.length !== b.length) return false;

    return timingSafeEqual(a, b);
}


export async function GET(req: NextRequest) {
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
    const authHeader = req.headers.get("authorization");

    if (!isAuthorized(authHeader)) {
        const allowed = await rateLimit(`sheet-sync:${ip}`, 10, 60);
        return NextResponse.json(
            { error: allowed ? "Unauthorized" : "Too many requests" },
            {
                status: allowed ? 401 : 429,
                headers: { "Cache-Control": "no-store" },
            }
        );
    }

    const slug = req.nextUrl.searchParams.get("event") ?? "generis-release";

    const result = await turso.execute({
        sql: `
        SELECT signups.name, signups.email, signups.created_at, signups.verified_at,
               vouchers.code, vouchers.redeemed_at
        FROM signups
        JOIN events ON events.id = signups.event_id
        LEFT JOIN vouchers ON vouchers.signup_id = signups.id
        WHERE events.slug = ?
        ORDER BY signups.created_at
      `,
        args: [slug],
    });

    const rows = result.rows.map((row) => [
        row.name ?? "",
        row.email ?? "",
        row.created_at !== null && row.created_at !== undefined
            ? dateFormatter.format(new Date(Number(row.created_at) * 1000))
            : "",
        row.verified_at !== null && row.verified_at !== undefined ? "Yes" : "No",
        row.code ?? "",
        row.redeemed_at !== null && row.redeemed_at !== undefined ? "Yes" : "No",
    ]);

    return NextResponse.json(
        {
            headers: ["Name", "Email", "Signed up", "Confirmed", "Voucher code", "Redeemed"],
            rows,
        },
        { headers: { "Cache-Control": "no-store" } }
    );

}