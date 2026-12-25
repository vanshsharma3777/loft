"use client";
import { useState, useEffect } from "react";
import { TOPICS, type Lang } from "../lib/content";

import { names, examples, languages } from "../lib/content";
import {useRouter} from "next/navigation";
import Link from "next/link";
const files = { python: "py", go: "go", rust: "rs", java: "java" };
const traces: Record<string, string[]> = {
  oop:["Create account","balance = 0","Deposit 50 → 50","Ignore −10 → 50"],
  variables: ["price = 40", "qty = 2", "40 × 2 → 80"],
  loops: ["total = 0", "0 + 1 → 1", "1 + 2 → 3", "3 + 3 → 6"],
  concurrency: [
    "Create worker",
    "Start worker",
    "Main waits",
    "Worker prints done",
    "Main resumes",
  ],
  borrowing: ["s = hi", "s = hi!", "view → s", "Print hi!"],
};
const labels = [
  ["price", "qty", "×", "total"],
  ["i = 1", "i = 2", "i = 3", "sum"],
  ["fact(1)", "fact(2)", "fact(3)", "fact(4)"],
  ["worker", "start", "wait", "main"],
  ["view", "&s", "s", "owner"],
  ["read","guard","deposit","new"],
];
function Stack({ topic, active }: { topic: number; active: number }) {
  return (
    <svg viewBox="0 0 420 240" aria-label="Lesson diagram">
      <defs>
        <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r=".8" fill="#100d1a" opacity=".45" />
        </pattern>
      </defs>
      <path
        d="M165 4V235 M58 50V184 M272 50V184"
        stroke="#797488"
        strokeDasharray="4 5"
      />
      {[3, 2, 1, 0].map((i) => {
        const hot = active === i;
        return (
          <g
            key={i}
            style={{
              transform: "translateY(" + (52 + i * 39 - (hot ? 6 : 0)) + "px)",
              transition: "transform .3s",
            }}
          >
            <path
              d="M58 0v16l107 50 107-50V0"
              fill={hot ? "#78af19" : "#5024ba"}
              stroke="#090810"
              strokeWidth="2"
            />
            <path d="M165 50v16l107-50V0" fill={hot ? "#a5e32c" : "#7742ef"} />
            <path
              d="M58 0l107-50 107 50-107 50Z"
              fill={hot ? "#c2ff46" : "#9c76ff"}
              stroke={hot ? "#e0ff95" : "#c5aeff"}
              strokeWidth="1.5"
            />
            <path d="M58 0l107-50 107 50-107 50Z" fill="url(#dots)" />
            <path d="M68 12l19 9" stroke="#fff" strokeWidth="3" />
            <path d="M249 0H316" stroke="#ddd" strokeDasharray="3 4" />
            <circle cx="249" r="3" fill="white" />
            <text
              x="326"
              y="5"
              fontSize="14"
              fill={hot ? "#bcff43" : "#c1bace"}
            >
              {labels[topic][i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
async function api(path: string, data?: object) {
  const r = await fetch(
    "/api/" + path,
    data
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      : {},
  );
  const value = await r.json();
  if (!r.ok) throw Error(value.error || "Request failed");
  return value;
}
function uid() {
  return (localStorage.learnId ||= crypto.randomUUID());
}
function highlight(line: string) {
  return line
    .split(
      /(\b(?:def|if|return|func|fn|let|for|in|int|class|public|static|import|package|mut|var|go)\b|\b\d+\b|".*?"|\b\w+(?=\())/g,
    )
    .map((s, i) => (
      <span
        key={i}
        style={{
          color:
            i % 2 === 0
              ? ""
              : /^\d/.test(s)
                ? "#ffab68"
                : s.startsWith('"')
                  ? "#bcf863"
                  : line.includes(s + "(")
                    ? "#78deff"
                    : "#c295ff",
        }}
      >
        {s}
      </span>
    ));
}
type Progress = {
  done: string[];
  dueForReview: string[];
  review: Record<string, { due: number }>;
};
export default function Lesson({lang,index}:{lang:Lang,index:number}) {
 const router=useRouter();
 const [variant,V]=useState(0),[other,O]=useState<Lang|undefined>(),[result,D]=useState("");
 const [mode, M] = useState(0),
    [answer, A] = useState(""),
    [edit, E] = useState(""),
    [msg, N] = useState(""),
    [link, U] = useState(""),
    [busy, B] = useState(false);
  const [frames, F] = useState<string[]>([]),
    [step, S] = useState(0),
    [play, P] = useState(false),
    [review, R] = useState(false),
    [progress, G] = useState<Progress>({
      done: [],
      dueForReview: [],
      review: {},
    });
  const t = TOPICS[index],
    blocks=examples(t,lang), lines=blocks[variant].lines, peers=languages.filter(l=>l!==lang&&t.code[l]),
    code = lines.map((x) => x[0]).join("\n");
  function reset() {
    A("");
    N("");
    U("");
    F([]);
    P(false);
    S(0);
  }
  function choose(m:number){
 reset();M(m);E(m===1?t.fix[lang]||"":code)
 }
 async function runBlock(){
 B(true);D("Running…");
 try{const r=await api("run",{language:lang,code});D(r.ok?r.stdout||"Finished":[r.line&&"Line "+r.line,r.hint,r.stderr].filter(Boolean).join("\n"))}
 catch(e){D(String(e))}finally{B(false)}
 }
  async function refresh() {
    G(await api("progress?userId=" + uid()));
  }
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("share");
    api("progress?userId=" + uid())
      .then(G)
      .catch(() => N("Could not load progress"));
    if (id && /^[a-f0-9]{12}$/.test(id))
      api("share/" + id)
        .then((v) => {
          const i = TOPICS.findIndex((x) => x.id === v.visual?.topic);
          if (
            i < 0 ||
            !Object.hasOwn(names, v.language) ||
            (v.visual.mode === 0 && !Object.hasOwn(TOPICS[i].code, v.language))
          )
            throw Error();
          if(i!==index||v.language!==lang) throw Error();
 V(Math.max(0,examples(TOPICS[i],lang).findIndex(b=>b.lines.map(x=>x[0]).join("\n")===v.code)));
          E(v.code);
          M(v.visual.mode === 0 ? 0 : 2);
          if (v.visual.mode === 0 && Array.isArray(v.visual.frames)) {
            F(v.visual.frames.filter((s: unknown) => typeof s === "string"));
            S(0);
          }
        })
        .catch(() => N("Shared lesson unavailable"));
  }, [lang,index]);
  useEffect(() => {
    if (!play) return;
    const timer = setTimeout(() => {
      if (step + 1 < frames.length) S(step + 1);
      else P(false);
    }, 950);
    return () => clearTimeout(timer);
  }, [play, step, frames]);
  async function action(share = false) {
    B(true);
    N("");
    try {
      const source = { language: lang, code: mode ? edit : code };
      if (share) {
        const { id } = await api("share", {
          ...source,
          visual: { topic: t.id, mode, frames },
        });
        const url = location.origin + location.pathname + "?share=" + id;
        U(url);
        try {
          await navigator.clipboard.writeText(url);
          N("Link copied");
        } catch {
          N("Copy your link below");
        }
      } else if (!mode) {
        const result = await api("predict", {
          userId: uid(),
          topic: t.id,
          answer,
        });
        const trace =
          index === 2
            ? (await api("visualize", { kind: "recursion", n: 4 })).frames.map(
                (f: { action: string }) => f.action,
              )
            : traces[t.id];
        F(trace);
        S(0);
        P(true);
        N(result.correct ? "Correct!" : "Watch how the result changes.");
        await refresh();
      } else {
        const r = await api(mode === 2 ? "run" : "submit", {
          ...source,
          userId: uid(),
          topic: t.id,
        });
        N(
          [
            r.passed
              ? "Passed ✓"
              : r.ok
                ? mode === 2
                  ? "Finished"
                  : "Try again"
                : (r.line ? "Line " + r.line + " · " : "") + r.hint,
            r.stdout,
            r.stderr,
          ]
            .filter(Boolean)
            .join("\n"),
        );
        await refresh();
      }
    } catch (e) {
      N(String(e));
    } finally {
      B(false);
    }
  }
  return (
    <>
      <header>
        <nav>
          <Link href="/"><strong><b>❯_</b> LearnStack</strong></Link>
          <Link href={"/"+lang}>← {names[lang]}</Link>
          <button className={!review ? "on" : ""} onClick={() => R(false)}>
            Lessons
          </button>
          <button className={review ? "on" : ""} onClick={() => R(true)}>
            Review <small>{progress.dueForReview.length}</small>
          </button>
          <span className="grow" />
          <span className="count">{progress.done.length} / {TOPICS.length} solved</span>
          <i>LS</i>
        </nav>
      </header>
      <main>
        <fieldset disabled={busy}>
          {review ? (
            <section>
              <h1>
                Review<span>.</span>
              </h1>
              <p>
                Missed predictions return tomorrow. Correct streaks extend to 30
                days.
              </p>
              {TOPICS.map((x) => (
                <button className="row" key={x.id} onClick={() => {R(false);router.push("/"+(x.code[lang]?lang:Object.keys(x.code)[0])+"/"+x.id)}}>
                  {x.title}{" "}
                  <span>
                    {progress.dueForReview.includes(x.id)
                      ? "Due now"
                      : progress.review[x.id]
                        ? new Date(
                            progress.review[x.id].due,
                          ).toLocaleDateString()
                        : "Start"}{" "}
                    →
                  </span>
                </button>
              ))}
            </section>
          ) : (
            <>

 <div className="lesson"><label>{names[lang]} / LESSON</label><h1>{t.title}<span>.</span></h1>
 <p>{t.realWorld} · {["Two items cost 40 each. Store the price and quantity separately so the bill updates when either changes.","Your shop sells 1, 2 and 3 items on successive days. Add each day's count to a running total.","Choose one of four books first. Arrange the remaining three the same way until just one remains.","Start a worker to report completion while the main program waits for it.","Append punctuation to a message before lending a read-only view to the printer.","An account should accept deposits without letting callers overwrite its balance."][index]}</p></div>
 {blocks.length>1&&<div className="topics">{blocks.map((b,i)=><button key={b.title} className={i===variant?"chosen":""} onClick={()=>{reset();M(0);D("");V(i)}}>{b.title}</button>)}</div>}
 <section className="grid"><div className="editor"><div className="file">main.{files[lang]}<div className="grow"/><button className="on" onClick={runBlock}>▶ Run block</button></div>
 <pre>{lines.map(([line],i)=><div key={i}><em>{i+1}</em>{highlight(line)}</div>)}</pre>
 {result&&<pre aria-live="polite">{result}</pre>}</div>
 <div className="walk"><label>LINE BY LINE</label>{lines.map(([,why],i)=><p key={i}><em>{i+1}</em>{why}</p>)}</div></section>
 {peers.length>0&&<div className="lesson">Compare with {peers.map(l=><button key={l} className={other===l?"on":""} onClick={()=>O(other===l?undefined:l)}>{names[l]}</button>)}
 {other&&<><p>{t.bridge}</p><div className="compare">{[lang,other].map(l=><section key={l}><Link href={"/"+l+"/"+t.id}>{names[l]} ↗</Link><pre>{(l===lang?lines:t.code[l]!).map(([line])=>line).join("\n")}</pre></section>)}</div></>}</div>}
              <div className="bar">
                {["Dry run", "Break & fix", "Playground"].map((s, i) => (
                  <button
                    key={s}
                    className={mode === i ? "on" : ""}
                    onClick={() => choose(i)}
                  >
                    {s}
                  </button>
                ))}
                <span className="grow" />
                <button onClick={() => action(true)}>↗ Share</button>
              </div>
              <section className="grid">
                <div className="editor">
                  <div className="file">
                    <span>⌘</span> main.{files[lang]}
                    <div className="grow" />
                    {names[lang]}
                  </div>
                  {mode ? (
                    <textarea
                      aria-label="Code"
                      value={edit}
                      onChange={(e) => {
                        E(e.target.value);
                        N("");
                        U("");
                      }}
                    />
                  ) : (
                    <article><Stack topic={index} active={!frames.length?0:index===2?Math.abs(3.5-step)-0.5:3-Math.min(step,3)}/></article>
 )}
                </div>
                <aside>
                  <label>{mode ? "⌘  OUTPUT" : "⚡  PREDICT BEFORE RUN"}</label>
                  <h2>
                    {mode === 2
                      ? "Console"
                      : mode
                        ? "Target output: " + t.expected
                        : t.predict.question}
                  </h2>
                  {frames.length ? (
                    <>
                      <h3>
                        {step + 1}/{frames.length} · {frames[step]}
                      </h3>
                      <input
                        aria-label="Step"
                        type="range"
                        min="0"
                        max={frames.length - 1}
                        value={step}
                        onChange={(e) => {
                          P(false);
                          S(+e.target.value);
                        }}
                      />
                      <button
                        className="run"
                        onClick={() => {
                          if (step === frames.length - 1) S(0);
                          P(!play);
                        }}
                      >
                        {play
                          ? "Pause"
                          : step === frames.length - 1
                            ? "Replay"
                            : "Resume"}
                      </button>
                      <button onClick={reset}>Try again</button>
                    </>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        action();
                      }}
                    >
                      {!mode && (
                        <input
                          required
                          pattern=".*\S.*"
                          maxLength={200}
                          aria-label="Prediction"
                          placeholder="Type your prediction..."
                          value={answer}
                          onChange={(e) => A(e.target.value)}
                        />
                      )}
                      <button className="run">
                        {busy
                          ? "Working…"
                          : mode
                            ? "▶  Run code"
                            : "▶  Predict & visualize"}
                      </button>
                      {!!mode && (
                        <p>Code runs on Wandbox. Leave out secrets.</p>
                      )}
                    </form>
                  )}
                  <output aria-live="polite">{msg}</output>
                  {link && (
                    <input
                      aria-label="Share link"
                      readOnly
                      value={link}
                      onFocus={(e) => e.target.select()}
                    />
                  )}
                </aside>
              </section>
            </>
          )}
        </fieldset>
      </main>
    </>
  );
}
