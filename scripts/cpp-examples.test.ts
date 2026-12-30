import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { cppFlows } from "../app/_ui/visuals/cpp";
import { getChallenge, lessonFor } from "../lib/registry";
import { track } from "../lib/tracks";

function execute(source: string) {
  const cwd = mkdtempSync(join(tmpdir(), "loft-cpp-"));
  const options = { cwd, encoding: "utf8" as const, timeout: 60000, windowsHide: true };
  try {
    writeFileSync(join(cwd, "main.cpp"), source);
    const bin = join(cwd, process.platform === "win32" ? "run.exe" : "run");
    // Judge0 runs GCC, whose default is C++17.
    const build = spawnSync("g++", ["-std=gnu++17", "-pthread", "main.cpp", "-o", bin], options);
    if (build.error) throw build.error;
    const result = build.status === 0 ? spawnSync(bin, [], options) : build;
    if (result.error) throw result.error;
    return { ok: result.status === 0, out: result.stdout.trim().replaceAll("\r\n", "\n"), error: result.stderr };
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

for (const { id, available } of track("cpp")) {
  if (!available) continue;
  test(id + " C++ example and prediction", () => {
    const lesson = lessonFor("cpp", id)!;
    const result = execute(lesson.code.cpp!.map(([s]) => s).join("\n"));
    assert.ok(result.ok, result.error);
    assert.equal(result.out, lesson.predict.answer);
    assert.equal(result.out, lesson.expected);
  });

  test(id + " C++ challenge", () => {
    const task = getChallenge(id, "cpp")!;
    assert.equal(lessonFor("cpp", id)?.fix.cpp, task.broken);
    const broken = execute(task.broken);
    assert.ok(!broken.ok || broken.out !== task.expected);
    const fixed = execute(task.fixed);
    assert.ok(fixed.ok, fixed.error);
    assert.equal(fixed.out, task.expected);
  });

  const flow = cppFlows[id];
  if (flow) test(id + " C++ animation agrees with the program", () => {
    const lines = lessonFor("cpp", id)!.code.cpp!;
    const input = flow.input;
    const values = !input ? [0] : input.options ?? [input.min, input.initial, input.max];
    // The starting position must show the lesson's own code, which replay relies on.
    assert.deepEqual(flow.lines?.(lines, input?.initial ?? 0) ?? lines, lines);
    for (const n of new Set(values)) {
      const shown = flow.lines?.(lines, n) ?? lines;
      const result = execute(shown.map(([s]) => s).join("\n"));
      assert.ok(result.ok, result.error);
      assert.equal(flow.frames(n, "cpp").at(-1)?.output, result.out);
    }
  });
}
