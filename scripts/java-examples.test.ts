import { javaLessons } from "../app/_ui/visuals/java-lessons";
import type { Flow } from "../app/_ui/visuals/flows";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { examples } from "../lib/content";
import { lessonFor, getChallenge } from "../lib/registry";
import { track } from "../lib/tracks";

// Compile each example in isolation so another lesson's classes cannot mask errors.
function execute(code: string) {
  const cwd = mkdtempSync(join(tmpdir(), "loft-java-"));
  writeFileSync(join(cwd, "Main.java"), code);
  const options = { cwd, encoding: "utf8" as const, timeout: 20000 };
  const compile = spawnSync("javac", ["-encoding", "UTF-8", "Main.java"], options);
  if (compile.error) throw compile.error;
  const result = compile.status === 0 ? spawnSync("java", ["-cp", ".", "Main"], options) : compile;
  if (result.error) throw result.error;
  return { ok: result.status === 0, out: result.stdout.trim().replaceAll("\r\n", "\n"), error: result.stderr };
}

for (const { id } of track("java")) {
  const lesson = lessonFor("java", id)!;
  const task = getChallenge(id, "java")!;
  assert.ok(lesson?.code.java?.length, id + " needs a Java example");
  assert.ok(task, id + " needs a Java challenge");
  for (const [line, note] of lesson.code.java!) {
    const count = note.trim().split(/(?<=[.!?])\s+/).length;
    assert.ok(count >= 2 && count <= 3, id + " needs 2–3 sentences for " + line);
  }
  const programs = new Set([lesson.code.java!, ...examples(lesson, "java").map(e => e.lines)]
    .map(lines => lines.map(([line]) => line).join("\n")));
  test(id + " examples (" + programs.size + ")", () => {
    for (const code of programs) {
      const result = execute(code);
      assert.ok(result.ok, result.error);
      if (lesson.code.java && Object.keys(lesson.code).length === 1) {
        assert.equal(result.out.split("\n").at(-1), lesson.predict.answer);
      }
    }
  });
  test(id + " broken and fixed", () => {
    const broken = execute(task.broken);
    assert.ok(!broken.ok || broken.out !== task.expected);
    const fixed = execute(task.fixed);
    assert.ok(fixed.ok, fixed.error);
    assert.equal(fixed.out, task.expected);
  });
}

for (const [id, scene] of Object.entries(javaLessons)) {
  const flow: Flow = scene;
  const input = flow.input!;
  const values = input.options ?? [input.min, input.initial, input.max];
  const source = lessonFor("java", id)!.code.java!;
  test(id + " displayed Java matches the final frame", () => {
    for (const n of new Set(values)) {
      const lines = flow.lines?.(source, n) ?? source;
      const result = execute(lines.map(([code]) => code).join("\n"));
      assert.ok(result.ok, result.error);
      assert.equal(flow.frames(n, "java").at(-1)?.output, result.out, id + " input " + n);
    }
  });
}
