import { visualizerFor } from "@/lib/visualizers";
import { notFound, redirect } from "next/navigation";
import { LANGS, type Lang } from "@/lib/content";

export default async function Page({ params, searchParams }: PageProps<"/learn/[topic]/[step]">) {
  const { topic, step } = await params;
  if (!["understand", "predict", "visualize", "practice", "fix"].includes(step)) notFound();
  const requested = (await searchParams).lang as Lang;
  const lang = LANGS.includes(requested) ? requested : "python";
  const anchor = step === "visualize" && !visualizerFor(topic, lang) ? "how" : step;
  redirect("/learn/" + encodeURIComponent(topic) + "?lang=" + lang + "#" + anchor);
}
