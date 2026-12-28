import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID, createHash } from "node:crypto";
import Redis from "ioredis";
import { cached, invalidate } from "../lib/read-cache";

test("without Redis the loader remains authoritative", async () => {
  delete process.env.REDIS_URL;
  assert.equal(await cached("user", "language", async () => "go"), "go");
  assert.equal(await cached("user", "language", async () => "java"), "java");
});

test("Redis keeps private views separate and drops stale writes", {
  skip: !process.env.TEST_REDIS_URL,
}, async () => {
  process.env.REDIS_URL = process.env.TEST_REDIS_URL!;
  const redis = new Redis(process.env.REDIS_URL);
  const user = randomUUID(), other = randomUUID();
  const name = "progress:go";
  try {
    const read = (id: string, value: number, language = name) => cached(id, language, async () => ({ value }));
    await read(user, 1);
    assert.deepEqual(await read(user, 2), { value: 1 });
    const owner = createHash("sha256").update(user).digest("hex");
    const ttl = await redis.ttl(`loft:${process.env.NODE_ENV}:v1:${owner}:${name}`);
    assert.ok(ttl >= 3599 && ttl <= 3600);
    assert.deepEqual(await read(other, 2), { value: 2 });
    assert.deepEqual(await read(user, 3, "progress:java"), { value: 3 });
    await invalidate(user, name);
    await cached(user, name, async () => {
      await invalidate(user, name);
      return { value: 4 };
    });
    assert.deepEqual(await read(user, 5), { value: 5 });
  } finally {
    await invalidate(user, name, "progress:java");
    await invalidate(other, name);
    redis.disconnect();
    (globalThis as typeof globalThis & { loftRedis?: Redis }).loftRedis?.disconnect();
  }
});
