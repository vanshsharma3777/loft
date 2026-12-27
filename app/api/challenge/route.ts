import { guarded, consume } from "@/lib/rate-limit";
import { identity } from "@/lib/identity";
import { z } from "zod";
import { body, fail } from "@/lib/api";
import { LANGS } from "@/lib/content";
import { getChallenge } from "@/lib/challenges";
import { finish, status } from "@/lib/attempts";

const schema = z.object({
  topic: z.string().min(1).max(80), language: z.enum(LANGS),
  action: z.enum(["open", "give-up", "confirm", "solution"]),
  receipt: z.uuid().optional(),
});

export const POST = guarded(async (req: Request) => {
  const b = await body(req, schema);
  if (!b) return fail("Invalid request");
  const task = getChallenge(b.topic, b.language);
  if (!task) return fail("Challenge not found", 404);
  const key = { ...await identity(), topic: b.topic, language: b.language };
  await consume(req, key.userId, "challenge");
  if (b.action === "confirm") {
    if (!b.receipt) return fail("Missing check receipt");
    return Response.json(await finish(key, b.receipt));
  }
  if (b.action === "give-up") return Response.json(await finish(key));

  const attempt = await status(key);
  const { goal, broken, expected, ...solution } = task;
  if (b.action === "solution") {
    if (attempt.outcome === "open") return Response.json({ locked: true });
    return Response.json({ locked: false, goal, broken, attempt, ...solution });
  }
  return Response.json({ goal, broken, displayOutput: expected, attempt });
});
