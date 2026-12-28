import type { MetadataRoute } from "next";
import { LANGS } from "@/lib/content";
import { comparisonTopics } from "@/lib/content/common/comparisons";
import { track } from "@/lib/tracks";
import { site } from "./_seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const tracks = LANGS.map(lang => ({ lang, topics: track(lang).filter(t => t.available) }));
  const urls = ["/", ...tracks.flatMap(({ lang, topics }) => [
    "/learn?lang=" + lang,
    ...topics.map(t => "/learn/" + t.id + "?lang=" + lang),
  ]), ...comparisonTopics.filter(id =>
    tracks.filter(({ topics }) => topics.some(t => t.id === id)).length >= 2
  ).map(id => "/compare/" + id)];
  return urls.map(path => ({ url: site + path }));
}
