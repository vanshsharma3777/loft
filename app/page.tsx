"use client";
import axios from "axios";
import { type CSSProperties, useEffect, useState } from "react";

const LANGS = ["python", "go", "rust", "java"] as const;
type Lang = (typeof LANGS)[number];
type Lesson = { code: Record<Lang, [string, string][]>; bridge: string; realWorld: string; predict: { question: string } };
type Frame = { action: string; state: string[] };
type Result = { ok: boolean; stdout: string; stderr: string; line: number | null; hint: string | null; error?: string };

const COLOR: Record<Lang, string> = { python: "#ffd400", go: "#00e5ff", rust: "#ff6a1f", java: "#ff3d98" };
const NOTE: Record<Lang, string> = {
  python: "No types needed. Python stops at about 1000 nested calls.",
  go: "You write the types. The stack grows when needed.",
  rust: "You write the types. Going too deep crashes the program.",
  java: "Going too deep throws StackOverflowError.",
};

async function api<T>(url: string, data?: unknown): Promise<T> {
  try {
    const response = data === undefined
      ? await axios.get<T>(url)
      : await axios.post<T>(url, data);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError<{ error?: string }>(error) && error.response) {
      throw new Error(error.response.data?.error ?? "Request failed");
    }
    throw error;
  }
}
function userId() {
  let id = localStorage.getItem("uid");
  if (!id) localStorage.setItem("uid", (id = crypto.randomUUID()));
  return id;
}

