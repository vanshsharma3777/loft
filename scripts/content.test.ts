import assert from "node:assert/strict";
import test from "node:test";
import { examples, findTopic, javaLoops, LANGS, TOPICS } from "../lib/content";
import { getChallenge, lessonFor } from "../lib/registry";
import { track } from "../lib/tracks";
import { GET } from "../app/api/lessons/[id]/route";

test("legacy catalog and alternate Java examples remain available", () => {
  assert.equal(new Set(TOPICS.map(t => t.id)).size, TOPICS.length);
  assert.deepEqual(examples(findTopic("loops")!, "java"), javaLoops);
  assert.ok(javaLoops.length > 1);
});

for (const lang of LANGS) {
  test(lang + " track distinguishes published lessons from standalone challenges", () => {
    const topics = track(lang);
    assert.equal(new Set(topics.map(t => t.id)).size, topics.length);
    if (lang === "python") assert.equal(topics.find(t => t.id === "oop")?.title, "OOP");
    for (const { id, available } of topics) {
      const lesson = lessonFor(lang, id);
      assert.equal(available, !!lesson?.code[lang]?.length);
      if (!available) continue;
      assert.equal(lesson?.id, id);
      const challenge = getChallenge(id, lang);
      assert.ok(challenge?.broken && challenge.fixed && challenge.expected);
      assert.notEqual(challenge.broken, challenge.fixed);
    }
    assert.equal(lessonFor(lang, "__proto__"), undefined);
    assert.equal(getChallenge("constructor", lang), undefined);
  });

  test(lang + " API preserves comparison data and hides solutions", async () => {
    for (const topic of TOPICS) {
      const id = topic.id;
      const lesson = lessonFor(lang, id);
      assert.deepEqual(lesson?.code[lang], topic.code[lang]);
      if (!lesson) continue;
      const response = await GET(new Request("https://example.test/api/lessons/" + id + "?lang=" + lang),
        { params: Promise.resolve({ id }) });
      assert.equal(response.status, 200);
      const data = await response.json();
      assert.deepEqual(data.code, topic.code);
      assert.deepEqual(data.guide, lesson.guides?.[lang] ?? lesson.guide);
      assert.deepEqual(data.predict, { question: lesson.predict.question });
      assert.equal(data.fix[lang], getChallenge(id, lang)?.broken);
      assert.ok(!("expected" in data) && !("fixed" in data));
    }
  });
}

test("language-specific lessons sharing an ID resolve independently", () => {
  const go = lessonFor("go", "concurrency");
  const python = lessonFor("python", "concurrency");
  assert.ok(go && python);
  assert.notEqual(go, python);
  assert.deepEqual(Object.keys(go.code), ["go"]);
  assert.deepEqual(Object.keys(python.code), ["python"]);
  assert.equal(lessonFor("python", "switch"), undefined);
  assert.equal(lessonFor("java", "match"), undefined);
});

test("Python lessons with shared IDs use their own code and challenges", () => {
  for (const id of ["oop", "constructors", "inheritance", "method-overriding", "polymorphism", "exceptions", "threads"]) {
    assert.ok(track("python").some(t => t.id === id && t.available));
    assert.notEqual(lessonFor("python", id), lessonFor("java", id));
    assert.notEqual(getChallenge(id, "python")?.broken, getChallenge(id, "java")?.broken);
  }
  for (const id of ["modules", "decorators", "generators"]) {
    assert.deepEqual(LANGS.filter(lang => lessonFor(lang, id)), id === "modules" ? ["python", "rust"] : ["python"]);
  }
});
