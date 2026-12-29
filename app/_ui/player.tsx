"use client";
import Lab from "./components/Lab";
import { buildTrace, recursionLine, visualizerFor, type Experiment, type ValueFrame } from "@/lib/visualizers";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "./common";
import { names, api, type Lines, type Frame } from "./api";
import { Load } from "./common";
import Code from "./code";
import FlowPlayer from "./visuals/flows";
function RecursionPlayer({
  lines,
  home = false,
  initialFrames,
}: {
  lines: Lines;
  home?: boolean;
  initialFrames?: Frame[];
}) {
  const [n, setN] = useState(4);
  const [speed, setSpeed] = useState(1);
  const load = useCallback(() => api.visualize(n), [n]);

  return (
    <Lab kind="stack">
      <div className="labhead">
        <div>
          <small>
            <i /> Live experiment
          </small>
          {home && <h2>Recursion</h2>}
        </div>
        <label>
          n = {n}{" "}
          <input
            aria-label="n"
            type="range"
            min="1"
            max="12"
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
          />
        </label>
      </div>
      {n === 4 && initialFrames?.length ? (
        <RecursionPlayback home={home} frames={initialFrames} speed={speed} setSpeed={setSpeed} lines={lines} />
      ) : <Load key={n} load={load}>
        {({ frames }) =>
          frames.length ? (
            <RecursionPlayback
              home={home}
              frames={frames}
              speed={speed}
              setSpeed={setSpeed}
              lines={lines.map(([s, why]) => [
                s.replace("fact(4)", "fact(" + n + ")"),
                why,
              ])}
            />
          ) : (
            <p>No frames available.</p>
          )
        }
      </Load>}
      <details className={guideStyle}>
        <summary>How do I read this?</summary>
        <p>
          A function is a set of steps. Each time it runs, that counts as one
          call. Here, fact starts with the number n and calls itself with one
          less. This is recursion.
        </p>
        <p>
          The stack shows unfinished calls. Depth is how many are still there.
          The newest call sits on top. At 1, the calls stop. Each call sends its
          answer back to the one below.
        </p>
      </details>
    </Lab>
  );
}
function RecursionPlayback({
  home,
  frames,
  lines,
  speed,
  setSpeed,
}: {
  home: boolean;
  frames: Frame[];
  lines: Lines;
  speed: number;
  setSpeed: (speed: number) => void;
}) {

  const peak = frames.length / 2;

  return <Playback home={home} count={frames.length} initial={home ? peak - 1 : 0}
    lines={lines} speed={speed} setSpeed={setSpeed} renderStep={index => {
      const { action, state } = frames[index];
      const [n, value] = action.match(/\d+/g)?.map(Number) ?? [];
      const call = action.startsWith("call");
      const active = recursionLine(lines, call, n);
      const text = call
        ? "Start fact(" + n + ") and put it on top."
        : n <= 1
          ? "The base case stops the calls and sends back 1."
          : "Multiply " + n + " by " + value / n + " and send back " + value + ".";

      const calls = Math.min(index + 1, peak);
      return { line: active, text, label: "fact(" + peak + ")", scene: <>
          <div className="meter">
            <span>Call stack</span>
            <span>
              Depth <b>{state.length}</b>　Calls <b>{calls}</b>
            </span>
          </div>
          <div
            className="relative m-[6px_0_16px] flex flex-1 flex-col-reverse items-center justify-center gap-[5px] compact:m-[2px_0_10px] compact:min-h-[unset]! compact:py-[6px] [&_strong]:absolute [&_strong]:top-[40%] [&_strong]:text-accent [&_strong]:[font:18px_var(--mono)]"
            style={{ minHeight: Math.max(166, peak * 29 + 12) }}
          >
            {Array.from({ length: peak }, (_, i) => (
              <div
                key={i}
                className="flex w-[min(68%,290px)] items-center justify-between bg-accent px-[12px] text-(--path-text) shadow-[inset_0_-3px_#0003] [font:bold_14px_var(--mono)] data-[visible=false]:opacity-0 data-[visible=false]:[transform:translateY(-12px)] motion-safe:[transition:transform_.24s_ease-out,opacity_.2s] compact:max-h-[28px] [&_span]:min-w-[40px] [&_span]:text-[10px] [&_span:last-child]:text-right"
                data-depth={i % 4}
                data-visible={i < state.length}
                aria-hidden={i >= state.length}
                style={{ height: peak > 5 ? 24 : 34 }}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                {state[i] ?? frames[peak - 1].state[i]}
                <span>{i === state.length - 1 ? "← top" : "wait"}</span>
              </div>
            ))}
            {!state.length && <strong>Result = {value}</strong>}
          </div>
      </> };
    }} />;
}

