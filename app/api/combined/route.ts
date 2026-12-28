import { z } from "zod";
import { body, fail } from "@/lib/api";
import { currentUser } from "@/lib/identity";
import { LANGS } from "@/lib/content";
import { getProgress } from "@/lib/store";
import { saveBill } from "@/lib/attempts";
import { exerciseCode } from "@/lib/exercises";

const schema = z.object({ language: z.enum(LANGS), action: z.enum(["open", "give-up", "solution"]), level: z.number().int().min(1).max(3).default(1) });

export async function POST(req: Request) {
  const user = await currentUser();
  if (!user) return fail("Sign in to practice.", 401);
  const input = await body(req, schema);
  if (!input) return fail("Invalid request");
  const { language, action, level } = input;
  const stage = (await getProgress(user.id, language)).levels[level - 1];
  if (!stage.unlocked) return fail("This level is still locked.", 403);
  if (action === "give-up") await saveBill(user.id, language, "gave-up", stage.save);
  if (action === "solution" && !stage.completed && !stage.gaveUp)
    return fail("Pass the exercise or give up to see the solution.", 403);
  return Response.json({ code: exerciseCode(level, language, action !== "open") });
}
