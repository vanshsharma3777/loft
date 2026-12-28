import { invalidate } from "./read-cache";
import { randomUUID } from "node:crypto";
import { and, eq } from "drizzle-orm";
import { db } from "./db";
import { attempts, progress } from "./schema";
import type { Identity } from "./identity";
import type { Attempt } from "./store";
import type { Lang } from "./content";

type Key = Identity & { topic: string; language: Lang };
type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];
function match(key: Key) {
  return and(eq(attempts.actor, key.actor), eq(attempts.language, key.language), eq(attempts.topic, key.topic));
}
async function lock(tx: Transaction, key: Key) {
  await tx.insert(attempts).values(key).onConflictDoNothing();
  const [row] = await tx.select().from(attempts).where(match(key)).for("update");
  return row;
}
function visible({ left, outcome }: Attempt): Attempt {
  return { left, outcome };
}
export async function status(key: Key): Promise<Attempt> {
  const [row] = await db.select().from(attempts).where(match(key));
  return row ? visible(row) : { left: 3, outcome: "open" };
}

export async function grade(key: Key, passed: boolean) {
  const result = await db.transaction(async tx => {
    const current = await lock(tx, key);
    if (current.outcome !== "open") return null;
    if (!passed) {
      const receipt = current.pending ?? randomUUID();
      await tx.update(attempts).set({ pending: receipt }).where(match(key));
      return { receipt, attempt: visible(current) };
    }
    const [row] = await tx.update(attempts).set({
      left: current.left - 1, pending: null, outcome: "solved",
    }).where(match(key)).returning();
    if (key.userId) {
      const { userId, language, topic } = key;
      await tx.insert(progress).values({ userId, language, topic, verified: true, verifiedAt: new Date() })
        .onConflictDoUpdate({
          target: [progress.userId, progress.language, progress.topic],
          set: { verified: true, verifiedAt: new Date() },
        });
    }
    return { attempt: visible(row) };
  });
  if (key.userId && passed) await invalidate(key.userId, "progress:" + key.language);
  return result;
}

// Spend a failed check only when the browser acknowledges its receipt.
export function finish(key: Key, receipt?: string) {
  return db.transaction(async tx => {
    const current = await lock(tx, key);
    if (current.outcome !== "open" || (receipt && receipt !== current.pending)) return visible(current);
    const left = receipt ? current.left - 1 : current.left;
    const [row] = await tx.update(attempts).set({
      left, pending: null, outcome: !receipt ? "gave-up" : left === 0 ? "exhausted" : "open",
    }).where(match(key)).returning();
    return visible(row);
  });
}

export async function saveBill(userId: string, language: Lang, outcome: "gave-up" | "solved", topic = "shop-bill") {
  const key = { userId, actor: "account:" + userId, language, topic };
  await db.transaction(async tx => {
    const current = await lock(tx, key);
    if (current.outcome !== "solved" && current.outcome !== outcome) {
      await tx.update(attempts).set({ outcome }).where(match(key));
    }
  });
  await invalidate(userId, "progress:" + language);
}
