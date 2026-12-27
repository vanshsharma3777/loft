import { readFile } from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";
import { z } from "zod";
import { eq, and } from "drizzle-orm";
import { db, pool } from "../lib/db";
import { attempts, legacyProfiles, shares } from "../lib/schema";
import { LANGS } from "../lib/content";

const legacy = z.strictObject({
  users: z.record(z.string(), z.strictObject({
    done: z.array(z.string()),
    review: z.record(z.string(), z.strictObject({ box: z.number(), due: z.number() })),
  })),
  shares: z.record(z.string(), z.strictObject({
    language: z.enum(LANGS), code: z.string(), visual: z.record(z.string(), z.unknown()).optional(),
  })),
  challenges: z.record(z.string(), z.strictObject({
    left: z.number().int().min(0).max(3),
    outcome: z.enum(["open", "solved", "gave-up", "exhausted"]),
    pending: z.string().optional(),
  })).default({}),
});

async function main() {
  if (!process.env.DATABASE_URL) throw Error();
  const raw = await readFile(".data.json", "utf8");
  const data = legacy.parse(JSON.parse(raw));
  let inserted = 0;
  await db.transaction(async tx => {
    for (const [id, profile] of Object.entries(data.users)) {
      const row = { id, ...profile };
      inserted += (await tx.insert(legacyProfiles).values(row).onConflictDoNothing().returning()).length;
      const [saved] = await tx.select().from(legacyProfiles).where(eq(legacyProfiles.id, id));
      if (!isDeepStrictEqual(saved, row)) throw Error();
    }
    for (const [id, share] of Object.entries(data.shares)) {
      const row = { id, ...share, visual: share.visual ?? null };
      inserted += (await tx.insert(shares).values(row).onConflictDoNothing().returning()).length;
      const [saved] = await tx.select({ id: shares.id, code: shares.code, language: shares.language,
        visual: shares.visual }).from(shares).where(eq(shares.id, id));
      if (!isDeepStrictEqual(saved, row)) throw Error();
    }
    for (const [key, attempt] of Object.entries(data.challenges)) {
      const [id, topic, language] = z.tuple([z.string(), z.string(), z.enum(LANGS)]).parse(key.split(":"));
      const actor = "legacy:" + id;
      const row = { ...attempt, pending: attempt.pending ?? null };
      inserted += (await tx.insert(attempts).values({ actor, topic, language, ...row })
        .onConflictDoNothing().returning()).length;
      const [saved] = await tx.select({ left: attempts.left, pending: attempts.pending, outcome: attempts.outcome })
        .from(attempts).where(and(eq(attempts.actor, actor), eq(attempts.topic, topic), eq(attempts.language, language)));
      if (!isDeepStrictEqual(saved, row)) throw Error();
    }
  });
  console.log("Verified profiles, shares, attempts:", Object.keys(data.users).length,
    Object.keys(data.shares).length, Object.keys(data.challenges).length, "Inserted:", inserted);
}

main().catch(() => {
  console.error("Import failed. Check the database, source format and conflicting rows. No partial import was committed.");
  process.exitCode = 1;
}).finally(() => pool.end());
