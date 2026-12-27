import { fail } from "../../../../lib/api";
import { getChallenge } from "@/lib/challenges";
import { LANGS, findTopic } from "../../../../lib/content";

// Returns every language, so the same data powers side-by-side comparison.
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {

  const t = findTopic((await params).id);

  if (!t) return fail("Lesson not found", 404);
  const { id, title, realWorld, idea, differences, guide, bridge, code, predict } = t;
  const fix = Object.fromEntries(LANGS.map(lang => [lang, getChallenge(id, lang)?.broken]));
  return Response.json({ id, title, realWorld, idea, differences, guide, bridge, code, fix, predict: { question: predict.question } });
}

