import { TOPICS } from "../../../lib/content";

export function GET() {
  return Response.json(TOPICS.map((t) => ({ id: t.id, title: t.title, languages: Object.keys(t.code) })));
}

