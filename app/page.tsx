import { POST as visualize } from "./api/visualize/route";
import type { Frame } from "./_ui/api";
import Demo from "./_ui/demo";
import Catalog from "./_ui/catalog";
import { lessonFor } from "@/lib/registry";
import { track } from "@/lib/tracks";
import type { Lang } from "@/lib/content";

function example(lang: Lang, id: string) {
  const lesson = lessonFor(lang, id);
  const lines = lesson?.code[lang];
  if (!lesson || !lines?.length) return null;
  return { id, title: lesson.title, lines, predict: { question: lesson.predict.question } };
}

export default async function Home() {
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
  };
  const tracks = {
    python: track("python"), java: track("java"), go: track("go"), rust: track("rust"),
  };
  const comparison = {
    python: lessonFor("python", "variables")?.code.python,
    java: lessonFor("java", "variables")?.code.java,
    go: lessonFor("go", "variables")?.code.go,
    rust: lessonFor("rust", "variables")?.code.rust,
  };
  return (
    <>
      <Demo frames={frames} examples={examples} comparison={comparison} />
      <Catalog compact tracks={tracks} />
    </>
  );
}
