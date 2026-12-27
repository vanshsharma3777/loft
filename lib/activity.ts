import { activityDays } from "./schema";
import type { db } from "./db";

type Writer = Pick<typeof db, "insert">;

// Trust the server clock. Only the local calendar zone comes from the browser.
export function zoneFor(req: Request) {
  const zone = req.headers.get("x-time-zone");
  if (zone && zone.length < 100) {
    try {
      return new Intl.DateTimeFormat("en", { timeZone: zone }).resolvedOptions().timeZone;
    } catch {}
  }
  return "UTC";
}

export function localDay(timeZone: string, now = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone }).format(now);
}

export async function recordDay(writer: Writer, userId: string, timeZone: string) {
  await writer.insert(activityDays).values({ userId, timeZone, day: localDay(timeZone) })
    .onConflictDoNothing();
}

export function streakFor(days: string[], today: string) {
  const used = new Set(days);
  const day = (offset: number) => new Date(Date.parse(today) - offset * 86400000).toISOString().slice(0, 10);
  const week = Array.from({ length: 7 }, (_, i) => {
    const date = day(6 - i);
    return { date, active: used.has(date) };
  });
  // A learner has until the end of today to extend yesterday's streak.
  const start = used.has(today) ? 0 : 1;
  let count = 0;
  while (used.has(day(start + count))) count++;
  return { count, week };
}
