import { fail } from "../../../../lib/api";
import { read } from "../../../../lib/store";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const s = (await read()).shares[(await params).id];
  return s ? Response.json(s) : fail("Not found", 404);
}

