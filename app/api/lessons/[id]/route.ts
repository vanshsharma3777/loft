import { collectionNames } from "@/lib/tracks";
import { fail } from "../../../../lib/api";
import { getChallenge, lessonFor } from "@/lib/registry";
import { LANGS, findTopic } from "../../../../lib/content";

// Returns every language, so the same data powers side-by-side comparison.
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {

  const t = findTopic((await params).id);

  if (!t) return fail("Lesson not found", 404);
  const { id, code } = t;
  const query = new URL(req.url).searchParams.get("lang");
  const language = LANGS.find(l => l === query);
  const selected = (language && lessonFor(language, id)) ?? t;
  const { realWorld, idea, differences, bridge, predict } = selected;
  const guide = (language && selected.guides?.[language]) ?? selected.guide;
  const title = language && id === "lists-and-dictionaries" ? collectionNames[language] : selected.title;
  const fix = Object.fromEntries(LANGS.filter(lang => code[lang]?.length).map(lang => [lang, getChallenge(id, lang)?.broken]));
  return Response.json({ id, title, realWorld, idea, differences, guide, bridge, code, fix, predict: { question: predict.question } }, {
    headers: { "Cache-Control": "public, max-age=3600" },
  });
}

