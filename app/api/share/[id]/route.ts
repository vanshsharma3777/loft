import { eq } from "drizzle-orm";
import { fail } from "@/lib/api";
import { db } from "@/lib/db";
import { shares } from "@/lib/schema";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const [row] = await db.select({
    language: shares.language, code: shares.code, visual: shares.visual,
  }).from(shares).where(eq(shares.id, (await params).id));
  return row ? Response.json({ ...row, visual: row.visual ?? undefined }) : fail("Not found", 404);
}
