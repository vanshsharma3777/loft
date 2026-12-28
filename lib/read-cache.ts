import Redis from "ioredis";
import { createHash, randomUUID } from "node:crypto";

const ttl = 3600;
const runtime = globalThis as typeof globalThis & { loftRedis?: Redis; retryRedisAt?: number };
// Retry missed deletes on this server before trusting a recovered connection.
const dirty = new Map<string, number>();

function client() {
  const url = process.env.REDIS_URL?.trim();
  if (!url || Date.now() < (runtime.retryRedisAt ?? 0)) return;
  if (!runtime.loftRedis || runtime.loftRedis.status === "end") {
    if (!/^rediss?:\/\//.test(url)) throw new Error("Invalid Redis URL");
    const redis = new Redis(url, {
      connectTimeout: 500, commandTimeout: 600, maxRetriesPerRequest: 0,
      retryStrategy: () => null, showFriendlyErrorStack: false,
    });
    redis.on("error", unavailable);
    runtime.loftRedis = redis;
  }
  return runtime.loftRedis;
}

function unavailable() {
  if (Date.now() >= (runtime.retryRedisAt ?? 0))
    console.warn("Redis unavailable. Using uncached data.");
  runtime.retryRedisAt = Date.now() + 15000;
}

function key(user: string, name: string) {
  const owner = createHash("sha256").update(user).digest("hex");
  return `loft:${process.env.NODE_ENV}:v1:${owner}:${name}`;
}

// Reserve a miss atomically. A concurrent write can delete the reservation,
// so an older database read cannot put stale data back after invalidation.
const lookup = `
local value = redis.call('GET', KEYS[1])
if value then return value end
redis.call('SET', KEYS[1], ARGV[1], 'EX', 15)
return false`;
const publish = `
if redis.call('GET', KEYS[1]) == ARGV[1] then
  return redis.call('SET', KEYS[1], ARGV[2], 'EX', ARGV[3])
end`;

export async function cached<T>(user: string, name: string, load: () => Promise<T>): Promise<T> {
  const id = key(user, name);
  const token = "pending:" + randomUUID();
  let redis;
  try {
    redis = client();
    if (!redis) return load();
    if (dirty.has(id)) {
      await redis.del(id);
      dirty.delete(id);
    }
    const hit = await redis.eval(lookup, 1, id, token);
    if (typeof hit === "string") {
      if (hit.startsWith("pending:")) return load();
      return JSON.parse(hit) as T;
    }
  } catch {
    unavailable();
    return load();
  }
  const result = await load();
  try {
    await redis.eval(publish, 1, id, token, JSON.stringify(result), ttl);
  } catch { unavailable(); }
  return result;
}

export async function invalidate(user: string, ...names: string[]) {
  if (!process.env.REDIS_URL?.trim()) return;
  const ids = names.map(name => key(user, name));
  const now = Date.now();
  for (const [id, expires] of dirty) {
    if (expires > now) break;
    dirty.delete(id);
  }
  for (const id of ids) {
    dirty.delete(id);
    dirty.set(id, now + ttl * 1000);
  }
  try {
    const redis = client();
    if (!redis) return;
    await redis.del(...ids);
    for (const id of ids) dirty.delete(id);
  } catch { unavailable(); }
}
