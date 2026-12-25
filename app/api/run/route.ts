import { z } from "zod";
import { run } from "../../lib/run";
import { body, fail } from "../../lib/api";
import { LANGS } from "../../lib/content";

const S = z.object({ language: z.enum(LANGS), code: z.string().min(1).max(20000), stdin: z.string().max(5000).optional() });
export async function POST(req: Request) {

  const b = await body(req, S);
  console.log("req body " , b)
  if (!b) return fail("Invalid request");
  try { return Response.json(await run(b.language, b.code, b.stdin)); }
  catch { return fail("Code runner is unavailable", 502); }
}
