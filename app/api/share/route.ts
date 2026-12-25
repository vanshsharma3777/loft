import { z } from "zod";
import { randomUUID } from "crypto";
import { update } from "../../../lib/store";
import { body, fail } from "../../../lib/api";
import { LANGS } from "../../../lib/content";

const S = z.object({ language: z.enum(LANGS), code: z.string().max(20000), visual: z.record(z.string(), z.unknown()).optional() });
export async function POST(req: Request) {
  const b = await body(req, S);
  if (!b || JSON.stringify(b).length > 30000) return fail("Invalid request");
  const id = randomUUID().replaceAll("-", "").slice(0, 12);
  await update((db) => { db.shares[id] = b; });
  return Response.json({ id }, { status: 201 });
}

