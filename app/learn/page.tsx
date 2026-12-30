import { publicPage } from "../_seo";
import { LANGS, names } from "@/lib/content";
import { preferredLanguage } from "@/lib/preference";
import { cacheLife } from "next/cache";
import { track } from "@/lib/tracks";
import Catalog from "../_ui/catalog";

export async function generateMetadata({ searchParams }: PageProps<"/learn">) {
  const query = await searchParams;
  const lang = LANGS.find(l => l === query.lang) ?? await preferredLanguage();
  return publicPage("/learn?lang=" + lang, names[lang] + " programming lessons | LOFT",
    "Learn " + names[lang] + " step by step. Start with variables and loops, then practice with interactive examples, output puzzles and debugging exercises.");
}

export default async function Page() {
  "use cache";
  cacheLife("hours");
  return <Catalog tracks={{
    python: track("python"), go: track("go"), java: track("java"), rust: track("rust"), cpp: track("cpp"),
  }} />;
}
