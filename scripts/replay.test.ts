import test from "node:test";
import assert from "node:assert/strict";
import { replaySteps } from "../app/_ui/replay";
import { LANGS, TOPICS } from "../lib/content";
import { lessonFor } from "../lib/registry";
import { visualizerFor } from "../lib/visualizers";

for (const lang of LANGS) {
  test(lang + " replays point to actual lesson lines", () => {
    for (const {id} of TOPICS) {
      const lines = lessonFor(lang, id)?.code[lang];
      if (!lines || !visualizerFor(id, lang)) continue;
      const steps = replaySteps(id, lang, lines);
      assert.ok(steps.length, id);
      for (const step of steps) assert.ok(lines[step.line], id);
    }
  });
  test(lang + " keeps separate loop passes and recursive calls", () => {
    const lines = lessonFor(lang, "loops")?.code[lang];
    if (!lines) return; // C++ loops arrive in a later phase
    const additions = replaySteps("loops", lang, lines).filter(step => step.text.startsWith("Add "));
    assert.equal(additions.length, 3);
    assert.match(String(additions[1].before), /total = 1/);
    assert.match(String(additions[1].after), /total = 3/);
    const calls = replaySteps("recursion", lang, lessonFor(lang, "recursion")!.code[lang]!);
    assert.equal(calls.at(-1)?.after, "Print 24");
  });
}
