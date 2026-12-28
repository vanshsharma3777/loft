import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import pg from "pg";

// Only manage the existing embedded Windows database. Leave Neon alone.
const root = resolve(".local-postgres");
const data = resolve(root, "data");
const ctl = resolve(root, "node_modules/@embedded-postgres/windows-x64/native/bin/pg_ctl.exe");

async function startLocalDatabase() {
  if (process.platform !== "win32" || !existsSync(ctl) || !existsSync(resolve(data, "PG_VERSION"))) return;

  const { loadEnvConfig } = createRequire(import.meta.url)("@next/env");
  loadEnvConfig(process.cwd(), true);
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return;
  const url = new URL(connectionString);
  if (url.hostname !== "127.0.0.1" || url.port !== "55483") return;

  const client = new pg.Client({ connectionString, connectionTimeoutMillis: 4000 });
  try {
    await client.connect();
    return;
  } catch (error) {
    if (error.code !== "ECONNREFUSED") throw error;
  } finally {
    await client.end();
  }

  console.log("Starting the local PostgreSQL database…");
  execFileSync(ctl, [
    "start", "-D", data, "-l", resolve(root, "pg.log"),
    "-o", "-h 127.0.0.1 -p 55483", "-w", "-t", "30",
  ], { stdio: "inherit", windowsHide: true });
}

await startLocalDatabase();