type Step = { line: number; text: string; label: string; scene: React.ReactNode };

function Playback({ home = false, initial = 0, count, lines, speed, setSpeed, renderStep }: {
  home?: boolean;
  initial?: number;
  count: number;
  lines: Lines;
  speed: number;
  setSpeed: (speed: number) => void;
  renderStep: (index: number) => Step;
}) {
  const lang = useLang();
  const [preview, setPreview] = useState(home);
  const [index, setIndex] = useState(initial),
    [playing, play] = useState(false);
  const last = count - 1;
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      setIndex(index + 1);
      if (index + 1 === last) play(false);
    }, 1100 / speed);
    return () => clearTimeout(timer);
  }, [index, playing, last, speed]);
  function go(i: number) {
    play(false);
    setPreview(false);
    setIndex(i);
  }
  const step = renderStep(index);
  const source = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const panel = source.current?.querySelector(".code");
    const row = panel?.querySelector(".selected");
    if (!panel || !row) return;
    const bounds = panel.getBoundingClientRect();
    const active = row.getBoundingClientRect();
    // Keep the highlight clear of the scroll fades without moving the page.
    if (active.top < bounds.top + 16) panel.scrollTop += active.top - bounds.top - 16;
    else if (active.bottom > bounds.bottom - 16) panel.scrollTop += active.bottom - bounds.bottom + 16;
  }, [step.line]);
  return (
    <>
      <div className="bench">
        <div className="source" ref={source}>
          <div className="meter">
            <span>{names[lang]} / Code</span>
            <span>{step.label}</span>
          </div>
          <Code lines={lines} active={step.line} />
        </div>
        <div className="scene flex flex-col">
          {step.scene}
        </div>
      </div>
      <div className="readout" aria-live="polite">
        <b>
          {index + 1} / {count}
        </b>{" "}
        {step.text}
      </div>
      <div className="deck">
        <button
          className="primary"
          onClick={() => {
            if (!playing && (index === last || preview)) setIndex(0);
            setPreview(false);
            play(!playing);
          }}
        >
          {playing ? "Pause" : home ? "▶ Run" : "▶ Play"}
        </button>
        <button disabled={!index} onClick={() => go(index - 1)}>
          ← Back
        </button>
        <button disabled={index === last} onClick={() => go(index + 1)}>
          Next →
        </button>
        <button onClick={() => go(0)}>{home ? "Reset" : "Restart"}</button>
        <select
          aria-label="Speed"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
        >
          {[0.5, 1, 1.5, 2].map((x) => (
            <option key={x} value={x}>
              {x}×
            </option>
          ))}
        </select>
      </div>
    </>
  );
}

export default function Player({ lines, topic = "recursion", initialFrames, home = false }: {
  lines: Lines;
  topic?: string;
  initialFrames?: Frame[];
  home?: boolean;
}) {
  const language = useLang();
  const experiment = visualizerFor(topic, language);
  if (!experiment) return null;
  if (experiment === "flow") return <FlowPlayer key={topic + language} language={language} topic={topic} lines={lines} Playback={Playback}/>;
  if (experiment === "recursion") return <RecursionPlayer lines={lines} home={home} initialFrames={initialFrames}/>;
  return <ValuePlayer key={topic} lines={lines} experiment={experiment}/>;
}

