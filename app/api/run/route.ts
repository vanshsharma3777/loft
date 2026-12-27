import { guarded, limitedRunner } from "@/lib/rate-limit";
import { currentUser } from "@/lib/identity";
import { z } from "zod";
import { body, fail } from "../../../lib/api";
import { LANGS } from "../../../lib/content";

import { getChallenge } from "@/lib/challenges";

const S = z.object({ topic: z.string().min(1).max(80).optional(), language: z.enum(LANGS), code: z.string().max(20000).refine(code => !!code.trim()), stdin: z.string().max(5000).optional() });
export const POST = guarded(async (req: Request) => {

  const b = await body(req, S);

  if (!b) return fail("Invalid request");
  const execute = limitedRunner(req, (await currentUser())?.id ?? null);
  const result = await execute(b.language, b.code, b.stdin);
  const task = b.topic && getChallenge(b.topic, b.language);
  if (task && (b.code.trim() === task.broken.trim() ||
      (result.ok && result.stdout.trim() !== task.expected))) result.hint = task.hint;
  return Response.json(result);
});
