import { z } from "zod";
import { body, fail } from "../../../lib/api";
// Returns animation frames. Users customise the inputs; the frontend only draws.
const S = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("recursion"), n: z.number().int().min(1).max(12) }),
  z.object({ kind: z.literal("stack"), ops: z.array(z.object({ op: z.enum(["push", "pop"]), value: z.string().max(20).optional() })).max(50) }),
  z.object({ kind: z.literal("goroutines"), workers: z.array(z.object({ name: z.string().max(20), steps: z.number().int().min(1).max(20) })).min(1).max(8) }),
]);
export async function POST(req: Request) {
  const b = await body(req, S);
  if (!b) return fail("Invalid request");
  const frames: { action: string; state: unknown }[] = [];
  const snap = (action: string, state: unknown) => frames.push({ action, state: structuredClone(state) });
  if (b.kind === "recursion") {
    const stack: string[] = [];
    const fact = (n: number): number => {
      stack.push(`fact(${n})`); snap(`call fact(${n})`, stack);
      const r = n <= 1 ? 1 : n * fact(n - 1);
      stack.pop(); snap(`fact(${n}) returns ${r}`, stack);
      return r;
    };
    fact(b.n);
  } else if (b.kind === "stack") {
    const stack: string[] = [];
    for (const o of b.ops) {
      if (o.op === "push") stack.push(o.value ?? "?"); else stack.pop();
      snap(o.op, stack);
    }
  } else {
    // Simplified round-robin model, not Go's real scheduler.
    const w = b.workers.map((x) => ({ ...x, done: 0 }));
    while (w.some((x) => x.done < x.steps))
      for (const x of w) if (x.done < x.steps) { x.done++; snap(`${x.name} runs`, w); }
  }
  return Response.json({ frames });
}

