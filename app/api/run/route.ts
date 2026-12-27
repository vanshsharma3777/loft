import { z } from "zod";
import { run } from "../../../lib/run";
import { body, fail } from "../../../lib/api";
import { LANGS } from "../../../lib/content";

import { getChallenge } from "@/lib/challenges";

const S = z.object({ topic: z.string().optional(), language: z.enum(LANGS), code: z.string().min(1).max(20000), stdin: z.string().max(5000).optional() });
export async function POST(req: Request) {

  const b = await body(req, S);

  if (!b) return fail("Invalid request");
  try {
    const result = await run(b.language, b.code, b.stdin);
    const task = b.topic && getChallenge(b.topic, b.language);
    if (task && (b.code.trim() === task.broken.trim() ||
        (result.ok && result.stdout.trim() !== task.expected))) result.hint = task.hint;
    return Response.json(result);
  }
  catch { return fail("Code runner is unavailable", 502); }
}

