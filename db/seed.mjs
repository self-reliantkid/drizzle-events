import { createClient } from "@libsql/client";

const turso = createClient({
    url: process.env.TURSO_DATABASE_URL,
    authToken: process.env.TURSO_AUTH_TOKEN,
});

const startsAt = Math.floor(new Date("2026-12-20T15:00:00Z").getTime() / 1000);
const createdAt = Math.floor(Date.now() / 1000);

try {
    const seed = await turso.execute({
        sql: "INSERT OR IGNORE INTO events(slug, name, starts_at, created_at) VALUES(?, ?, ?, ?)",
        args: ["generis-release", "Drizzle Generis Release", startsAt, createdAt],
    });
    console.log("Seed complete");
    console.log(seed.rowsAffected);
} catch (err) {
    console.error(err);
    process.exitCode = 1;
} finally {
    turso.close();
}