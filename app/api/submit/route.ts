import { guarded, limitedRunner } from "@/lib/rate-limit";
import { checkBill } from "@/lib/shop";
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
  const combined = b.topic === "combined";
  const task = getChallenge(b.topic, b.language);
  const key = { ...await identity(), topic: b.topic, language: b.language };
  const execute = limitedRunner(req, key.userId);
  if (combined) {
    if (!key.userId) return fail("Sign in to use the combined exercise.", 401);
    if (!(await getProgress(key.userId, b.language)).combined.unlocked)
      return fail("Pass four topic exercises first.", 403);
    const check = await checkBill(b.language, b.code, execute);
    if (check.passed) await saveBill(key.userId, b.language, "solved");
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
