import { z } from "zod";
import { schedule } from "@/lib/store";
import { identity } from "@/lib/identity";
import { body, fail } from "@/lib/api";
import { lessonFor } from "@/lib/registry";
import { LANGS } from "@/lib/content";

const schema = z.object({
  topic: z.string().min(1).max(80), language: z.enum(LANGS).default("python"), answer: z.string().max(200),
});
export async function POST(req: Request) {
  const b = await body(req, schema);
  const t = b && lessonFor(b.language, b.topic);
  if (!b || !t) return fail("Invalid request");
  const correct = b.answer.trim() === t.predict.answer;
  await schedule(await identity(), b.language, b.topic, correct);
  return Response.json({ correct });
}
