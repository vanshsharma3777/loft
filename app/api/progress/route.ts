import { fail } from "@/lib/api";
import { currentUser } from "@/lib/identity";
import { getProgress } from "@/lib/store";
import { LANGS } from "@/lib/content";
import { z } from "zod";

export async function GET(req: Request) {
  const user = await currentUser();
  if (!user) return fail("Sign in to see your progress.", 401);
  const language = z.enum(LANGS).safeParse(new URL(req.url).searchParams.get("lang") ?? "python");
  if (!language.success) return fail("Unknown language");
  return Response.json(await getProgress(user.id, language.data), {
    headers: { "Cache-Control": "private, no-store" },
  });
}
