import { available } from "./tracks";
import { and, eq } from "drizzle-orm";
import { db } from "./db";
import { progress, reviews, attempts } from "./schema";
import { recordDay } from "./activity";
import type { Identity } from "./identity";
import { COMBINED, type Lang } from "./content";

export type Attempt = Pick<typeof attempts.$inferSelect, "left" | "outcome">;
const days = [1, 3, 7, 14, 30];

export async function schedule(owner: Identity, language: Lang, topic: string, correct: boolean) {
  await db.transaction(async tx => {
    const where = and(eq(reviews.actor, owner.actor), eq(reviews.language, language), eq(reviews.topic, topic));
    await tx.insert(reviews).values({ ...owner, language, topic, box: -1, due: new Date() }).onConflictDoNothing();
    const [previous] = await tx.select().from(reviews).where(where).for("update");
    const box = correct ? Math.min(previous.box + 1, days.length - 1) : 0;
    const due = new Date(Date.now() + days[box] * 86_400_000);
    await tx.update(reviews).set({ box, due }).where(where);
  });
}

export async function getProgress(userId: string, language: Lang) {
  const [topics, schedule, [bill]] = await Promise.all([
    db.select().from(progress).where(and(eq(progress.userId, userId), eq(progress.language, language))),
    db.select().from(reviews).where(and(eq(reviews.userId, userId), eq(reviews.language, language))),
    db.select({ outcome: attempts.outcome }).from(attempts).where(and(
      eq(attempts.actor, "account:" + userId), eq(attempts.language, language), eq(attempts.topic, "shop-bill"),
    )),
  ]);
  const verified = topics.filter(t => (t.verifiedAt || t.verified) && available(language, t.topic)).length;
  const unlocked = verified >= COMBINED.needs;
  return {
    done: topics.filter(t => t.markedAt || t.verified).map(t => t.topic),
    review: Object.fromEntries(schedule.map(t => [t.topic, { box: t.box, due: t.due.getTime() }])),
    dueForReview: schedule.filter(t => t.due.getTime() <= Date.now()).map(t => t.topic),
    combined: {
      unlocked, verified, needs: COMBINED.needs, completed: bill?.outcome === "solved",
      gaveUp: bill?.outcome === "gave-up", task: unlocked ? COMBINED.task : undefined,
    },
  };
}

// Unmarking clears only the manual mark. A verified topic stays verified.
export async function setMark(userId: string, language: Lang, topic: string, done: boolean, zone: string) {
  const markedAt = done ? new Date() : null;
  await db.insert(progress).values({ userId, language, topic, markedAt })
    .onConflictDoUpdate({ target: [progress.userId, progress.language, progress.topic], set: { markedAt } });
  if (done) await recordDay(db, userId, zone);
}
