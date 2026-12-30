"use client";
import Lab from "../components/Lab";
import { useState, type ComponentType, type ReactNode } from "react";
import { generators, decorators } from "./python";
import { pythonLessons } from "./python-lessons";
import { goLessons } from "./go";
import { javaLessons } from "./java-lessons";
import { staticMembers, polymorphism, threads } from "./java";
import { cases, functions } from "./calls-and-cases";
import type { Lang, Lines } from "../api";
import { rustFlows } from "./rust";
import { cppFlows } from "./cpp";
import Tabs from "../components/tabs";

export type Frame = { output?: string; at: RegExp; occurrence?: number; text: string; scene: ReactNode };
export type Flow = {
  input?: { label: string; min: number; max: number; initial: number; options?: never }
    | { label: string; options: number[]; names?: string[]; initial: number };
  guide: string;
  lines?: (lines: Lines, n: number) => Lines;
  frames: (n: number, language: Lang) => Frame[];
};

const Node = ({ on, label, value }: { on?: boolean; label: string; value?: ReactNode }) =>
  <div className="node" data-on={!!on}><span>{label}</span>{value !== undefined && <strong key={String(value)}>{value}</strong>}</div>;

const conditions: Flow = {
  input: { label: "Order total", min: 0, max: 100, initial: 50 },
  guide: "The program asks one yes or no question. Only one of the two paths runs.",
  lines: (lines, n) => lines.map(([s, why]) => [s.replace(/(total\s*:?=\s*)\d+/, "$1" + n), why]),
  frames: n => {
    const yes = n >= 50;
    const scene = (stage: number) => <>
      <Node on={stage === 0} label="total" value={n} />
      <Node on={stage === 1} label={`Is ${n} >= 50?`} value={stage ? (yes ? "Yes" : "No") : "?"} />
      <div className="branches">
        <Node on={stage === 2 && yes} label="Yes path" value="Free" />
        <Node on={stage === 2 && !yes} label="No path" value="Paid" />
      </div>
    </>;
    return [
      { at: /total\s*:?=|int total/, text: `Store ${n} in total.`, scene: scene(0) },
      { at: /\bif\b/, text: `Check if ${n} is 50 or more. The answer is ${yes ? "yes" : "no"}.`, scene: scene(1) },
      { at: yes ? /Free/ : /Paid/, text: `Print ${yes ? "Free" : "Paid"}. The other path is skipped.`, scene: scene(2) },
    ];
  },
};

