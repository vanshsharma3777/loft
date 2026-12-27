import assert from "node:assert/strict";
import test from "node:test";
import { flows, flowLine } from "../app/_ui/visuals/flows";
import { LANGS, TOPICS } from "../lib/content";
import { buildTrace, recursionLine, visualizerFor } from "../lib/visualizers";

for (const topic of TOPICS) {
  const visual = visualizerFor(topic.id);
  if (!visual) continue;
  for (const language of LANGS) {
    const source = topic.code[language];
    if (!source) continue;
    test(topic.id + " / " + language, () => {
      if (visual === "flow") {
        const flow = flows[topic.id];
        for (let n = flow.input?.min ?? 0; n <= (flow.input?.max ?? 0); n++) {
          const lines = flow.lines?.(source, n) ?? source;
          const frames = flow.frames(n, language === "python");
          assert.ok(frames.length);
          const hits = frames.map((frame, i) => {
            const line = flowLine(lines, frame);
            assert.ok(lines[line]?.[0].trim(), "Input " + n + ", step " + (i + 1) + ": " + frame.text);
            return line;
          });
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
