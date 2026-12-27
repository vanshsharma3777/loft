import { and, eq } from "drizzle-orm";
import { db } from "./db";
import { progress, reviews, attempts } from "./schema";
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
  const [topics, schedule] = await Promise.all([
    db.select().from(progress).where(and(eq(progress.userId, userId), eq(progress.language, language))),
    db.select().from(reviews).where(and(eq(reviews.userId, userId), eq(reviews.language, language))),
  ]);
  const unlocked = topics.filter(t => t.verified).length >= COMBINED.needs;
  return {
    done: topics.map(t => t.topic),
    review: Object.fromEntries(schedule.map(t => [t.topic, { box: t.box, due: t.due.getTime() }])),
    dueForReview: schedule.filter(t => t.due.getTime() <= Date.now()).map(t => t.topic),
    combined: unlocked ? { unlocked, task: COMBINED.task } : { unlocked },
  };
}
