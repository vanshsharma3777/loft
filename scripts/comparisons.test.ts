import assert from "node:assert/strict";
import test from "node:test";
import { LANGS } from "../lib/content";
import { lessonFor } from "../lib/registry";
import { recursionStudy } from "../lib/comparisons/recursion";

for (const left of LANGS.filter(l => l !== "cpp")) {
  for (const right of LANGS.filter(l => l !== "cpp")) {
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

import { comparisonTopics, matchingLine, steps } from "../lib/content/common/comparisons";
import { notes, outputs, outputNote, transferTip } from "../lib/comparisons/guide";
import { available } from "../lib/tracks";

for (const topic of comparisonTopics) {
  const supported = LANGS.filter(lang => lang !== "cpp" && available(lang, topic));
  for (const known of supported) {
    for (const target of supported) {
      if (target === known) continue;
      test(topic + ": mapped steps from " + known + " to " + target, () => {
        for (const lang of [known, target]) {
          const lines = lessonFor(lang, topic)!.code[lang]!;
          assert.ok(outputs[topic][lang]);
          assert.ok(notes[lang as Exclude<typeof lang, "cpp">][topic]);
          for (const step of steps[topic]) {
            const index = matchingLine(step, lang, lines);
            const anchor = step.match[lang]!;
            assert.equal(lines[index][0].trim(), typeof anchor === "string" ? anchor : anchor.line);
            assert.ok(step.meaning && step.notes[lang]);
            assert.equal(matchingLine(step, lang, [["", ""], ...lines]), index + 1);
          }
        }
        assert.ok(outputNote(topic, [known, target]));
        assert.ok(transferTip(topic, known, target));
      });
    }
  }
}

test("Java add highlights the integer return, never the decimal overload", () => {
  const lines = lessonFor("java", "functions")!.code.java!;
  const index = matchingLine(steps.functions[1], "java", lines);
  assert.match(lines[index - 1][0], /int add\(int/);
  assert.throws(() => matchingLine(steps.functions[1], "java", lines.slice(index + 1)));
});
