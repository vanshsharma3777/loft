"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { matchingLine, steps, type ComparisonTopic } from "@/lib/content/common/comparisons";
import { notes, outputNote, outputs, transferTip } from "@/lib/comparisons/guide";
import { api, names, type Lang, type Lines, type Result } from "../api";
import Code from "../code";
import Loader from "./Loader";
import styles from "./Comparison.module.css";

type TopicChoice = { id: ComparisonTopic; title: string };
type Props = {
  topic: ComparisonTopic;
  available: Lang[];
  code: Partial<Record<Lang, Lines>>;
  lang: Lang;
  topics?: TopicChoice[];
};

const suggested: Record<Lang, Lang> = { python: "go", go: "rust", rust: "go", java: "python" };
const preference = "loft.comparison";
function savedPair() {
  try { return localStorage.getItem(preference); } catch { return null; }
}
function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener("comparison-change", update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener("comparison-change", update);
  };
}

function url(topic: string, known: Lang, target: Lang) {
  return "/compare/" + topic + "?lang=" + target + "&with=" + known;
}

export default function Comparison({ topic, available, lang, code, topics }: Props) {
  const query = useSearchParams();
  const saved = useSyncExternalStore(subscribe, savedPair, () => null);
  const [prior, learned] = saved?.split(":") ?? [];
  const [choice, setChoice] = useState<Lang>();
  const target = (topics && available.find(l => l === (query.get("lang") ?? learned))) ||
    available.find(l => l === lang) || available[0];
  const others = available.filter(l => l !== target);
  const known = others.find(l => l === (topics ? query.get("with") : choice)) ??
    others.find(l => l === prior) ?? others.find(l => l === learned) ?? others.find(l => l === suggested[target]) ?? others[0];

  useEffect(() => {
    if (!topics || !known) return;
    // Read storage after hydration before filling in missing URL parameters.
    if (saved !== savedPair()) return;
    if (query.get("lang") !== target || query.get("with") !== known)
      window.history.replaceState(null, "", url(topic, known, target));
    if (saved === known + ":" + target) return;
    try { localStorage.setItem(preference, known + ":" + target); window.dispatchEvent(new Event("comparison-change")); } catch { /* URL still works */ }
  }, [topics, topic, known, target, query, saved]);

  function select(left: Lang, right: Lang) {
    if (topics) window.history.replaceState(null, "", url(topic, left, right));
    else {
      setChoice(left);
      try { localStorage.setItem(preference, left + ":" + right); window.dispatchEvent(new Event("comparison-change")); } catch { /* Keep in memory */ }
    }
  }

  if (!known) return null;
  const pair = <div className={`${styles.pair} comparisonPicker`}>
    <label>I know
      <select value={known} onChange={e => select(e.target.value as Lang, target)}>
        {others.map(l => <option key={l} value={l}>{names[l]}</option>)}
      </select>
    </label>
    {topics && <button type="button" aria-label="Swap languages" title="Swap languages"
      onClick={() => select(target, known)}>⇄</button>}
    {topics ? <label>Teach me
      <select value={target} onChange={e => select(known, e.target.value as Lang)}>
        {available.filter(l => l !== known).map(l => <option key={l} value={l}>{names[l]}</option>)}
      </select>
    </label> : <span>Teach me <b>{names[target]}</b></span>}
  </div>;

  return <div className={styles.root}>
    {topics && <>
      <Link className={styles.back} href={"/learn/" + topic + "?lang=" + target + "#compare"}>← Back to lesson</Link>
      <div className={styles.heading}>
        <div><small>Compare languages</small><h1>{topics.find(t => t.id === topic)?.title}</h1></div>
        <TopicPicker topics={topics} known={known} target={target} />
      </div>
    </>}
    <Workspace picker={pair} key={topic + known + target} topic={topic} code={code} available={available}
      known={known} target={target} compact={!topics} />
  </div>;
}

function TopicPicker({ topics, known, target }: { topics: TopicChoice[]; known: Lang; target: Lang }) {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const choices = topics.filter(t => t.title.toLowerCase().includes(search.trim().toLowerCase()));
  return <div className={styles.search} onBlur={e => {
    if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
  }} onKeyDown={e => {
    if (e.key === "Escape") { input.current?.focus(); setOpen(false); }
    if (e.key === "ArrowDown" && e.target === input.current && open) {
      e.preventDefault();
      e.currentTarget.querySelector("a")?.focus();
    }
  }}>
    <input type="search" aria-label="Search topics" ref={input} placeholder="Search topics…"
      value={search} onFocus={() => setOpen(true)} onClick={() => setOpen(true)}
      onChange={e => { setSearch(e.target.value); setOpen(true); }}
      onKeyDown={e => {
        if (e.key === "Enter" && !open) setOpen(true);
        else if (e.key === "Enter" && choices.length) e.currentTarget.parentElement?.querySelector("a")?.click();
      }}/>
    {open && <div className={styles.results}>
      {choices.map(t => <Link key={t.id} href={url(t.id, known, target)}
        onClick={() => setOpen(false)}>{t.title} <span>↗</span></Link>)}
      {!choices.length && <span role="status">No matching topics.</span>}
    </div>}
  </div>;
}

type WorkspaceProps = Omit<Props, "lang" | "topics"> & { known: Lang; target: Lang; compact: boolean; picker: React.ReactNode };
type Outcome = { result?: Result; error?: string };

