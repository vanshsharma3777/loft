import assert from "node:assert/strict";
import test from "node:test";
import { topicGroups } from "../app/_ui/topic-groups";
import { LANGS } from "../lib/content";
import { levels } from "../lib/levels";
import { lessonLinks, track } from "../lib/tracks";

const curriculum = {
  cpp: {
    Basics: "variables strings conditions switch loops arrays functions recursion",
    Memory: "references pointers memory",
    "Standard library": "lists-and-dictionaries sets iterators algorithms",
    OOP: "oop constructors encapsulation inheritance method-overloading method-overriding polymorphism abstraction",
    Advanced: "templates exceptions lambdas smart-pointers threads",
  },
  java: {
    "Basics": "variables strings conditions switch loops arrays functions recursion",
    "Collections": "lists-and-dictionaries",
    "OOP": "oop constructors static encapsulation inheritance method-overloading method-overriding polymorphism abstraction interfaces",
    "Advanced": "enums records exceptions generics lambdas streams threads",
  },
  python: {
    "Basics": "variables strings conditions match loops lists-and-dictionaries tuples-and-sets functions recursion",
    "Organizing code": "modules exceptions files",
    "OOP": "oop constructors encapsulation inheritance method-overriding polymorphism abstraction",
    "Advanced": "comprehensions closures decorators generators context-managers threads async",
  },
  go: {
    "Basics": "variables strings conditions switch loops functions recursion lists-and-dictionaries",
    "Types": "pointers structs-and-interfaces methods embedding generics",
    "Errors": "errors defer panic-and-recover",
    "Concurrency": "concurrency mutex-and-waitgroup select context",
    "Projects": "packages testing",
  },
  rust: {
    "Basics": "variables strings conditions match loops functions recursion",
    "Ownership": "ownership borrowing slices lists-and-dictionaries",
    "Types": "structs enums option-and-result traits generics",
    "Advanced": "lifetimes closures iterators modules smart-pointers threads",
  },
};

for (const language of LANGS) {
  test(language + " groups, order and level prerequisites", () => {
    const topics = track(language);
    assert.deepEqual(
      topicGroups(topics).map(([name, items]) => [name, items.map(t => t.id).join(" ")]),
      Object.entries(curriculum[language]),
    );
    assert.equal(new Set(topics.map(t => t.id)).size, topics.length);
    const stages = levels(language);
    assert.deepEqual(stages.map(s => s.passes), [3, 5, 8]);
    for (const id of stages.flatMap(s => s.needs)) {
      assert.ok(topics.some(t => t.id === id), id);
    }
  });

  test(language + " links follow the published order across groups", () => {
    const topics = track(language);
    const published = topics.filter(t => t.available);
    for (const [i, topic] of published.entries()) {
      assert.deepEqual(lessonLinks(language, topic.id), {
        group: topic.group,
        previous: published[i - 1],
        next: published[i + 1],
      });
    }
    for (const topic of topics.filter(t => !t.available)) {
      assert.equal(lessonLinks(language, topic.id), null);
    }
    assert.equal(lessonLinks(language, "missing"), null);
  });
}
