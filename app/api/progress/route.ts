import { body, fail } from "@/lib/api";
import { currentUser } from "@/lib/identity";
import { available } from "@/lib/tracks";
import { zoneFor } from "@/lib/activity";
import { progressView, setMark } from "@/lib/store";
import { LANGS } from "@/lib/content";
import { z } from "zod";

export async function GET(req: Request) {
  const user = await currentUser();
  if (!user) return fail("Sign in to see your progress.", 401);
  const language = z.enum(LANGS).safeParse(new URL(req.url).searchParams.get("lang") ?? "python");
  if (!language.success) return fail("Unknown language");
  return Response.json(await progressView(user.id, language.data), {
    headers: { "Cache-Control": "private, no-store" },
  });
}

export async function POST(req: Request) {
  if (!req.headers.get("content-type")?.startsWith("application/json")) return fail("Expected JSON");
  const user = await currentUser();
  if (!user) return fail("Sign in to save your progress.", 401);
  const input = await body(req, z.object({ language: z.enum(LANGS), topic: z.string().min(1).max(80), done: z.boolean() }));
  if (!input || !available(input.language, input.topic)) return fail("Unknown topic");
  await setMark(user.id, input.language, input.topic, input.done, zoneFor(req));
  return Response.json(input);
}
