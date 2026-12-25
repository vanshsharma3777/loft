import { z } from "zod";
import { body, fail } from "../../../lib/api";
import { read, update, user } from "../../../lib/store";
import { COMBINED, findTopic, LANGS } from "../../../lib/content";
import { run } from "../../../lib/run";

// Checks "break it, fix it" tasks and the combined exercise.
const S = z.object({ userId: z.uuid(), topic: z.string(), language: z.enum(LANGS), code: z.string().max(20000) });
export async function POST(req: Request) {
  const b = await body(req, S);
  if (!b) return fail("Invalid request");
  const combined = b.topic === "combined";
  const expected = combined ? COMBINED.expected : findTopic(b.topic)?.expected;
  if (!expected) return fail("Unknown topic", 404);
  if (combined && ((await read()).users[b.userId]?.done.length ?? 0) < COMBINED.needs)
    return fail("Finish 4 topics first", 403);
  try {
    const result = await run(b.language, b.code);
    const passed = result.ok && result.stdout.trim() === expected;
    if (passed && !combined) await update((db) => {
      const u = user(db, b.userId);
      if (!u.done.includes(b.topic)) u.done.push(b.topic);
    });
    return Response.json({ passed, ...result });
  } catch { return fail("Code runner is unavailable", 502); }
}