export default function Page() {
  const [lang, setLang] = useState<Lang>("python");
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [code, setCode] = useState("");
  const [n, setN] = useState(4);
  const [frames, setFrames] = useState<Frame[]>([]);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [guess, setGuess] = useState("");
  const [verdict, setVerdict] = useState("");
  const [out, setOut] = useState("");
  const [busy, setBusy] = useState(false);

  const source = (l: Lang, data: Lesson) => data.code[l].map((x) => x[0]).join("\n");

  useEffect(() => {
    (async () => {
      console.log("frontend hitting ")
      const data = await api<Lesson>("/api/lessons/recursion");
      setLesson(data);
      const id = new URLSearchParams(location.search).get("s");
      if (!id) return setCode(source("python", data));
      const s = await api<{ language: Lang; code: string }>(`/api/share/${encodeURIComponent(id)}`);
      setLang(s.language); setCode(s.code);
    })().catch((e) => setOut(e.message));
  }, []);

  useEffect(() => {
    if (!playing) return;
    if (step >= frames.length - 1) return setPlaying(false);
    const t = setTimeout(() => setStep(step + 1), 800);
    return () => clearTimeout(t);
  }, [playing, step, frames]);

  if (!lesson) return <main>{out || "Loading lesson..."}</main>;
  const lines = lesson.code[lang];
  const base = lines.findIndex((l) => l[1].includes("Base case"));
  const frame = frames[step];
  let hot = -1;
  if (frame) {
    const call = frame.action.startsWith("call");
    const num = Number(frame.action.match(/\d+/)?.[0]);
    hot = call ? base - 1 : num <= 1 ? base : base + 1;
  }

  const pick = (l: Lang) => { setLang(l); setCode(source(l, lesson)); setOut(""); };
  const task = async (fn: () => Promise<void>) => {
    setBusy(true);
    try { await fn(); } catch (e) { setOut((e as Error).message); }
    setBusy(false);
  };
  const watch = () => task(async () => {
    const r = await api<{ frames: Frame[] }>("/api/visualize", { kind: "recursion", n });
    setFrames(r.frames); setStep(0); setPlaying(true);
  });
  const predict = () => task(async () => {
    const r = await api<{ correct: boolean }>("/api/predict", { userId: userId(), topic: "recursion", answer: guess });
    setVerdict(r.correct ? "Correct. Now watch why." : "Not yet. Watch the stack, then try again.");
  });
  const run = () => task(async () => {
    setOut("Running...");
    const r = await api<Result>("/api/run", { language: lang, code });
    setOut(r.ok ? r.stdout : `${r.hint}${r.line ? ` (line ${r.line})` : ""}\n\n${r.stderr}`);
  });
  const share = () => task(async () => {
    const r = await api<{ id: string }>("/api/share", { language: lang, code });
    setOut(`Share this link:\n${location.origin}/?s=${r.id}`);
  });

  return (
    <main style={{ "--color-accent": COLOR[lang] } as CSSProperties}>
      <h1 className="text-accent">A function that calls itself.</h1>
      <p>Problem: a folder has folders inside it. How do you open all of them? Open one, and do the same thing again. That is <b>recursion</b>.</p>
      <p className="text-dim">It must know when to stop. That stop rule is the <b>base case</b>.</p>
      <div className="my-4 flex flex-wrap items-center gap-2">
        {LANGS.map((l) => <button key={l} className="aria-pressed:bg-accent aria-pressed:border-accent aria-pressed:text-black" aria-pressed={l === lang} onClick={() => pick(l)}>{l}</button>)}
      </div>
      <p>{NOTE[lang]}</p>

      <h2>Guess first: {lesson.predict.question}</h2>
      <div className="my-4 flex flex-wrap items-center gap-2">
        <input type="text" aria-label="Your guess" value={guess} onChange={(e) => setGuess(e.target.value)} />
        <button className="border-accent bg-accent text-black" disabled={!guess || busy} onClick={predict}>Check guess</button>
        <span>{verdict}</span>
      </div>

      <h2>Watch the call stack</h2>
      <div className="my-4 flex flex-wrap items-center gap-2">
        <label>n = {n} <input className="accent-accent" type="range" min={1} max={12} value={n} onChange={(e) => { setN(+e.target.value); setFrames([]); setPlaying(false); }} /></label>
        <button className="border-accent bg-accent text-black" disabled={busy} onClick={watch}>Play</button>
        <button disabled={step === 0} onClick={() => { setPlaying(false); setStep(step - 1); }}>Back</button>
        <button disabled={step >= frames.length - 1} onClick={() => { setPlaying(false); setStep(step + 1); }}>Next</button>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] gap-6 [&>*]:min-w-0">
        <div className="overflow-x-auto border-t-[6px] border-accent bg-panel py-2">
          {lines.map(([c, why], i) => <div key={i} className={`px-3.5 py-1.5 [&>pre]:[font:inherit] ${i === hot ? "bg-accent text-black" : "[&>small]:text-dim"}`}><pre>{c}</pre><small>{why}</small></div>)}
        </div>
        <div>
          <p aria-live="polite">{frame?.action ?? "Press Play to fill the stack."}</p>
          <div className="flex min-h-[340px] flex-col-reverse gap-1">{frame?.state.map((s) => <div className="bg-accent px-4 py-2 font-extrabold text-black shadow-[6px_6px_0_#fff] motion-safe:animate-[drop_0.25s_ease-out]" key={s}>{s}</div>)}</div>
        </div>
      </div>

      <h2>Your turn</h2>
      <textarea aria-label="Code editor" spellCheck={false} value={code} onChange={(e) => setCode(e.target.value)} />
      <div className="my-4 flex flex-wrap items-center gap-2">
        <button className="border-accent bg-accent text-black" disabled={busy} onClick={run}>Run code</button>
        <button onClick={() => { setCode(lines.filter((_, i) => i !== base).map((l) => l[0]).join("\n")); setOut("The base case is gone. Run it, read the error, then fix it."); }}>Break it</button>
        <button onClick={() => pick(lang)}>Reset</button>
        <button disabled={busy} onClick={share}>Share</button>
      </div>
      {out && <pre className="mt-3 bg-panel p-3.5 whitespace-pre-wrap" aria-live="polite">{out}</pre>}
      <h2>Coming from Python?</h2>
      <p>{lesson.bridge}</p>
    </main>
  );
}
