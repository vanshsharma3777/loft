import assert from "node:assert/strict";
import test from "node:test";
import { run, RunnerUnavailable } from "../lib/run";

const list = [
  { name: "openjdk-21", language: "Java" }, { name: "openjdk-head", language: "Java" },
  { name: "go-1.22.0", language: "Go" }, { name: "go-1.23.0", language: "Go" },
  { name: "cpython-3.13.0", language: "Python" }, { name: "rust-1.82.0", language: "Rust" },
  { name: "gcc-13.2.0", language: "C++" },
];
const ok = { status: "0", program_output: "42\n" };

function fake(reply: (body: { compiler: string; code: string; stdin: string }) => Response) {
  return async (url: string, init: RequestInit) =>
    url.endsWith("/list.json") ? Response.json(list) : reply(JSON.parse(String(init.body)));
}

test("sends the code and input, and renames the public Java class", async t => {
  t.mock.method(globalThis, "fetch", fake(body => {
    assert.deepEqual(body, { compiler: "openjdk-21", code: "class Main {}", stdin: "café\n" });
    return Response.json(ok);
  }));
  assert.deepEqual(await run("java", "public class Main {}", "café\n"),
    { ok: true, stdout: "42\n", stderr: "", line: null, hint: null });
});

test("tries an older compiler when the newest one fails", async t => {
  const used: string[] = [];
  t.mock.method(globalThis, "fetch", fake(body => {
    used.push(body.compiler);
    return used.length === 1 ? new Response(null, { status: 502 }) : Response.json(ok);
  }));
  assert.equal((await run("go", "x")).ok, true);
  assert.deepEqual(used, ["go-1.23.0", "go-1.22.0"]);
});

test("compiler errors give the line and a hint", async t => {
  t.mock.method(globalThis, "fetch", fake(() => Response.json({ status: "1", compiler_error: "error[E0382]: moved\n --> prog.rs:4:5" })));
  const result = await run("rust", "x");
  assert.equal(result.line, 4);
  assert.match(result.hint!, /moved/);
});

test("provider failures reject instead of returning a failed grade", async t => {
  t.mock.method(globalThis, "fetch", fake(() => new Response(null, { status: 502 })));
  await assert.rejects(run("cpp", "x"), RunnerUnavailable);
});
