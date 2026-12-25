import { z } from "zod";
export const fail = (error: string, status = 400) => Response.json({ error }, { status });
export async function body<T extends z.ZodType>(req: Request, schema: T): Promise<z.infer<T> | null> {
  const r = schema.safeParse(await req.json().catch(() => null));
  return r.success ? r.data : null;
}
