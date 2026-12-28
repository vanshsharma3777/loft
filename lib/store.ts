import { cached, invalidate } from "./read-cache";
import { levels } from "./levels";
import { inArray } from "drizzle-orm";
import { available } from "./tracks";
import { and, eq } from "drizzle-orm";
import { db } from "./db";
import { progress, reviews, attempts } from "./schema";
import { recordDay } from "./activity";
import type { Identity } from "./identity";
import { type Lang } from "./content";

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
  if (owner.userId) await invalidate(owner.userId, "progress:" + language);
}

export async function progressView(userId: string, language: Lang) {
  const data = await cached(userId, "progress:" + language, () => getProgress(userId, language));
  const dueForReview = Object.entries(data.review).filter(([, r]) => r.due <= Date.now()).map(([topic]) => topic);
  return { ...data, dueForReview };
}

// Keep unlock checks on the authoritative database.
export async function getProgress(userId: string, language: Lang) {
  const [topics, schedule, saved] = await Promise.all([
    db.select().from(progress).where(and(eq(progress.userId, userId), eq(progress.language, language))),
    db.select().from(reviews).where(and(eq(reviews.userId, userId), eq(reviews.language, language))),
    db.select({ topic: attempts.topic, outcome: attempts.outcome }).from(attempts).where(and(
      eq(attempts.actor, "account:" + userId), eq(attempts.language, language), inArray(attempts.topic, levels(language).map(l => l.save)),
    )),
  ]);
  const passedTopics = topics.filter(t => (t.verifiedAt || t.verified) && available(language, t.topic)).map(t => t.topic);
  const verified = passedTopics.length;
  let previous = true;
  const stages = levels(language).map(level => {
    const outcome = saved.find(s => s.topic === level.save)?.outcome;
    const missing = level.needs.filter(id => !passedTopics.includes(id));
    const completed = outcome === "solved";
    const unlocked = completed || (previous && !missing.length && verified >= level.passes);
    const blockedByLevel = !previous;
    previous = completed;
    return { ...level, missing, unlocked, completed, gaveUp: outcome === "gave-up", blockedByLevel };
  });
  const bill = stages[0];
  return {
    verifiedTopics: passedTopics,
    levels: stages,
    done: topics.filter(t => t.markedAt || t.verified).map(t => t.topic),
    review: Object.fromEntries(schedule.map(t => [t.topic, { box: t.box, due: t.due.getTime() }])),
    dueForReview: schedule.filter(t => t.due.getTime() <= Date.now()).map(t => t.topic),
    combined: {
      unlocked: bill.unlocked, verified, needs: bill.passes, completed: bill.completed,
      gaveUp: bill.gaveUp, task: bill.unlocked ? bill.task : undefined,
    },
  };
}

// Unmarking clears only the manual mark. A verified topic stays verified.
export async function setMark(userId: string, language: Lang, topic: string, done: boolean, zone: string) {
  const markedAt = done ? new Date() : null;
  await db.insert(progress).values({ userId, language, topic, markedAt })
    .onConflictDoUpdate({ target: [progress.userId, progress.language, progress.topic], set: { markedAt } });
  try {
    if (done) await recordDay(db, userId, zone);
  } finally {
    await invalidate(userId, "progress:" + language, "activity");
  }
}
