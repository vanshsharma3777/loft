import type { ReactNode } from "react";
import { useState } from "react";
import { visualizerFor, recursionLine } from "@/lib/visualizers";
import { flowFor, flowLine } from "./visuals/flows";
import type { Lang, Lines } from "./api";

type Step = { line: number; before: ReactNode; after: ReactNode; text: string };

export function replaySteps(topic: string, lang: Lang, lines: Lines): Step[] {
  const visual = visualizerFor(topic, lang);
  if (!visual) return [];
  if (visual === "flow") {
    const flow = flowFor(topic, lang);
    const n = flow.input?.initial ?? 0;
    if (flow.lines?.(lines, n).some(([code], i) => code !== lines[i][0])) return [];
    const frames = flow.frames(n, lang);
    return frames.map((frame, i) => ({
      line: flowLine(lines, frame), text: frame.text,
      before: frames[i - 1]?.scene ?? "Start of example", after: frame.scene,
    }));
  }
  if (visual === "recursion") {
    const steps: Step[] = [];
    const start = lines.findIndex(([code]) => /fact\(\d+\)/.test(code));
    const input = Number(lines[start]?.[0].match(/fact\((\d+)\)/)?.[1]);
    if (!input || input > 12) return [];
    const call = recursionLine(lines, true, input);
    const check = recursionLine(lines, false, 1);
    const base = lines.findIndex(([code]) => code.trim() === "return 1");
    function fact(n: number): number {
      const value = "n = " + n;
      steps.push({line: call, before: "fact(" + n + ")", after: value, text: "This call gets its own n."});
      if (n > 1 || base >= 0) steps.push({line: check, before: value, after: value, text: n > 1 ? "Keep going." : "Stop here."});
      const smaller = n > 1 ? fact(n - 1) : 1;
      const result = n * smaller;
      steps.push({line: n > 1 ? recursionLine(lines, false, n) : base >= 0 ? base : check,
        before: value, after: "Returns " + result, text: n > 1 ? n + " × " + smaller + " = " + result : "The smallest call returns 1."});
      return result;
    }
    const result = fact(input);
    steps.push({line: start, before: "fact(" + input + ")", after: "Print " + result, text: "Print the value that came back."});
    return steps;
  }
  const { frames } = visual.trace(lines, lang, visual.inputs[0].initial, visual.inputs[1].initial);
  const values = frames.map(frame => Object.entries(frame.values)
    .map(([key, value]) => key + " = " + (value ?? "unset")).join(" · "));
  return frames.map((frame, i) => ({
    line: frame.line, text: frame.text, before: values[i - 1] ?? "No values yet", after: values[i],
  }));
}

export function Replay({ topic, lang, lines, line }: { topic: string; lang: Lang; lines: Lines; line: number }) {
  const [turn, change] = useState(0);
  const steps = replaySteps(topic, lang, lines).filter(step => step.line === line);
  const step = steps[turn];
  return <section aria-live="polite" className="col-span-full grid min-w-0 gap-3 rounded-2xl border border-edge p-4">
    <strong className="text-accent">Line {line + 1} · <code className="break-all">{lines[line][0]}</code></strong>
    {step ? <>
      {steps.length > 1 && <div className="controls">
        <button type="button" disabled={!turn} onClick={() => change(turn - 1)}>Previous</button>
        Pass {turn + 1} of {steps.length}
        <button type="button" disabled={turn + 1 === steps.length} onClick={() => change(turn + 1)}>Next</button>
      </div>}
      <div className="grid gap-3 sm:grid-cols-2">
        {(["before", "after"] as const).map(side => <div key={side} className="min-w-0 rounded-xl border border-edge p-3">
          <strong className={side === "after" ? "text-success" : "text-muted"}>{side === "after" ? "After" : "Before"}</strong>
          <div className="flow mt-2 grid gap-2 overflow-auto font-mono text-sm [overflow-wrap:anywhere] [&_.node]:flex [&_.node]:flex-wrap [&_.node]:justify-between [&_.node]:gap-2 [&_.node]:p-1 [&_.node_strong]:text-accent">{step[side]}</div>
        </div>)}
      </div>
      <p>{step.text}</p>
    </> : <p>{lines[line][1]} No recorded values for this line.</p>}
  </section>;
}
