import { createClient } from "@libsql/client";
import * as fs from "node:fs/promises";

const dbMigration = await fs.readFile("db/migrations/001_init.sql", "utf-8");

const turso = createClient({
    url: process.env.TURSO_DATABASE_URL,
    authToken: process.env.TURSO_AUTH_TOKEN
});

try {
    await turso.executeMultiple(dbMigration);
    console.log("Migration complete")
} catch (err) {
    console.error(err);
    process.exitCode = 1;
} finally {
    turso.close()
}   