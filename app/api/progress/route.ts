import { fail } from "../../../lib/api";
import { COMBINED } from "../../../lib/content";
import { read } from "../../../lib/store";

export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("userId");
  if (!id) return fail("userId required");
  const u = (await read()).users[id] ?? { done: [], review: {} };
  const unlocked = u.done.length >= COMBINED.needs;
  return Response.json({
    done: u.done, review: u.review,
    dueForReview: Object.entries(u.review).filter(([, r]) => r.due <= Date.now()).map(([t]) => t),
    combined: unlocked ? { unlocked, task: COMBINED.task } : { unlocked },
  });
}


