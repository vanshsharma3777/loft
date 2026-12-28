import { cache } from "react";
import { cached } from "./read-cache";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "./db";
import { LANGS } from "./content";
import { preferences } from "./schema";
import { currentUser } from "./identity";

export const preferredLanguage = cache(async function preferredLanguage() {
  const cookie = z.enum(LANGS).safeParse((await cookies()).get("learnstack.language")?.value);
  const user = await currentUser();
  if (user) {
    const language = await cached(user.id, "language", async () => {
      const [pref] = await db.select().from(preferences).where(eq(preferences.userId, user.id));
      return pref?.language ?? null;
    });
    if (language) return language;
  }
  return cookie.success ? cookie.data : "python";
});
