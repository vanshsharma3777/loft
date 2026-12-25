import { fail } from "../../../lib/api";
import { findTopic } from "../../../lib/content";

// Returns every language, so the same data powers side-by-side comparison.
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {

  const t = findTopic((await params).id);
  console.log("hit lessons/" , t)
  if (!t) return fail("Lesson not found", 404);
  const { predict, expected, ...rest } = t; // answers stay on the server
  return Response.json({ ...rest, predict: { question: predict.question } });
}
