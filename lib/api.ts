import { z } from "zod";

export const fail = (error: string, status = 400) => Response.json({ error }, { status });

// Allow escaped JSON for 20,000 code characters and 5,000 input characters.
// Count bytes even when the client omits Content-Length.
const maxBytes = 160 * 1024;

export async function body<T extends z.ZodType>(req: Request, schema: T): Promise<z.infer<T> | null> {
  if (!req.body || Number(req.headers.get("content-length")) > maxBytes) return null;
  const reader = req.body.getReader();
  try {
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let json = "";
    let bytes = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        return null;
      }
      json += decoder.decode(value, { stream: true });
    }
    const result = schema.safeParse(JSON.parse(json + decoder.decode()));
    return result.success ? result.data : null;
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}
