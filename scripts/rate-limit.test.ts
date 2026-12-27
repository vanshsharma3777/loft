import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { setTimeout as wait } from "node:timers/promises";
import test from "node:test";
import { consume, guarded } from "../lib/rate-limit";
import { pool } from "../lib/db";

// Run in a separate process with a migrated test database. Isolate test
// buckets from real users, even when this test runs more than once.
test("PostgreSQL rolling limits, isolation and real reset", { timeout: 100_000 }, async t => {
  t.after(() => pool.end());
  process.env.BETTER_AUTH_SECRET = randomUUID();
  process.env.VERCEL = "1";
  const request = (ip: string) => new Request("https://example.test", {
    headers: { "x-vercel-forwarded-for": ip },
  });
  const guest = request("192.0.2.1");
  const other = request("192.0.2.2");
  const user = randomUUID();
  const check = (id: string | null, scope: "run" | "challenge" = "run") =>
    guarded(async req => {
      await consume(req, id, scope);
      return new Response("ok");
    });

  for (const [id, limit] of [[null, 10], [user, 30]] as const) {
    const responses = await Promise.all(Array.from({ length: limit + 3 }, () => check(id)(guest)));
    assert.equal(responses.filter(r => r.ok).length, limit);
    const blocked = responses.filter(r => !r.ok);
    assert.equal(blocked.length, 3);
    for (const response of blocked) {
      assert.equal(response.status, 429);
      const seconds = Number(response.headers.get("Retry-After"));
      assert.ok(seconds > 0 && seconds <= 60);
      assert.equal((await response.json()).retryAfter, seconds);
    }
  }
  assert.equal((await check(null)(other)).status, 200);
  assert.equal((await check(user)(other)).status, 429);
  assert.equal((await check(randomUUID())(guest)).status, 200);
  assert.equal((await check(null, "challenge")(guest)).status, 200);
  await wait(61_000);
  assert.equal((await check(null)(guest)).status, 200);
  assert.equal((await check(user)(guest)).status, 200);
});
