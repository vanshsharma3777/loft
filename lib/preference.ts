import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { db } from "./db";
import { LANGS } from "./content";
import { preferences } from "./schema";
import { currentUser } from "./identity";

export async function preferredLanguage() {
  const cookie = z.enum(LANGS).safeParse((await cookies()).get("learnstack.language")?.value);
  const user = await currentUser();
  if (user) {
    const [pref] = await db.select().from(preferences).where(eq(preferences.userId, user.id));
    if (pref) return pref.language;
  }
  return cookie.success ? cookie.data : "python";
}
