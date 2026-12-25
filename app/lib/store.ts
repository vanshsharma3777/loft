import { promises as fs } from "fs";
import path from "path";
// Local development only. Swap for Postgres before deploying.
export interface DB {
  shares: Record<string, unknown>;
  users: Record<string, { done: string[]; review: Record<string, { box: number; due: number }> }>;
}
const file = path.join(process.cwd(), ".data.json");
let queue: Promise<unknown> = Promise.resolve();
export async function read(): Promise<DB> {
  try { return JSON.parse(await fs.readFile(file, "utf8")); }
  catch (e) {
    if ((e as NodeJS.ErrnoException).code === "ENOENT") return { shares: {}, users: {} };
    throw e;
  }
}
export function update<T>(fn: (db: DB) => T): Promise<T> {
  const next = queue.then(async () => {
    const db = await read(); const out = fn(db);
    await fs.writeFile(file, JSON.stringify(db)); return out;
  });
  queue = next.catch(() => {});
  return next;
}
export const user = (db: DB, id: string) => (db.users[id] ??= { done: [], review: {} });
const DAYS = [1, 3, 7, 14, 30];
export function schedule(db: DB, userId: string, topic: string, correct: boolean) {
  const r = user(db, userId).review;
  const box = correct ? Math.min((r[topic]?.box ?? -1) + 1, DAYS.length - 1) : 0;
  r[topic] = { box, due: Date.now() + DAYS[box] * 86_400_000 };
}
