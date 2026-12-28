import assert from "node:assert/strict";
import test from "node:test";
import { LANGS } from "../lib/content";
import { lessonFor } from "../lib/registry";
import { recursionStudy } from "../lib/comparisons/recursion";

for (const left of LANGS) {
  for (const right of LANGS) {
    if (left === right) continue;
    test(`Recursion: ${left} → ${right}`, () => {
      const study = recursionStudy(left, right);
      assert.deepEqual(study.languages, [left, right]);
      assert.equal(study.steps.length, 6);
      const concepts = [/fact\(/, /\bn\b/, /n <= 1/, /^fact\(n\s*-\s*1\)$/, /n \* fact/, /fact\(4\)/];
      for (const [i, language] of study.languages.entries()) {
        const lesson = lessonFor(language, "recursion")!;
        assert.deepEqual(study.code[i], lesson.code[language]);
        assert.equal(study.summary.at(-1)?.[i + 1], lesson.predict.answer);
        study.steps.forEach((step, index) => {
          const { code, mark } = step.snippets[i];
          assert.match(code, concepts[index]);
          assert.ok(study.code[i].some(([line]) => line.includes(code)), code);
          for (const token of mark) assert.ok(code.includes(token), token);
          assert.ok(step.difference && step.why && step.same);
        });
      }
    });
  }
}
