import { z } from "zod";
import { body, fail } from "@/lib/api";
import { identity } from "@/lib/identity";
import { getProgress } from "@/lib/store";
import { COMBINED, LANGS } from "@/lib/content";
import { grade, status } from "@/lib/attempts";
import { getChallenge } from "@/lib/challenges";
import { run } from "@/lib/run";

const schema = z.object({
  topic: z.string(), language: z.enum(LANGS),
  code: z.string().max(20000).refine(value => !!value.trim()),
});

export async function POST(req: Request) {
  const b = await body(req, schema);
  if (!b) return fail("Invalid request");
  const combined = b.topic === "combined";
  const task = getChallenge(b.topic, b.language);
  if (!combined && !task) return fail("Unknown topic", 404);
  const key = { ...await identity(), topic: b.topic, language: b.language };
  if (combined && !key.userId) return fail("Sign in to use the combined exercise.", 401);
  if (combined && key.userId && !(await getProgress(key.userId, b.language)).combined.unlocked)
    return fail("Finish 4 topics first", 403);
  if (task && (await status(key)).outcome !== "open")
    return fail("This challenge has ended. Reload to see the result.", 409);

  const result = await run(b.language, b.code).catch(() => null);
  if (!result) return fail("Code runner is unavailable", 502);
  const passed = result.ok && result.stdout.trim() === (task?.expected ?? COMBINED.expected);
  if (!task) return Response.json({ passed, ...result });

  const check = await grade(key, passed);
  if (!check) return fail("This challenge has ended. Reload to see the result.", 409);
  const hint = passed ? null : result.ok || b.code.trim() === task.broken.trim()
    ? task.hint : result.hint;
  return Response.json({ ...result, hint, passed, ...check });
}
