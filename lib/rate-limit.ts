import { createHmac } from "node:crypto";
import { isIP } from "node:net";
import { eq, sql } from "drizzle-orm";
import { db } from "./db";
import { rateLimits } from "./schema";
import { fail } from "./api";
import { run } from "./run";

function guestAddress(req: Request) {
  // Trust only a header overwritten by the hosting edge. Direct local
  // development has no trusted proxy, so all local guests share a bucket.
  const header = process.env.VERCEL === "1" ? "x-vercel-forwarded-for"
    : process.env.TRUSTED_IP_HEADER;
  const ip = header && req.headers.get(header)?.split(",")[0].trim();
  if (!ip || !isIP(ip)) return "unknown";
  return isIP(ip) === 6 ? new URL("http://[" + ip + "]").hostname : ip;
}

class Throttled extends Error {
  constructor(readonly seconds: number) { super("Too many requests"); }
}

export async function consume(req: Request, userId: string | null, scope: "run" | "challenge" | "feedback" | "topic-requests") {
  const limit = scope === "feedback" || scope === "topic-requests" ? 3 : userId ? 30 : 10;
  const actor = userId ? "account:" + userId : "ip:" + guestAddress(req);
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!secret) throw new Error("Missing server configuration");
  const bucket = scope + ":" + createHmac("sha256", secret).update(actor).digest("hex");

  // Serialize only this actor's requests. Use the database clock after
  // acquiring the lock so concurrent instances agree on the window.
  const retry = await db.transaction(async tx => {
    const where = eq(rateLimits.bucket, bucket);
    await tx.insert(rateLimits).values({ bucket }).onConflictDoNothing();
    const [row] = await tx.select().from(rateLimits).where(where).for("update");
    const [clock] = await tx.select({
      ms: sql<number>`floor(extract(epoch from clock_timestamp()) * 1000)::float8`,
    }).from(rateLimits).where(where);
    const hits = row.hits.filter(hit => hit > clock.ms - 60_000);
    if (hits.length >= limit) return Math.ceil((hits[0] + 60_000 - clock.ms) / 1000);
    await tx.update(rateLimits).set({ hits: [...hits, clock.ms] }).where(where);
    return 0;
  });
  if (retry) throw new Throttled(retry);
}

class RunnerUnavailable extends Error {}

export function limitedRunner(req: Request, userId: string | null): typeof run {
  return async (...args) => {
    await consume(req, userId, "run");
    try {
      return await run(...args);
    } catch {
      throw new RunnerUnavailable();
    }
  };
}

export function guarded(handler: (req: Request) => Promise<Response>) {
  return async (req: Request) => {
    try {
      return await handler(req);
    } catch (error) {
      if (error instanceof Throttled) {
        const retryAfter = error.seconds;
        return Response.json({
          error: "Too many requests. Please try again in " + retryAfter + " seconds.",
          retryAfter,
        }, { status: 429, headers: { "Retry-After": String(retryAfter), "Cache-Control": "no-store" } });
      }
      if (error instanceof RunnerUnavailable) return fail("Code runner is unavailable", 502);
      return fail("We could not process this request. Please try again shortly.", 503);
    }
  };
}