const oop: Flow = {
  input: { label: "Deposit", min: -20, max: 100, initial: 50 },
  guide: "An object keeps its data and rules together. In this example, deposits go through a method that checks the amount.",
  lines: (lines, n) => lines.map(([s, why]) => [s.replace("deposit(50)", `deposit(${n})`), why]),
  frames: (n, lang) => {
    const python = lang === "python";
    const first = Math.max(n, 0);
    const scene = (call: string, balance: number) => <>
      <div className="chip" key={call}>{call}</div>
      <div className="object"><b>Account object</b><Node on label={python ? "balance" : "private balance"} value={balance} /></div>
    </>;
    return [
      { at: /(?:new |a = )Account/, text: "Create an account. Its balance starts at 0.", scene: scene(python ? "Account()" : "new Account()", 0) },
      { at: /a\.deposit\(/, text: n > 0 ? `${n} is more than 0, so add it.` : `${n} is not more than 0, so the rule rejects it.`, scene: scene(`deposit(${n})`, first) },
      { at: /a\.deposit\(/, occurrence: 2, text: "-10 is rejected. The balance does not change.", scene: scene("deposit(-10) ✕", first) },
      { at: /print(?:ln)?\(/, text: `Read the balance and print ${first}.`, scene: scene(python ? "a.balance" : "getBalance()", first), output: String(first) },
    ];
  },
};

const concurrency: Flow = {
  input: { label: "Workers", min: 1, max: 5, initial: 2 },
  guide: "Add or remove workers. The code shows one worker; the picture shows many doing the same job. Real finishing order can differ.",
  frames: (n, language) => {
    const python = language === "python";
    // One possible order. The slider repeats the worker in the picture only.
    function step(at: RegExp, text: string, stage: number, main = "running") {
      const worker = stage === 0 ? "ready" : stage === 1 ? "running" : "done";
      return { at, text, scene: <>
        <Node on={stage === 0 || stage === 3 || main === "waiting"} label="Main program" value={main} />
        {Array.from({ length: n }, (_, i) =>
          <div className="lane" data-stage={stage} key={i}>
            <span>{python ? "thread" : "goroutine"} {i + 1}</span><i style={{ animationDelay: i * 0.15 + "s" }} />
            <span>{worker}</span>
          </div>)}
      </> };
    }
    return [
      python
        ? step(/t\s*=\s*Thread\(/, "Create a thread for the background job. It has not started yet.", 0)
        : step(/ch\s*:=\s*make\(chan string\)/, "Create a channel named ch. It carries text between parts of the program.", 0),
      python
        ? step(/t\.start\(\)/, "Start the thread. The main program can keep working.", 1)
        : step(/go func\(\)/, "Start the background job in a goroutine. The main program can keep working.", 1),
      step(/Background job started/, "The worker prints that it has started.", 1),
      step(/time\.sleep\(2/i, "The worker pauses for two seconds. The main program can still run.", 1),
      step(/Main program is working/, "The main program prints its own message.", 1),
      python
        ? step(/t\.join\(\)/, "The main program waits for the thread to finish.", 1, "waiting")
        : step(/result\s*:=\s*<-\s*ch/, "The main program waits for a message from ch. It will save the message in result.", 1, "waiting"),
      step(/Background job finished/, "The worker prints that its job is finished.", python ? 2 : 1, "waiting"),
      ...(python ? [] : [step(/ch\s*<-\s*"done"/, 'The worker sends "done" through ch. The main program receives it in result.', 2, "received")]),
      python
        ? step(/Main program finished/, "The thread has ended. The main program prints its final message.", 3, "continues")
        : step(/Background result:/, 'The main program prints "Background result: done".', 3, "continues"),
    ];
  },
};

const borrowing: Flow = {
  guide: "s owns the text. view only borrows it to read, so nothing is copied.",
  frames: () => {
    const scene = (text: string, borrowed: boolean) => <>
      <Node on={!borrowed} label="s (owner)" value={`"${text}"`} />
      <div className="arrow" data-on={borrowed}>▲ borrows, read only</div>
      <Node on={borrowed} label="view" value={borrowed ? "&s" : "—"} />
    </>;
    return [
      { at: /String::from/, text: "s owns a new piece of text.", scene: scene("hi", false) },
      { at: /push_str/, text: "s can change the text because it is mut.", scene: scene("hi!", false) },
      { at: /&s/, text: "view borrows the text. s still owns it.", scene: scene("hi!", true) },
      { at: /println/, text: "Read the text through view.", scene: scene("hi!", true) },
    ];
  },
};

export const flows: Record<string, Flow> = { ...pythonLessons, ...goLessons, ...javaLessons, generators, decorators, static: staticMembers, polymorphism, threads, conditions, oop, concurrency, borrowing, functions, switch: cases("switch"), match: cases("match") };

export function flowFor(topic: string, language: Lang): Flow {
  if (language === "python" && Object.hasOwn(pythonLessons, topic)) return pythonLessons[topic as keyof typeof pythonLessons];
  if (language === "go" && Object.hasOwn(goLessons, topic)) return goLessons[topic as keyof typeof goLessons];
  if (language === "rust" && rustFlows[topic]) return rustFlows[topic];
  if (language === "cpp" && cppFlows[topic]) return cppFlows[topic];
  return flows[topic];
}

export function flowLine(lines: Lines, frame: Frame) {
  let remaining = frame.occurrence ?? 1;
  return lines.findIndex(([source]) => frame.at.test(source) && --remaining === 0);
}

type PlaybackProps = {
  count: number; lines: Lines; speed: number; setSpeed: (speed: number) => void;
  renderStep: (index: number) => { line: number; text: string; label: string; scene: ReactNode };
};

export default function FlowPlayer({ topic, lines, language, Playback }: { language: Lang; topic: string; lines: Lines; Playback: ComponentType<PlaybackProps> }) {
  const flow = flowFor(topic, language);
  const [n, setN] = useState(flow.input?.initial ?? 0);
  const [speed, setSpeed] = useState(1);
  const frames = flow.frames(n, language);
  const names = flow.input?.options && flow.input.names;
  const shown = flow.lines?.(lines, n) ?? lines;

  return <Lab kind="flow">
    <Tabs controls={flow.input?.options ? <label>{flow.input.label}
        <select value={n} onChange={e => setN(Number(e.target.value))}>
          {flow.input.options.map(value => <option key={value} value={value}>{names?.[value] ?? value}</option>)}
        </select>
      </label> : flow.input ? <label>{flow.input.label} = <b>{n}</b>{" "}
        <input type="range" min={flow.input.min} max={flow.input.max} value={n} aria-label={flow.input.label} onChange={e => setN(Number(e.target.value))} />
      </label> : null} items={[
      { label: "Animation", content: <Playback key={n + language} count={frames.length} lines={shown} speed={speed} setSpeed={setSpeed}
        renderStep={i => {
          const line = flowLine(shown, frames[i]);
          return { line, label: "Line " + (line + 1), text: frames[i].text, scene: <>
            <div className="meter flowHeading">
              <span>Live experiment</span>
              <span className="flex max-w-[42%] gap-[4px] [&_i]:h-[3px]! [&_i]:w-[14px]! [&_i]:rounded-[2px] [&_i]:bg-(--flow-step)! [&_i[data-filled=true]]:bg-accent!" aria-hidden="true">
                {frames.map((_, step) => <i key={step} data-filled={step <= i} />)}
              </span>
            </div>
            <div className="flow flex min-h-[246px] min-w-0 flex-1 flex-col justify-center gap-[12px] p-(--inset) [overflow-wrap:anywhere] compact:min-h-[174px] compact:gap-[9px]">{frames[i].scene}</div>
          </> };
        }} /> },
      { label: "How to read", content: <p className="flowGuide">{flow.guide}</p> },
    ]} />
  </Lab>;
}
