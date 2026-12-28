import { guarded, limitedRunner, consume } from "@/lib/rate-limit";
import { checkExercise } from "@/lib/exercises";
import { levels } from "@/lib/levels";
import { run } from "@/lib/run";
import { z } from "zod";
import { body, fail } from "@/lib/api";
import { identity } from "@/lib/identity";
import { getProgress } from "@/lib/store";
import { LANGS } from "@/lib/content";
import { grade, status, saveBill } from "@/lib/attempts";
import { getChallenge } from "@/lib/challenges";

const schema = z.object({
  topic: z.string().min(1).max(80), language: z.enum(LANGS),
  code: z.string().max(20000).refine(value => !!value.trim()),
});

export const POST = guarded(async (req: Request) => {
  const b = await body(req, schema);
  if (!b) return fail("Invalid request");
  const level = levels(b.language).find(l => l.page === b.topic);
  const task = getChallenge(b.topic, b.language);
  const key = { ...await identity(), topic: b.topic, language: b.language };
  const execute = limitedRunner(req, key.userId);
  if (level) {
    if (!key.userId) return fail("Sign in to use the combined exercise.", 401);
    if (!(await getProgress(key.userId, b.language)).levels[level.n - 1].unlocked)
      return fail("This level is still locked.", 403);
    // One check counts once, however many hidden tests run.
    await consume(req, key.userId, "run");
    const check = await checkExercise(level.n, b.language, b.code, run);
    if (check.passed) await saveBill(key.userId, b.language, "solved", level.save);
    return Response.json(check);
  }
  if (!task) return fail("Unknown topic", 404);
  if ((await status(key)).outcome !== "open")
    return fail("This challenge has ended. Reload to see the result.", 409);

  const result = await execute(b.language, b.code);
  const passed = result.ok && result.stdout.trim() === task.expected;


  const check = await grade(key, passed);
  if (!check) return fail("This challenge has ended. Reload to see the result.", 409);
  const hint = passed ? null : result.ok || b.code.trim() === task.broken.trim()
    ? task.hint : result.hint;
  return Response.json({ ...result, hint, passed, ...check });
});
