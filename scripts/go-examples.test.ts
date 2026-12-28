import { goLessons } from "../app/_ui/visuals/go";
import type { Flow } from "../app/_ui/visuals/flows";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync, unlinkSync, rmdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { getChallenge, lessonFor } from "../lib/registry";
import { track } from "../lib/tracks";

function execute(source: string) {
  const cwd = mkdtempSync(join(tmpdir(), "loft-go-"));
  const file = join(cwd, "main.go");
  writeFileSync(file, source);
  try {
    const result = spawnSync("go", ["run", "main.go"], {
      cwd, encoding: "utf8", timeout: 60000, windowsHide: true,
    });
    if (result.error) throw result.error;
    return { ok: result.status === 0, out: result.stdout.trim().replaceAll("\r\n", "\n"), error: result.stderr };
  } finally {
    unlinkSync(file);
    rmdirSync(cwd);
  }
}

for (const { id } of track("go")) {
  test(id + " Go lesson and prediction", () => {
    const lesson = lessonFor("go", id);
    assert.ok(lesson?.code.go?.length);
    const lines = lesson.code.go!;
    for (const [code, note] of lines) {
      const count = note.trim().split(/(?<=[.!?])\s+/).length;
      assert.ok(count >= 2 && count <= 3, code);
    }
    const source = lines.map(([code]) => code).join("\n");
    const result = execute(source);
    assert.ok(result.ok, result.error);
    if (id === "concurrency") {
      assert.ok(source.includes("time.Sleep(" + lesson.predict.answer + " * time.Second)"));
      assert.ok(result.out.endsWith("Background result: done"));
    } else {
      const answer = id === "functions" ? "Sum: " + lesson.predict.answer : lesson.predict.answer;
      assert.equal(result.out.split("\n").at(-1), answer);
    }
  });

  test(id + " Go challenge", () => {
    const task = getChallenge(id, "go");
    assert.ok(task);
    assert.equal(lessonFor("go", id)?.fix.go, task.broken);
    const broken = execute(task.broken);
    assert.ok(!broken.ok || broken.out !== task.expected);
    const fixed = execute(task.fixed);
    assert.ok(fixed.ok, fixed.error);
    assert.equal(fixed.out, task.expected);
  });
}

for (const [id, scene] of Object.entries(goLessons)) {
  const flow: Flow = scene;
  const input = flow.input!;
  const values = input.options ?? [input.min, input.initial, input.max];
  const source = lessonFor("go", id)!.code.go!;
  test(id + " displayed Go matches the final frame", () => {
    for (const n of new Set(values)) {
      const lines = flow.lines?.(source, n) ?? source;
      const result = execute(lines.map(([code]) => code).join("\n"));
      assert.ok(result.ok, result.error);
      assert.equal(flow.frames(n, "go").at(-1)?.output, result.out, id + " input " + n);
    }
  });
}
