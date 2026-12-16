import "server-only";
import { turso } from "./db";


export async function rateLimit(key: string, limit: number, windowSeconds: number): Promise<boolean> {
    const now = Math.floor(Date.now() / 1000);
    const result = await turso.execute({
        sql: "INSERT INTO rate_limits(key, window_start, count) VALUES(?, ?, 1) ON CONFLICT(key) DO UPDATE SET count = CASE WHEN window_start <= ? THEN 1 ELSE count + 1 END, window_start = CASE WHEN window_start <= ? THEN ? ELSE window_start END RETURNING count",
        args: [key, now, now - windowSeconds, now - windowSeconds, now],
    });

    return Number(result.rows[0].count) <= limit;
}