function Workspace({ picker, topic, known, target, code, available, compact }: WorkspaceProps) {
  const [all, showAll] = useState(false);
  const [index, setIndex] = useState(0);
  const [tab, setTab] = useState(known);
  const [busy, setBusy] = useState(false);
  const [runs, setRuns] = useState<Partial<Record<Lang, Outcome>>>({});
  const pair = [known, target];
  const shown = all ? [...pair, ...available.filter(l => !pair.includes(l))] : pair;
  const current = shown.includes(tab) ? tab : known;
  const list = steps[topic];
  const step = list[index];
  const same = step.notes[known] === step.notes[target];
  const explanation = same ? "Both versions write the smaller call the same way." :
    names[known] + " " + step.notes[known] + ", while " + names[target] + " " + step.notes[target] + ".";

  async function runBoth() {
    if (busy) return;
    setBusy(true);
    setRuns({});
    // Each request uses the normal runner budget. Stop on a service error or rate limit.
    for (const language of pair) {
      try {
        const result = await api.run({ language, code: code[language]!.map(([line]) => line).join("\n") });
        setRuns(prev => ({ ...prev, [language]: { result } }));
      } catch (error) {
        const message = error instanceof Error ? error.message : "Could not run this program.";
        setRuns(prev => ({ ...prev, [language]: { error: message } }));
        break;
      }
    }
    setBusy(false);
  }

  return <div className={styles.workspace}>
    <div className={styles.toolbar}>
      {picker}
      {compact ? <Link href={url(topic, known, target)}>Open full comparison ↗</Link> : <div className={styles.actions}>
      <div className={styles.switcher} role="group" aria-label="View">
        <button aria-pressed={!all} onClick={() => showAll(false)}>Two languages</button>
        <button aria-pressed={all} onClick={() => showAll(true)}>All languages</button>
      </div>
      <button className={styles.run} disabled={busy} onClick={runBoth}>
        {busy ? <Loader size="inline" label="Running…" /> : "▶ Run both"}
      </button>
    </div>}
    </div>
    {all && <div className={styles.help}>Run both checks {names[known]} and {names[target]}.</div>}
    <div className={styles.steps} role="group" aria-label="Matching steps">
      {list.map((entry, i) => <button key={entry.title} aria-pressed={index === i} onClick={() => setIndex(i)}>
        <span>0{i+1}</span> {entry.title}
      </button>)}
    </div>
    <div className={styles.note} aria-live="polite">
      <strong>{step.meaning}</strong> {!all && explanation}
    </div>
    <div className={styles.mobile} role="group" aria-label="Show language">
      {shown.map(lang => <button key={lang} aria-pressed={current === lang} onClick={() => setTab(lang)}>{names[lang]}</button>)}
    </div>
    <div className={styles.grid}>
      {shown.map(language => <Program key={language} lang={language} topic={topic} lines={code[language]!}
        active={matchingLine(step, language, code[language]!)} selected={current === language}
        role={language === known ? "I know" : language === target ? "Learning" : ""}
        outcome={runs[language]} compact={compact} note={all ? names[language] + " " + step.notes[language] + "." : ""} />)}
    </div>
    <div role="status" className={styles.help}>
      {pair.some(l => runs[l]?.error) ? pair.map(l => runs[l]?.error && names[l] + ": " + runs[l]?.error).filter(Boolean).join(" ") :
        outputNote(topic, shown)}
    </div>
    <div className={styles.nav}>
      <button disabled={!index} onClick={() => setIndex(index-1)}>← Previous</button>
      <span>{index + 1} / {list.length}</span>
      <button disabled={index === list.length-1} onClick={() => setIndex(index+1)}>Next →</button>
    </div>
    {!compact && <>
      <h2>Key differences</h2>
      <table className={styles.table}>
        <thead><tr><th>Compare</th>{pair.map(l => <th key={l}>{names[l]}</th>)}</tr></thead>
        <tbody>
          {(["type", "syntax", "errors"] as const).map((field, i) => <tr key={field}>
            <th scope="row">{["Types", "Syntax", "Errors"][i]}</th>{pair.map(l => <td key={l}>{notes[l][field]}</td>)}
          </tr>)}
          <tr><th scope="row">Common mistake</th><td>{notes[known][topic]}</td><td>{transferTip(topic, known, target)}</td></tr>
        </tbody>
      </table>
    </>}
  </div>;
}

function Program({ lang, topic, lines, active, selected, role, outcome, compact, note }: {
  lang: Lang; topic: ComparisonTopic; lines: Lines; active: number; selected: boolean;
  role: string; outcome?: Outcome; compact: boolean; note: string;
}) {
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    const box = panel.current?.querySelector<HTMLElement>(".code");
    const line = box?.querySelector<HTMLElement>(".selected");
    if (!box || !line) return;
    const align = () => {
      const bounds = box.getBoundingClientRect();
      const row = line.getBoundingClientRect();
      if (row.top < bounds.top + 8 || row.bottom > bounds.bottom - 8)
        box.scrollTop += row.top - bounds.top - box.clientHeight / 3;
    };
    const resize = new ResizeObserver(align);
    resize.observe(box);
    align();
    return () => resize.disconnect();
  }, [active, selected]);

  const result = outcome?.result;
  return <section className={styles.program} ref={panel} data-selected={selected} aria-label={names[lang]}>
    <div className={styles.bar}><strong>{names[lang]}</strong><span>{role}</span></div>
    <Code lines={lines} active={active} />
    {note && <div className={styles.context}>{note}</div>}
    <div className={styles.output}>
      <small>{result ? result.ok ? "Live output" : "Run failed" : "Example output"}</small>
      <pre>{result ? result.ok ? result.stdout.trimEnd() || "No output" : result.hint || result.stderr : outputs[topic][lang]}</pre>
      {!compact && result && !result.ok && result.stderr && <details><summary>Show error</summary><pre>{result.stderr}</pre></details>}
    </div>
  </section>;
}
