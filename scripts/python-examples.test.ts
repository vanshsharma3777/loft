import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { getChallenge, lessonFor } from "../lib/registry";
import { track } from "../lib/tracks";
import { flows } from "../app/_ui/visuals/flows";

function execute(source: string) {
  const result = spawnSync(process.env.PYTHON ?? (process.platform === "win32" ? "python" : "python3"),
    ["-I", "-c", source], { encoding: "utf8", timeout: 10000 });
  if (result.error) throw result.error;
  return { ok: result.status === 0, out: result.stdout.trim().replaceAll("\r\n", "\n"), error: result.stderr };
}

const topics = track("python").map(t => t.id);
for (const id of [...topics, "concurrency"]) {
  const lesson = lessonFor("python", id)!;
  const task = getChallenge(id, "python")!;
  const lines = lesson.code.python!;
  test(id + " Python example", () => {
    const result = execute(lines.map(([code]) => code).join("\n"));
    assert.ok(result.ok, result.error);
    if (["oop", "constructors", "inheritance", "method-overriding", "polymorphism",
      "modules", "generators", "decorators", "exceptions", "threads"].includes(id)) {
      assert.equal(result.out.split("\n").at(-1), lesson.predict.answer);
      for (const [, note] of lines) assert.ok(note.length > 0);
    }
  });
  test(id + " Python challenge", () => {
    const broken = execute(task.broken);
    assert.ok(!broken.ok || broken.out !== task.expected);
    const fixed = execute(task.fixed);
    assert.ok(fixed.ok, fixed.error);
    assert.equal(fixed.out, task.expected);
  });
  if (["oop", "polymorphism", "generators", "decorators", "threads"].includes(id)) {
    test(id + " animated output matches Python", () => {
      const flow = flows[id];
      const input = flow.input;
      const values = !input ? [0] : input.options ?? [input.min, input.initial, input.max];
      for (const n of values) {
        const shown = flow.lines?.(lines, n) ?? lines;
        const result = execute(shown.map(([code]) => code).join("\n"));
        assert.ok(result.ok, result.error);
        assert.equal(flow.frames(n, "python").at(-1)?.output, result.out);
      }
    });
  }
}
