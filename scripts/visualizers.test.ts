import assert from "node:assert/strict";
import test from "node:test";
import { flows, flowFor, flowLine } from "../app/_ui/visuals/flows";
import { lessonFor } from "../lib/registry";
import { LANGS, TOPICS } from "../lib/content";
import { buildTrace, recursionLine, visualizerFor } from "../lib/visualizers";

const pythonOutputs: Record<string, (n: number) => string> = {
  "lists-and-dictionaries": () => "96",
  "tuples-and-sets": n => ["2", "3", "2"][n],
  modules: n => String(Math.floor((n + 5) / 6)),
  exceptions: n => ["Use digits", "2", "12"][n],
  files: n => ["K7", "B", "A12"][n],
  constructors: String,
  encapsulation: n => String(Math.max(0, n - 2)),
  inheritance: n => String(n + 6),
  "method-overriding": n => ["Buzz", "Chime"][n],
  abstraction: n => "Postage: " + n * 2,
  comprehensions: n => n > 0 ? "[6, " + n * 2 + ", 10]" : "[6, 10]",
  closures: n => String(12 + n),
  "context-managers": n => ["Tea", "Coffee", "Milk"][n] + "\nTrue",
  async: () => "Ready",
};

test("Python scene coverage", () => {
  for (const id of Object.keys(pythonOutputs)) {
    assert.equal(visualizerFor(id, "python"), "flow", id);
    assert.ok(TOPICS.some(topic => topic.id === id) && lessonFor("python", id)?.code.python);
  }
});

const goOutputs: Record<string, (n: number) => string> = {
  "lists-and-dictionaries": () => "96",
  pointers: n => String(n - 1),
  "structs-and-interfaces": n => ["Ready", "Sent", "Late"].map(msg => "Email: Mia " + msg + "\nText: Sam " + msg)[n],
  methods: n => String([0, 2, 1, 0, 1, 0, 3, 3, 3, 3][n]),
  embedding: n => String(n + 5),
  generics: n => "Locker " + n,
  errors: n => ["Use digits", "2", "12"][n],
  defer: n => "Open\nClosing early\n" + ["Locked", "Closed"][n],
  "panic-and-recover": () => "Job failed\nDesk ready",
  "mutex-and-waitgroup": n => String(n + 2),
  select: () => "Parcel 7",
  context: n => n ? "Searching" : "Stopped",
  testing: n => n ? "Failed 50" : "All passed",
};

test("Go scene coverage", () => {
  for (const id of Object.keys(goOutputs)) {
    assert.equal(visualizerFor(id, "go"), "flow", id);
    assert.ok(TOPICS.some(topic => topic.id === id) && lessonFor("go", id)?.code.go);
  }
});

const javaOutputs: Record<string, (n: number) => string> = {
  arrays: n => String([18, 21, 23, 16, 24][n - 1]),
  "lists-and-dictionaries": n => ["Vansh", "Vansh", "Aman Sharma", "90", "Vansh " + n, "Rahul 88"].join("\n"),
  constructors: String,
  encapsulation: n => String(Math.max(n - 2, 0)),
  inheritance: n => String(n + 4),
  "method-overloading": n => String(n ** 2 + 8),
  "method-overriding": n => ["Ding", "Chime"][n],
  abstraction: n => "Postage: " + n,
  interfaces: n => "Phone: " + ["Cake ready", "Bread ready", "Order ready"][n],
  exceptions: n => ["Use digits", "2", "12"][n],
  generics: n => "Locker " + n,
  lambdas: n => String(n + 2),
  streams: n => String(Number(n > 54) + Number(n > 58) + Number(n > 60) + Number(n > 65)),
};

test("Java scene coverage", () => {
  for (const id of Object.keys(javaOutputs)) {
    assert.equal(visualizerFor(id, "java"), "flow", id);
    assert.ok(lessonFor("java", id)?.code.java);
  }
});

// C++ animations are compared with real program output in cpp-examples.test.ts.
for (const topic of TOPICS) {
  const visual = visualizerFor(topic.id);
  if (!visual) continue;
  for (const language of LANGS) {
    const source = lessonFor(language, topic.id)?.code[language];
    if (!source || !visualizerFor(topic.id, language)) continue;
    test(topic.id + " / " + language, () => {
      if (visual === "flow") {
        const flow = flowFor(topic.id, language);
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
          if (language === "python" && Object.hasOwn(pythonOutputs, topic.id)) {
            assert.equal(frames.at(-1)?.output, pythonOutputs[topic.id](n));
            if (n === input?.initial) assert.deepEqual(lines, source);
            else assert.notDeepEqual(lines, source);
            if (topic.id === "method-overriding") assert.match(lines[hits[3]][0], n ? /Chime/ : /Buzz/);
            if (topic.id === "inheritance" || topic.id === "encapsulation") {
              const calls = hits.filter(i => /van\.drive|machine\.sell/.test(lines[i][0]));
              assert.equal(new Set(calls).size, 2);
            }
          }
          if (language === "go" && Object.hasOwn(goOutputs, topic.id)) {
            assert.equal(frames.at(-1)?.output, goOutputs[topic.id](n));
            if (n === input?.initial) assert.deepEqual(lines, source);
            else assert.notDeepEqual(lines, source);
            if (topic.id === "select") assert.match(lines[hits.at(-1)! - 1][0], n ? /pickup/ : /delivery/);
          }
          if (language === "java" && Object.hasOwn(javaOutputs, topic.id)) {
            assert.equal(frames.at(-1)?.output, javaOutputs[topic.id](n), topic.id + " input " + n);
            if (n === input?.initial) assert.deepEqual(lines, source);
            else assert.notDeepEqual(lines, source);
            if (topic.id === "encapsulation" || topic.id === "inheritance") {
              const calls = hits.filter(i => /machine\.sell|van\.drive/.test(lines[i][0]));
              assert.equal(new Set(calls).size, 2);
            }
            if (topic.id === "lists-and-dictionaries") {
              const edits = hits.filter(i => /students\.add|marks\.put/.test(lines[i][0]));
              assert.equal(new Set(edits).size, 7);
            }
          }
          if (topic.id === "functions" && language !== "cpp") {
            assert.ok(lines[hits[0]][0].includes("add(" + n + ", 20)"));
            assert.match(lines[hits[1]][0], /add\(.*a.*b/);
            assert.match(lines[hits[2]][0], /a \+ b/);
            assert.equal(hits[3], hits[0]);
            assert.equal(frames.at(-1)?.output, (language === "python" ? "" : "Sum: ") + (n + 20));
          }
          if ((topic.id === "switch" || topic.id === "match") && language !== "cpp") {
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
          if (topic.id === "polymorphism" && language !== "cpp") assert.equal(frames.at(-1)?.output, String(n));
          if (topic.id === "threads" && language !== "rust" && language !== "cpp") assert.equal(frames.at(-1)?.output, "Saved\nDone");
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
  for (const lang of LANGS.filter(l => l !== "cpp")) {
    assert.equal(visualizerFor("functions", lang), "flow");
    const usesSwitch = lang === "java" || lang === "go";
    assert.equal(visualizerFor("switch", lang), usesSwitch ? "flow" : null);
    assert.equal(visualizerFor("match", lang), usesSwitch ? null : "flow");
  }
  assert.deepEqual(flows.switch.input?.options, [1, 2, 3, 4]);
  assert.deepEqual(flows.match.input?.options, [200, 404, 500, 418]);
  assert.deepEqual(flows.functions.input, { label: "First number", min: 0, max: 99, initial: 10 });
});
