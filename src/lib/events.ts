import "server-only";
import { turso } from "./db";
import { cacheLife, cacheTag } from "next/cache";


export type EventRecord = {
    id: number;
    slug: string;
    name: string;
    startsAt: number;
    createdAt: number;
}

export async function getEvent(slug: string): Promise<EventRecord | null> {
    "use cache";
    cacheLife("hours");
    cacheTag("events", `event-${slug}`);
        
    const { rows } = await turso.execute({
        sql: "SELECT id, slug, name, starts_at, created_at from events WHERE slug = (?)",
        args: [slug],
    });

    if (rows.length === 0) {
        return null;
    }

    return {
        id: Number(rows[0].id),
        slug: String(rows[0].slug),
        name: String(rows[0].name),
        startsAt: Number(rows[0].starts_at),
        createdAt: Number(rows[0].created_at)
    };
}