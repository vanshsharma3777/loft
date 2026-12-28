import assert from "node:assert/strict";
import test from "node:test";
import { run, RunnerUnavailable } from "../lib/run";

const encode = (text: string) => Buffer.from(text).toString("base64");
const accepted = { status: { id: 3, description: "Accepted" }, stdout: encode("42\n") };

test("Judge0 receives the original source and input in UTF-8", async t => {
  const code = "public class Main {}";
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    assert.equal(new URL(url).origin, "https://ce.judge0.com");
    assert.deepEqual(JSON.parse(String(init.body)), {
      language_id: 91, source_code: encode(code), stdin: encode("café\n"),
    });
    return Response.json(accepted);
  });
  assert.deepEqual(await run("java", code, "café\n"), {
    ok: true, stdout: "42\n", line: null, stderr: "", hint: null,
  });
});

test("queued runs poll the same submission without submitting twice", async t => {
  const token = "12345678-1234-4234-8234-123456789abc";
  const calls: string[] = [];
  t.mock.method(globalThis, "fetch", async (url: string, init: RequestInit) => {
    calls.push(init.method ?? "GET");
    if (calls.length === 1) return Response.json({ token });
    assert.equal(new URL(url).pathname, "/submissions/" + token);
    return Response.json(accepted);
  });
  assert.equal((await run("go", "example")).stdout, "42\n");
  assert.deepEqual(calls, ["POST", "GET"]);
});

test("compiler errors, runtime errors and time limits return student feedback", async t => {
  const cases = [
    { id: 6, compile_output: encode("error[E0382]: moved\n --> main.rs:4:5") },
    { id: 11, stderr: encode('File "script.py", line 7\nNameError: missing') },
    { id: 5 },
  ];
  t.mock.method(globalThis, "fetch", async () => {
    const { id, ...fields } = cases.shift()!;
    return Response.json({ status: { id, description: "Failed" }, ...fields });
  });
  const rust = await run("rust", "example");
  assert.equal(rust.ok, false);
  assert.equal(rust.line, 4);
  assert.match(rust.hint!, /moved/);
  assert.equal((await run("python", "example")).line, 7);
  assert.match((await run("go", "example")).hint!, /too long/);
});

test("provider failures reject instead of returning a failed grade", async t => {
  const responses = [
    Response.json({ status: { id: 13, description: "Internal Error" } }),
    Response.json({}),
    new Response(null, { status: 429 }),
    new Response(null, { status: 502 }),
  ];
  t.mock.method(globalThis, "fetch", async () => responses.shift());
  while (responses.length) await assert.rejects(run("python", "example"), RunnerUnavailable);
});
