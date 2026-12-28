import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { rustFlows } from "../app/_ui/visuals/rust";
import { getChallenge, lessonFor } from "../lib/registry";
import { track } from "../lib/tracks";

function execute(source: string) {
  const cwd = mkdtempSync(join(tmpdir(), "loft-rust-"));
  const options = { cwd, encoding: "utf8" as const, timeout: 60000, windowsHide: true };
  try {
    writeFileSync(join(cwd, "main.rs"), source);
    const bin = join(cwd, process.platform === "win32" ? "run.exe" : "run");
    const build = spawnSync("rustc", ["--edition=2021", "main.rs", "-o", bin], options);
    if (build.error) throw build.error;
    const result = build.status === 0 ? spawnSync(bin, [], options) : build;
    if (result.error) throw result.error;
    return { ok: result.status === 0, out: result.stdout.trim().replaceAll("\r\n", "\n"), error: result.stderr };
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

for (const { id } of track("rust")) {
  test(id + " Rust example and prediction", () => {
    const lesson = lessonFor("rust", id);
    assert.ok(lesson?.code.rust?.length);
    const lines = lesson.code.rust!;
    for (const [code, note] of lines) {
      const count = note.trim().split(/(?<=[.!?])\s+/).length;
      assert.ok(count >= 2 && count <= 3, code);
    }
    const result = execute(lines.map(([s]) => s).join("\n"));
    assert.ok(result.ok, result.error);
    const prefix = id === "functions" ? "Sum: " : id === "lists-and-dictionaries" ? "Vansh " : "";
    assert.equal(result.out.split("\n").at(-1), prefix + lesson.predict.answer);
  });

  test(id + " Rust challenge", () => {
    const task = getChallenge(id, "rust");
    assert.ok(task);
    assert.equal(lessonFor("rust", id)?.fix.rust, task.broken);
    const broken = execute(task.broken);
    assert.ok(!broken.ok || broken.out !== task.expected);
    const fixed = execute(task.fixed);
    assert.ok(fixed.ok, fixed.error);
    assert.equal(fixed.out, task.expected);
  });

  const flow = rustFlows[id];
  if (flow) test(id + " Rust animation agrees with the program", () => {
    const lines = lessonFor("rust", id)!.code.rust!;
    const input = flow.input!;
    const values = input.options ?? [input.min, input.initial, input.max];
    for (const n of new Set(values)) {
      const shown = flow.lines!(lines, n);
      const result = execute(shown.map(([s]) => s).join("\n"));
      assert.ok(result.ok, result.error);
      assert.equal(flow.frames(n, "rust").at(-1)?.output, result.out);
    }
  });
}
