import { notFound } from "next/navigation";
import { cache } from "react";
import { LANGS, names } from "@/lib/content";
import { preferredLanguage } from "@/lib/preference";
import { publicLesson } from "@/lib/public-lesson";
import { publicPage } from "@/app/_seo";
import Loader from "../../_ui/components/Loader";
import { Suspense } from "react";
import LessonPage from "@/app/_ui/lesson";
import { lessonLinks } from "@/lib/tracks";

type Props = PageProps<"/learn/[topic]">;

const resolveLesson = cache(async (topic: string, requested: string | string[] | undefined) => {
  const lang = LANGS.find(l => l === requested) ?? await preferredLanguage();
  const initial = publicLesson(topic, lang);
  if (!initial) notFound();
  return { initial, lang };
});

export async function generateMetadata({ params, searchParams }: Props) {
  const { topic } = await params;
  const { initial, lang } = await resolveLesson(topic, (await searchParams).lang);
  if (!lessonLinks(lang, topic) || !initial.code[lang]?.length) return {};
  const description = initial.guide.description;
  return publicPage("/learn/" + topic + "?lang=" + lang,
    initial.title + " in " + names[lang] + " | LOFT",
    description + " Practice " + names[lang] + " with a line-by-line explanation and a fix-it challenge.");
}

async function Lesson({ params, searchParams }: Props) {
  const { topic } = await params;
  // The language can change client-side. Keep the registry and answers on the server.
  const { initial, lang } = await resolveLesson(topic, (await searchParams).lang);
  return <LessonPage initial={initial} language={lang} links={{
    java: lessonLinks("java", topic),
    python: lessonLinks("python", topic),
    go: lessonLinks("go", topic),
    rust: lessonLinks("rust", topic),
    cpp: lessonLinks("cpp", topic),
  }} />;
}

export default function Page(props: Props) {
  return <Suspense fallback={<Loader size="page" label="Loading lesson…" />}><Lesson {...props} /></Suspense>;
}