function ValuePlayer({ lines, experiment }: {
  lines: Lines;
  experiment: Experiment;
}) {
  const lang = useLang();
  const [inputs, setInputs] = useState(() => experiment.inputs.map(input => input.initial));
  const [speed, setSpeed] = useState(1);
  const [first, second] = inputs;
  const trace = buildTrace(experiment, lines, lang, first, second);

  return (
    <Lab kind="values">
      <div className="labhead">
        <small><i /> Live experiment</small>
        <div className="grid max-w-[490px] flex-1 grid-cols-2 gap-[16px] compact:max-w-none compact:basis-full [&_label]:flex-wrap [&_label]:gap-x-[12px]! [&_label]:gap-y-[4px]! [&_label]:whitespace-nowrap compact:[&_label]:flex-col compact:[&_label]:items-stretch! compact:[&_label]:gap-0! [&_input]:min-w-[70px]! [&_input]:max-w-[145px] [&_input]:w-full! [&_input]:flex-1 compact:[&_input]:h-[26px] compact:[&_input]:max-w-none compact:[&_input]:flex-none">
          {experiment.inputs.map(({label, max}, i) => (
            <label key={label}>
              <span>{label} = <b>{inputs[i]}</b></span>
              <input type="range" min={0} max={max} step={1} aria-label={label}
                value={inputs[i]} onChange={event => {
                  const next = event.currentTarget.valueAsNumber;
                  setInputs(inputs.map((value, j) => i === j ? next : value));
                }}/>
            </label>
          ))}
        </div>
      </div>
      <Playback key={[lang, first, second].join(":")} lines={trace.lines}
        count={trace.frames.length} speed={speed} setSpeed={setSpeed}
        renderStep={index => {
          const frame = trace.frames[index];
          return {
            line: frame.line,
            label: "Line " + (frame.line + 1),
            text: frame.text,
            scene: <ValueBoxes frame={frame} previous={trace.frames[index - 1]}/>,
          };
        }}/>
      <details className={guideStyle}>
        <summary>How do I read this?</summary>
        <p>{experiment.guide(lang, second)}</p>
        <p>A dash means there is no value here yet or the name is no longer in use. Move a slider to start again.</p>
      </details>
    </Lab>
  );
}

function ValueBoxes({ frame, previous }: { frame: ValueFrame; previous?: ValueFrame }) {
  return (
    <>
      <div className="meter"><span>Values</span><span>{frame.calculation}</span></div>
      <div className="grid flex-1 grid-cols-2 content-center gap-[12px] p-[20px] [font:14px/1.5_var(--mono),monospace] compact:gap-[7px] compact:px-[12px] compact:py-[10px] compact:text-[12px]">
        {Object.entries(frame.values).map(([name, value]) => {
          const old = previous?.values[name];
          const changed = value !== null && value !== old;
          return (
            <div className={[valuePanel, "data-[changed=true]:text-(--path-text) data-[changed=true]:bg-accent data-[changed=true]:border-accent [&>strong]:[display:block] [&>strong]:text-[22px] [&>strong]:whitespace-nowrap compact:[&>strong]:text-[18px] [&_strong_span]:text-[16px] [&_strong_span]:font-normal compact:[&_strong_span]:text-[14px] motion-safe:data-[changed=true]:[&_strong]:animate-[writeValue_.18s_ease-out]"].join(" ")} key={name} data-changed={changed}>
              <span>{name}</span>
              <strong key={value}>
                {changed && old != null && <span>{old} → </span>}
                {value ?? "—"}
              </strong>
            </div>
          );
        })}
        <div className={[valuePanel, "col-span-full flex justify-between text-muted data-[ready=true]:text-success data-[ready=true]:border-current"].join(" ")} data-ready={frame.output !== null}>
          Output <strong>{frame.output ?? "—"}</strong>
        </div>
      </div>
    </>
  );
}

const valuePanel = "[border:1px_solid_var(--edge)] bg-panel px-[16px] py-[12px] compact:px-[10px] compact:py-[6px]";
const guideStyle = "guide [border-top:1px_solid_var(--edge)] px-[22px] py-[10px] text-[14px] text-muted [&_summary]:w-fit [&_summary]:text-[color:var(--yellow)]!";
