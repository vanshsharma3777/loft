import { z } from "zod";
import { schedule, update } from "../../../lib/store";
import { body, fail } from "../../../lib/api";
import { findTopic } from "../../../lib/content";

const S = z.object({ userId: z.uuid(), topic: z.string(), answer: z.string().max(200) });
export async function POST(req: Request) {
  const b = await body(req, S);
  const t = b && findTopic(b.topic);
  if (!b || !t) return fail("Invalid request");
  const correct = b.answer.trim() === t.predict.answer;
  await update((db) => schedule(db, b.userId, t.id, correct));
  return Response.json({ correct });
}

