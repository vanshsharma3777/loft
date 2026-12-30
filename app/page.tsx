import { publicPage, site, headline, summary } from "./_seo";
import { cacheLife } from "next/cache";
import { POST as visualize } from "./api/visualize/route";
import type { Frame } from "./_ui/api";
import Demo from "./_ui/demo";
import ContactFooter from "./_ui/components/ContactFooter";
import Community from "./_ui/components/Community";
import WhyLoft from "./_ui/components/WhyLoft";
import { lessonFor } from "@/lib/registry";
import type { Lang } from "@/lib/content";

export const metadata = publicPage("/", headline, summary);
const website = {
  "@context": "https://schema.org", "@type": "WebSite",
  name: "LOFT", alternateName: "Learn, Observe, Feel, Try", url: site + "/",
  description: summary, inLanguage: "en",
  author: { "@type": "Person", name: "Vansh Sharma", url: "https://vansh-me.vercel.app" },
};

function example(lang: Lang, id: string) {
  const lesson = lessonFor(lang, id);
  const lines = lesson?.code[lang];
  if (!lesson || !lines?.length) return null;
  return { id, title: lesson.title, lines, predict: { question: lesson.predict.question } };
}

export default async function Home() {
  "use cache";
  cacheLife("hours");
  const response = await visualize(new Request("http://localhost/api/visualize", {
    method: "POST",
    body: JSON.stringify({ kind: "recursion", n: 4 }),
  }));
  const { frames }: { frames?: Frame[] } = response.ok ? await response.json() : {};
  const examples = {
    python: example("python", "tuples-and-sets"),
    java: example("java", "recursion"),
    go: example("go", "mutex-and-waitgroup"),
    rust: example("rust", "ownership"),
    borrowing: example("rust", "borrowing"),
    cpp: example("cpp", "variables"),
  };
  const comparison = {
    python: lessonFor("python", "variables")?.code.python,
    java: lessonFor("java", "variables")?.code.java,
    cpp: lessonFor("cpp", "variables")?.code.cpp,
    go: lessonFor("go", "variables")?.code.go,
    rust: lessonFor("rust", "variables")?.code.rust,
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website).replace(/</g, "\\u003c") }} />
      <Demo frames={frames} examples={examples} comparison={comparison} />
      <WhyLoft />
      <Community />
      <ContactFooter />
    </>
  );
}
