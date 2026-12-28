import { collectionNames } from "@/lib/tracks";
import { getChallenge, lessonFor } from "@/lib/registry";
import { LANGS, findTopic } from "./content";

export function publicLesson(topic: string, query?: string | null) {
  const t = findTopic(topic);
  if (!t) return null;
  const { id, code } = t;
  const language = LANGS.find(l => l === query);
  const selected = (language && lessonFor(language, id)) ?? t;
  const { realWorld, idea, differences, bridge, predict } = selected;
  const guide = (language && selected.guides?.[language]) ?? selected.guide;
  const title = language && id === "lists-and-dictionaries" ? collectionNames[language] : selected.title;
  const fix = Object.fromEntries(LANGS.filter(lang => code[lang]?.length).map(lang => [lang, getChallenge(id, lang)?.broken]));
  return { id, title, realWorld, idea, differences, guide, bridge, code, fix, predict: { question: predict.question } };
}
