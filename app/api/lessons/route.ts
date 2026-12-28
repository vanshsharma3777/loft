import { LANGS, TOPICS } from "@/lib/content";
import { track } from "@/lib/tracks";
import { fail } from "@/lib/api";
import { z } from "zod";

const options = { headers: { "Cache-Control": "public, max-age=3600" } };

export function GET(req: Request) {
  const query = new URL(req.url).searchParams.get("lang");
  if (query === null) return Response.json(TOPICS.map(t => ({
    id: t.id, title: t.title, languages: Object.keys(t.code),
  })), options);
  const lang = z.enum(LANGS).safeParse(query);
  return lang.success ? Response.json(track(lang.data), options) : fail("Unknown language");
}
