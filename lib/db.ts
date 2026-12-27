import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema";

const cache = globalThis as typeof globalThis & { learnStackPool?: Pool };
export const pool = cache.learnStackPool ?? new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 6,
  connectionTimeoutMillis: 5000,
});
if (process.env.NODE_ENV !== "production") cache.learnStackPool = pool;
export const db = drizzle(pool, { schema });
