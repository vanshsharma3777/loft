import { sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/lib/db";
import { visits } from "@/lib/schema";

const S = z.object({ id: z.uuid(), visitor: z.uuid() });

export async function POST(req: Request) {
  const input = S.safeParse(await req.json().catch(() => null));
  if (!input.success) return new Response(null, { status: 400 });

  await db.insert(visits).values(input.data)
    .onConflictDoUpdate({ target: visits.id, set: { lastSeen: new Date() } });

  const [stats] = await db.select({
    total: sql<number>`count(distinct ${visits.visitor})::int`,
    online: sql<number>`(count(distinct ${visits.visitor}) filter (where ${visits.lastSeen} > now() - interval '70 seconds'))::int`,
    seconds: sql<number>`coalesce(avg(extract(epoch from ${visits.lastSeen} - ${visits.startedAt})), 0)::int`,
  }).from(visits);

  return Response.json(stats);
}
