import assert from "node:assert/strict";
import test from "node:test";
import { flows, flowLine } from "../app/_ui/visuals/flows";
import { rustFlows } from "../app/_ui/visuals/rust";
import { lessonFor } from "../lib/registry";
import { LANGS, TOPICS } from "../lib/content";
import { buildTrace, recursionLine, visualizerFor } from "../lib/visualizers";

for (const topic of TOPICS) {
  const visual = visualizerFor(topic.id);
  if (!visual) continue;
  for (const language of LANGS) {
    const source = lessonFor(language, topic.id)?.code[language];
    if (!source || !visualizerFor(topic.id, language)) continue;
    test(topic.id + " / " + language, () => {
      if (visual === "flow") {
        const flow = (language === "rust" && rustFlows[topic.id]) || flows[topic.id];
        const input = flow.input;
        const values = !input ? [0] : input.options ?? Array.from(
          { length: input.max - input.min + 1 }, (_, i) => input.min + i);
        assert.equal(visualizerFor(topic.id, language), "flow");
        for (const n of values) {
          const lines: typeof source = flow.lines?.(source, n) ?? source;
          const frames = flow.frames(n, language);
          assert.ok(frames.length);
          const hits = frames.map((frame, i) => {
            const line = flowLine(lines, frame);
            assert.ok(lines[line]?.[0].trim(), "Input " + n + ", step " + (i + 1) + ": " + frame.text);
            return line;
          });
          if (topic.id === "functions") {
            assert.ok(lines[hits[0]][0].includes("add(" + n + ", 20)"));
            assert.match(lines[hits[1]][0], /add\(.*a.*b/);
            assert.match(lines[hits[2]][0], /a \+ b/);
            assert.equal(hits[3], hits[0]);
            assert.equal(frames.at(-1)?.output, (language === "python" ? "" : "Sum: ") + (n + 20));
          }
          if (topic.id === "switch" || topic.id === "match") {
            const expected = topic.id === "switch"
              ? ["Invalid day", "Monday", "Tuesday", "Wednesday"][n] ?? "Invalid day"
              : n === 200 ? "Request successful" : n === 404 ? "Resource not found"
                : n === 500 ? "Internal server error" : "Unknown status code";
            assert.ok(lines[hits[0]][0].includes(String(n)));
            assert.equal(frames.at(-1)?.output, expected);
            assert.equal(new Set(hits.filter(i => /[Pp]rint/.test(lines[i][0]) &&
              (language !== "rust" || lines[i][0].includes(expected)))).size, 1);
            const action = frames.findIndex(f => f.output !== undefined);
            assert.ok(lines[hits[action]][0].includes('"' + expected + '"'));
          }
          if (topic.id === "generators") assert.equal(frames.at(-1)?.output, n + "\n" + (n + 1));
          if (topic.id === "decorators") assert.equal(frames.at(-1)?.output, "Total: " + n * 4);
          if (topic.id === "static") assert.equal(frames.at(-1)?.output, String(n + 2));
          if (topic.id === "polymorphism") assert.equal(frames.at(-1)?.output, String(n));
          if (topic.id === "threads" && language !== "rust") assert.equal(frames.at(-1)?.output, "Saved\nDone");
          if (topic.id === "oop") assert.ok(hits[1] < hits[2]);
          if (topic.id === "concurrency") {
            assert.equal(new Set(hits).size, hits.length);
            if (language === "go") {
              assert.ok(hits.some(i => lines[i][0].trim() === "result := <-ch"));
            }
          }
        }
      } else if (visual === "recursion") {
        for (let n = 1; n <= 12; n++) {
          assert.match(source[recursionLine(source, true, n)][0], /fact\(/);
          assert.match(source[recursionLine(source, false, n)][0], n === 1 ? /if/ : /fact\(/);
        }
      } else {
        for (let a = 0; a <= visual.inputs[0].max; a++) {
          for (let b = 0; b <= visual.inputs[1].max; b++) {
            const { lines, frames } = buildTrace(visual, source, language, a, b);
            assert.ok(frames.length);
            for (const frame of frames) assert.ok(lines[frame.line]?.[0].trim(), frame.text);
          }
        }
      }
    });
  }
}

test("flow coverage and input limits", () => {
  for (const lang of LANGS) {
    assert.equal(visualizerFor("functions", lang), "flow");
    const usesSwitch = lang === "java" || lang === "go";
    assert.equal(visualizerFor("switch", lang), usesSwitch ? "flow" : null);
    assert.equal(visualizerFor("match", lang), usesSwitch ? null : "flow");
  }
  assert.deepEqual(flows.switch.input?.options, [1, 2, 3, 4]);
  assert.deepEqual(flows.match.input?.options, [200, 404, 500, 418]);
  assert.deepEqual(flows.functions.input, { label: "First number", min: 0, max: 99, initial: 10 });
});
