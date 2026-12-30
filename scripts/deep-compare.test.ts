import test from "node:test";
import assert from "node:assert/strict";
import { deep } from "../lib/comparisons/deep";
import { LANGS } from "../lib/content";
import { lessonFor } from "../lib/registry";

for (const [topic, data] of Object.entries(deep)) {
  test("comparison covers every language with a " + topic + " lesson", () => {
    const withLesson = LANGS.filter(l => lessonFor(l, topic)?.code[l]?.length);
    assert.deepEqual(Object.keys(data.languages).sort(), [...withLesson].sort());
  });
}
