import { publicPage } from "@/app/_seo";
import { cacheLife } from "next/cache";
import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import Code from "@/app/_ui/code";
import Loader from "@/app/_ui/components/Loader";
import { LANGS, names } from "@/lib/content";
import { preferredLanguage } from "@/lib/preference";
import { lessonFor } from "@/lib/registry";
import { available, collectionNames } from "@/lib/tracks";

import Comparison from "@/app/_ui/components/Comparison";
import DeepCompare from "@/app/_ui/components/DeepCompare";
import { deep } from "@/lib/comparisons/deep";
import { comparisonTopics, hasComparison } from "@/lib/content/common/comparisons";

type Props = PageProps<"/compare/[topic]">;

export async function generateMetadata({ params }: Props) {
  const { topic } = await params;
  const languages = LANGS.filter(l => available(l, topic));
  if (!(topic in deep) || languages.length < 2) return {};
  const title = lessonFor(languages[0], topic)!.title;
  const list = languages.map(l => names[l]).join(", ");
  return publicPage("/compare/" + topic, title + " in " + list + " | LOFT",
    "Compare " + title.toLowerCase() + " in " + list + ". Follow matching steps side by side, run the examples and see how their output differs.");
}

async function ComparePage({ params, searchParams }: Props) {
  const { topic } = await params;
  const query = await searchParams;
  const supported = LANGS.filter(l => available(l, topic) && lessonFor(l, topic)?.code[l]?.length);
  if (!supported.length) notFound();

  const requested = LANGS.find(l => l === query.lang);
  const preferred = requested ?? await preferredLanguage();
  const lang = !requested && !supported.includes(preferred) ? supported[0] : preferred;
  const other = supported.find(l => l === query.with && l !== lang);
  if (!(topic in deep) || supported.length < 2) {
    const back = "/learn/" + topic + "?lang=" + lang;
    if (!supported.includes(lang)) redirect(back);
    if (!other) redirect(back + "&compare=" + (query.with === undefined ? "choose" : "invalid") + "#compare");
    if (query.lang !== lang) redirect("/compare/" + topic + "?lang=" + lang + "&with=" + other);
  }
  return comparison(topic, lang, other ?? lang);
}

async function comparison(topic: string, lang: (typeof LANGS)[number], other: (typeof LANGS)[number]) {
  "use cache";
  cacheLife("hours");
  const supported = LANGS.filter(l => l !== "cpp" && available(l, topic) && lessonFor(l, topic)?.code[l]?.length);
  if (hasComparison(topic) && supported.length >= 2 && lang !== "cpp" && other !== "cpp") {
    const topics = comparisonTopics.flatMap(id => {
      const valid = LANGS.filter(l => l !== "cpp" && available(l, id) && lessonFor(l, id)?.code[l]?.length);
      return valid.length < 2 ? [] : [{ id, title: lessonFor(valid[0], id)!.title }];
    });
    const code = Object.fromEntries(supported.map(l => [l, lessonFor(l, topic)!.code[l]]));
    return <>
      <Comparison key={topic} topic={topic} available={supported.filter(l => l !== "cpp")} code={code} lang={lang} topics={topics} />
      {supported.includes("cpp") && <Link className="primary" href={"/compare/" + topic + "?lang=cpp&with=" + lang}>Compare with C++ →</Link>}
      <DeepCompare topic={topic} lang={lang} />
    </>;
  }
  const back = "/learn/" + topic + "?lang=" + lang;
  const selected = lessonFor(lang, topic)!;
  return (
    <>
      <Link className="primary" href={back}>← Back to topic</Link>
      <h1>{topic === "lists-and-dictionaries" ? collectionNames[lang] : selected.title}<span>.</span></h1>
      <div className="tabs">
        {supported.filter(l => l !== lang).map(l => <Link key={l} href={"/compare/" + topic + "?lang=" + lang + "&with=" + l} aria-current={l === other ? "page" : undefined}>{names[l]}</Link>)}
      </div>
      <div className="compare">
        {[...new Set([lang, other])].map(language => {
          const lesson = lessonFor(language, topic)!;
          const lines = lesson.code[language]!;
          const note = lesson.differences?.[language] ?? lines[0][1];
          return (
            <section key={language} data-lang={language}>
              <small>{names[language]}</small>
              <Code lines={lines} />
              <p>{note}</p>
            </section>
          );
        })}
      </div>
      <DeepCompare topic={topic} lang={lang} />
    </>
  );
}

export default function Page(props: Props) {
  return <Suspense fallback={<Loader size="page" label="Loading comparison…" />}>
    <ComparePage {...props} />
  </Suspense>;
}
