import { z } from "zod";
import { body, fail } from "@/lib/api";
import { currentUser } from "@/lib/identity";
import { LANGS } from "@/lib/content";
import { getProgress } from "@/lib/store";
import { saveBill } from "@/lib/attempts";
import { shopCode } from "@/lib/shop";

const schema = z.object({ language: z.enum(LANGS), action: z.enum(["open", "give-up", "solution"]) });

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return fail("Sign in to practice.", 401);
  const input = await body(req, schema);
  if (!input) return fail("Invalid request");
  const { language, action } = input;
  const { combined } = await getProgress(user.id, language);
  if (!combined.unlocked) return fail("Pass four topic exercises first.", 403);
  if (action === "give-up") await saveBill(user.id, language, "gave-up");
  if (action === "solution" && !combined.completed && !combined.gaveUp)
    return fail("Pass the exercise or give up to see the solution.", 403);
  return Response.json({ code: shopCode(language, action !== "open") });
}
