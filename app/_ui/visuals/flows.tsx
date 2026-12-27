"use client";
import { useState, type ComponentType, type ReactNode } from "react";
import type { Lines } from "../api";
import Tabs from "../components/tabs";

type Frame = { at: RegExp; text: string; scene: ReactNode };
type Flow = {
  input?: { label: string; min: number; max: number; initial: number };
  guide: string;
  lines?: (lines: Lines, n: number) => Lines;
  frames: (n: number, python: boolean) => Frame[];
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
  guide: "An object keeps its data and rules together. Only its methods change the balance.",
  lines: (lines, n) => lines.map(([s, why]) => [s.replace("deposit(50)", `deposit(${n})`), why]),
  frames: n => {
    const first = Math.max(n, 0);
    const scene = (call: string, balance: number) => <>
      <div className="chip" key={call}>{call}</div>
      <div className="object"><b>Account object</b><Node on label="private balance" value={balance} /></div>
    </>;
    return [
      { at: /new Account/, text: "Create an account. Its balance starts at 0.", scene: scene("new Account()", 0) },
      { at: /a\.deposit\((?!-10)/, text: n > 0 ? `${n} is more than 0, so add it.` : `${n} is not more than 0, so the rule rejects it.`, scene: scene(`deposit(${n})`, first) },
      { at: /deposit\(-10\)/, text: "-10 is rejected. The balance does not change.", scene: scene("deposit(-10) ✕", first) },
      { at: /println/, text: `Ask the object for its balance and print ${first}.`, scene: scene("getBalance()", first) },
    ];
  },
};

const concurrency: Flow = {
  input: { label: "Workers", min: 1, max: 5, initial: 2 },
  guide: "Add or remove workers. The code shows one worker; the picture shows many doing the same job. Real finishing order can differ.",
  frames: (n, python) => {
    const scene = (stage: number) => <>
      <Node on={stage === 0 || stage === 3} label="Main program" value={stage === 3 ? "continues" : stage ? "waiting" : "running"} />
      {Array.from({ length: n }, (_, i) =>
        <div className="lane" data-stage={stage} key={i}>
          <span>{python ? "thread" : "goroutine"} {i + 1}</span><i style={{ animationDelay: i * 0.15 + "s" }} />
          <span>{stage === 0 ? "ready" : stage === 1 ? "running" : "done"}</span>
        </div>)}
    </>;
    const at = python ? [/Thread\(/, /\.start\(/, /\.start\(/, /\.join\(/] : [/make\(chan/, /go func/, /go func/, /<-ch\)/];
    return [
      "Get ready. No worker is running yet.",
      "Start the workers. They run alongside the main program.",
      "Each worker finishes its job.",
      python ? "join waits for the thread, then main continues." : "Main receives from the channel, then continues.",
    ].map((text, i) => ({ at: at[i], text, scene: scene(i) }));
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

export const flows: Record<string, Flow> = { conditions, oop, concurrency, borrowing };

type PlaybackProps = {
  count: number; lines: Lines; speed: number; setSpeed: (speed: number) => void;
  renderStep: (index: number) => { line: number; text: string; label: string; scene: ReactNode };
};

export default function FlowPlayer({ topic, lines, Playback }: { topic: string; lines: Lines; Playback: ComponentType<PlaybackProps> }) {
  const flow = flows[topic];
  const [n, setN] = useState(flow.input?.initial ?? 0);
  const [speed, setSpeed] = useState(1);
  const python = lines.some(([s]) => s.includes("Thread"));
  const frames = flow.frames(n, python);
  const shown = flow.lines?.(lines, n) ?? lines;

  return <section className="lab">
    <div className="labhead">
      <small><i /> Live experiment</small>
      {flow.input && <label>{flow.input.label} = <b>{n}</b>{" "}
        <input type="range" min={flow.input.min} max={flow.input.max} value={n} aria-label={flow.input.label} onChange={e => setN(Number(e.target.value))} />
      </label>}
    </div>
    <Tabs items={[
      { label: "Animation", content: <Playback key={n + String(python)} count={frames.length} lines={shown} speed={speed} setSpeed={setSpeed}
        renderStep={i => {
          const line = shown.findIndex(([s]) => frames[i].at.test(s));
          return { line, label: "Line " + (line + 1), text: frames[i].text, scene: <div className="flow">{frames[i].scene}</div> };
        }} /> },
      { label: "How to read", content: <p className="flowGuide">{flow.guide}</p> },
    ]} />
  </section>;
}
