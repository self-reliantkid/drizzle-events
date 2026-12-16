import { createClient } from "@libsql/client";
import * as fs from "node:fs/promises";

const slug = process.argv[2];
if (!slug) {
    console.error("Usage: node db/export.mjs <event-slug>");
    process.exit(1);
}

const turso = createClient({
    url: process.env.TURSO_DATABASE_URL,
    authToken: process.env.TURSO_AUTH_TOKEN
});


function csvCell(value) {
    let text = value === null || value === undefined ? "" : String(value);
    if (/^[=+\-@\t\r]/.test(text)) {
        text = `'${text}`;
    }
    text = text.replaceAll('"', '""');
    return `"${text}"`;
}


const dateFormatter = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Africa/Accra",
});


try {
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

    const rows = result.rows;
    const header = [
        "Name",
        "Email",
        "Signed up",
        "Confirmed",
        "Voucher code",
        "Redeemed",
    ];

    let confirmedCount = 0;
    let voucherCount = 0;
    let redeemedCount = 0;

    const lines = [header.map(csvCell).join(",")];

    for (const row of rows) {
        const isConfirmed = row.verified_at !== null && row.verified_at !== undefined;
        const hasVoucher = row.code !== null && row.code !== undefined && row.code !== "";
        const isRedeemed = row.redeemed_at !== null && row.redeemed_at !== undefined;

        if (isConfirmed) confirmedCount++;
        if (hasVoucher) voucherCount++;
        if (isRedeemed) redeemedCount++;

        const signedUp =
            row.created_at !== null && row.created_at !== undefined
                ? dateFormatter.format(new Date(Number(row.created_at) * 1000))
                : "";

        const values = [
            row.name,
            row.email,
            signedUp,
            isConfirmed ? "Yes" : "No",
            row.code ?? "",
            isRedeemed ? "Yes" : "No",
        ];

        lines.push(values.map(csvCell).join(","));
    }

    await fs.mkdir("exports", { recursive: true });
    const dateStr = new Date().toISOString().slice(0, 10);
    const filePath = `exports/signups-${dateStr}.csv`;

    await fs.writeFile(filePath, "\uFEFF" + lines.join("\n"), "utf8");

    console.log(`Exported to ${filePath}`);
    console.log(`Total signups: ${rows.length}`);
    console.log(`Confirmed: ${confirmedCount}`);
    console.log(`With voucher: ${voucherCount}`);
    console.log(`Redeemed: ${redeemedCount}`);
} catch (err) {
    console.error(err);
    process.exitCode = 1;
} finally {
    turso.close();
}