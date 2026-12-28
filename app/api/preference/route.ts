import { invalidate } from "@/lib/read-cache";
import { cookies } from "next/headers";
import { z } from "zod";
import { body, fail } from "@/lib/api";
import { LANGS } from "@/lib/content";
import { db } from "@/lib/db";
import { currentUser } from "@/lib/identity";
import { preferences } from "@/lib/schema";

export async function POST(req: Request) {
  if (!req.headers.get("content-type")?.startsWith("application/json")) return fail("Expected JSON");
  const input = await body(req, z.object({ language: z.enum(LANGS) }));
  if (!input) return fail("Unknown language");
  const user = await currentUser();
  if (user) {
    await db.insert(preferences).values({ userId: user.id, ...input })
      .onConflictDoUpdate({ target: preferences.userId, set: input });
    await invalidate(user.id, "language");
  }
  (await cookies()).set("learnstack.language", input.language, {
    path: "/", maxAge: 31536000, httpOnly: true, sameSite: "lax",
  });
  return Response.json(input);
}
