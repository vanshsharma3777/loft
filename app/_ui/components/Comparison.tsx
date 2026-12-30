"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { matchingLine, steps, type ComparisonTopic } from "@/lib/content/common/comparisons";
import { notes, outputNote, outputs, transferTip } from "@/lib/comparisons/guide";
import { api, names, type Lang, type Lines, type Result } from "../api";
import Code from "../code";
import Loader from "./Loader";

type TopicChoice = { id: ComparisonTopic; title: string };
type Props = {
  topic: ComparisonTopic;
  available: Lang[];
  code: Partial<Record<Lang, Lines>>;
  lang: Lang;
  topics?: TopicChoice[];
};

const suggested: Record<Lang, Lang> = { python: "go", go: "rust", rust: "go", java: "python", cpp: "java" };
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
  const pair = <div className={styles.pair}>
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
      <button className="cmp-run" disabled={busy} onClick={runBoth}>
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
            <th scope="row">{["Types", "Syntax", "Errors"][i]}</th>{pair.map(l => <td key={l}>{notes[l as Exclude<Lang, "cpp">][field]}</td>)}
          </tr>)}
          <tr><th scope="row">Common mistake</th><td>{notes[known as Exclude<Lang, "cpp">][topic]}</td><td>{transferTip(topic, known, target)}</td></tr>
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

const styles = {
  root: "cmp-root [--rim:1px_solid_var(--compare-edge)]! [--surface:var(--compare-fill)]! [max-width:1120px]! [margin-inline:auto]! min-w-0! [container-type:inline-size]! [&_:is(input,button)]:[min-height:40px]! [&_:is(input,button)]:[border-radius:10px]! [&_:is(input,button)]:[background-color:#ffffff08]! [&_:is(input,button)]:[border:var(--rim)]! [&_:is(input,button)]:[font:500_13px/1.4_var(--mono)]! [&_select]:[font:500_13px/1.4_var(--mono)]! [&_button:hover:not(:disabled)]:[border-color:#00d5f58c]! [&_:focus-visible]:[outline:2px_solid_var(--primary)]! [&_:focus-visible]:[outline-offset:3px]! [&_button[aria-pressed=true]]:[color:var(--primary)]! [&_button[aria-pressed=true]]:[background:var(--compare-active)]! [&_button[aria-pressed=true]]:[border-color:#00d5f570]! [@container(max-width:_700px)]:[&_.cmp-pair_select]:w-full! [@container(max-width:_700px)]:[&_.cmp-pair_select]:[padding:8px]! [@container(max-width:_700px)]:[&_.cmp-pair_select]:[gap:4px]! [@container(max-width:_700px)]:[&_.cmp-pair_select]:min-w-0!",
  back: "cmp-back [color:var(--muted)]! [font-size:14px]!",
  heading: "cmp-heading flex! items-center! justify-between! [gap:12px]! flex-wrap! [margin:18px_0_22px]! [&_small]:[color:var(--primary)]! [&_small]:[font:12px_var(--mono)]! [&_small]:[letter-spacing:.1em]! [&_small]:[text-transform:uppercase]! [&_h1]:[width:fit-content]! [&_h1]:[margin:6px_0_0]! [&_h1]:[line-height:1.08]! [&_h1]:[font-size:clamp(42px,6vw,68px)]! [&_h1]:[background-image:linear-gradient(100deg,var(--primary),var(--green))]! [&_h1]:[background-clip:text]! [&_h1]:[color:transparent]! [&_h1]:[-webkit-text-fill-color:transparent]! [@container(max-width:_700px)]:[margin:18px_0]! [@container(max-width:_700px)]:[gap:16px]!",
  toolbar: "cmp-toolbar flex! items-center! justify-between! [gap:12px]! flex-wrap! [border:var(--rim)]! [background:var(--surface)]! [border-radius:18px]! [box-shadow:inset_0_1px_#ffffff08]! [padding:16px_20px]! [&_a]:[font:13px_var(--mono)]! [@container(max-width:_700px)]:[padding:12px]!",
  actions: "cmp-actions flex! items-center! flex-wrap! [flex:1_1_400px]! justify-end! [gap:18px]! [&_.cmp-run]:[background:var(--primary)]! [&_.cmp-run]:[color:var(--compare-run)]! [&_.cmp-run]:font-bold! [&_.cmp-run]:[padding:10px_20px]! [@container(max-width:_700px)]:[gap:10px]! [@container(max-width:_700px)]:[&_.cmp-run]:w-full!",
  bar: "cmp-bar flex! items-center! justify-between! [gap:12px]! flex-wrap! [padding:12px_18px]! [border-bottom:var(--rim)]! [&_strong]:[font-size:17px]! [&_span]:[color:var(--muted)]! [&_span]:[font:12px_var(--mono)]!",
  nav: "cmp-nav flex! items-center! justify-between! [gap:12px]! flex-wrap! [&_span]:[color:var(--muted)]! [&_span]:[font:12px_var(--mono)]! [margin-top:18px]! [@container(max-width:_700px)]:[&_button]:[font-size:12px]! [@container(max-width:_700px)]:[&_button]:[padding-inline:8px]!",
  pair: "cmp-pair comparisonPicker flex! items-center! flex-wrap! justify-start! [gap:20px]! [color:var(--compare-label)]! [&_b]:[color:var(--primary)]! [&_b]:[margin-left:6px]! [&_label]:flex! [&_label]:items-center! [&_label]:[gap:12px]! [&_select]:[min-width:130px] [&_select]:[color:var(--search-text)]! [&_button]:[font-size:20px]! [&_button]:[width:42px]! [&_button]:[padding:0]! [&_button]:[color:var(--compare-violet)]! [&_button]:[border-radius:50%]! [@container(max-width:_700px)]:w-full! [@container(max-width:_700px)]:flex-nowrap! [@container(max-width:_700px)]:[gap:8px]! [@container(max-width:_700px)]:justify-between! [@container(max-width:_700px)]:[&_label]:[flex:1]! [@container(max-width:_700px)]:[&_label]:flex-col! [@container(max-width:_700px)]:[&_label]:[gap:5px]! [@container(max-width:_700px)]:[&_label]:items-stretch! [@container(max-width:_700px)]:[&_label]:min-w-0! [@container(max-width:_700px)]:[&_button]:[align-self:end]! [@container(max-width:_700px)]:[&_span]:[align-self:end]! [@container(max-width:_700px)]:[&_span]:[padding-bottom:7px]!",
  steps: "cmp-steps flex! items-center! flex-wrap! justify-start! [gap:8px]! [margin-top:20px]! [&_button]:[padding:9px_12px]! [&_span]:[color:var(--muted)]! [&_span]:[font-size:11px]! [&_button[aria-pressed=true]_span]:[color:inherit]! [@container(max-width:_700px)]:grid! [@container(max-width:_700px)]:[grid-template-columns:repeat(2,minmax(0,1fr))]! [@container(max-width:_700px)]:[gap:6px]! [@container(max-width:_700px)]:[&_button]:[font-size:12px]! [@container(max-width:_700px)]:[&_button]:[padding-inline:8px]!",
  switcher: "cmp-switcher flex! items-center! justify-between! flex-wrap! [padding:4px]! [gap:4px]! [background:#ffffff06]! [border-radius:13px]! [border:var(--rim)]! [&_button]:[border-color:transparent]! [&_button]:[background:transparent]! [&_button]:[color:var(--muted)]! [&_button]:[min-height:34px]! [&_button]:[padding:6px_12px]! [@container(max-width:_700px)]:w-full! [@container(max-width:_700px)]:[&_button]:[flex:1]! [@container(max-width:_700px)]:[&_button]:[padding-inline:3px]! [@container(max-width:_700px)]:[&_button]:[font-size:12px]!",
  mobile: "cmp-mobile items-center! justify-between! flex-wrap! [padding:4px]! [gap:4px]! [background:#ffffff06]! [border-radius:13px]! [border:var(--rim)]! [&_button]:[border-color:transparent]! [&_button]:[background:transparent]! [&_button]:[color:var(--muted)]! [&_button]:[min-height:34px]! [&_button]:[padding:6px_12px]! hidden! [@container(max-width:_700px)]:w-full! [@container(max-width:_700px)]:flex! [@container(max-width:_700px)]:flex-nowrap! [@container(max-width:_700px)]:[margin-bottom:10px]! [@container(max-width:_700px)]:[&_button]:[flex:1]! [@container(max-width:_700px)]:[&_button]:[padding-inline:3px]! [@container(max-width:_700px)]:[&_button]:[font-size:12px]!",
  output: "cmp-output [&_small]:[font:10px_var(--mono)]! [&_small]:[letter-spacing:.1em]! [&_small]:[text-transform:uppercase]! [padding:14px_18px]! [border-top:var(--rim)]! [flex:1]! [&_small]:[color:var(--muted)]! [&_pre]:[margin:6px_0_0]! [&_pre]:[font:14px/1.6_var(--mono)]! [&_pre]:[color:var(--green)]! [&_pre]:[white-space:pre-wrap]! [&_pre]:[overflow-wrap:anywhere]!",
  workspace: "cmp-workspace [&_h2]:[width:fit-content]! [&_h2]:[line-height:1.08]! [&_h2]:[background-image:linear-gradient(100deg,var(--primary),var(--green))]! [&_h2]:[background-clip:text]! [&_h2]:[color:transparent]! [&_h2]:[-webkit-text-fill-color:transparent]! [&_h2]:[font-size:clamp(28px,4vw,38px)]! [&_h2]:[margin:42px_0_16px]!",
  search: "cmp-search relative! [width:min(100%,310px)]! [z-index:2]! [&_input]:w-full! [&_input]:[padding:13px_16px]! [@container(max-width:_700px)]:w-full!",
  results: "cmp-results absolute! [inset:calc(100%_+_6px)_0_auto]! [padding:8px]! [background:var(--compare-results)]! [border:var(--rim)]! [border-radius:14px]! [box-shadow:0_15px_30px_#0009]! [&_a]:[padding:10px]! [&_a]:flex! [&_a]:justify-between! [&_a]:[border-radius:7px]! [&_a:hover]:[background:#8b7cff1c]! [&_a:hover]:[color:var(--primary)]! [&_a:focus-visible]:[background:#8b7cff1c]! [&_a:focus-visible]:[color:var(--primary)]! [&_span]:[color:var(--muted)]!",
  program: "cmp-program [border:var(--rim)]! [background:var(--surface)]! [border-radius:18px]! [box-shadow:inset_0_1px_#ffffff08]! min-w-0! grid! [grid-row:span_3]! [grid-template-rows:subgrid]! [row-gap:0]! overflow-hidden! [&:has(.cmp-context)]:[grid-row:span_4]! [&_.code.scrollArea]:[border:none]! [&_.code.scrollArea]:[padding:14px_0]! [&_.code.scrollArea]:[border-radius:0]! [&_.code.scrollArea]:[height:100%]! [&_.code.scrollArea]:[min-height:154px]! [&_.code.scrollArea]:[max-height:302px]! [&_.code.scrollArea]:[font-size:13px]! [&_.code.scrollArea]:[background:var(--compare-code)]! [&_.code.scrollArea]:[scrollbar-width:thin]! [&_.code.scrollArea::-webkit-scrollbar]:[display:block]! [&_.code.scrollArea::-webkit-scrollbar]:[height:6px]! [&_.code.scrollArea::-webkit-scrollbar]:[width:6px]! [&_.code.scrollArea:focus-visible]:[outline-offset:-3px]! [&_.line]:[transition:none]! [&_.line]:[padding-block:4px]! [&_.line]:[gap:13px]! [@container(max-width:_700px)]:flex! [@container(max-width:_700px)]:flex-col! [@container(max-width:_700px)]:[&[data-selected=false]]:hidden! [@container(max-width:_700px)]:[&_.line]:[padding-inline:8px]! [@container(max-width:_700px)]:[&_.line]:[gap:9px]! [@container(max-width:_700px)]:[&_.code.scrollArea]:[font-size:12px]!",
  table: "cmp-table [border:var(--rim)]! [background:var(--surface)]! [border-radius:18px]! [box-shadow:inset_0_1px_#ffffff08]! w-full! [border-spacing:0]! [table-layout:fixed]! text-left! overflow-hidden! [&_:is(th,td)]:[padding:14px_18px]! [&_:is(th,td)]:[vertical-align:top]! [&_:is(th,td)]:[overflow-wrap:anywhere]! [&_:is(th,td):first-child]:[width:21%]! [&_th]:[font:500_13px/1.6_var(--mono)]! [&_thead]:[background:#ffffff04]! [&_thead]:[color:var(--primary)]! [&_tbody_:is(th,td)]:[border-top:var(--rim)]! [&_td]:[font-size:15px]! [&_td]:[color:var(--compare-cell)]! [@container(max-width:_700px)]:[&_:is(th,td)]:[font-size:12px]! [@container(max-width:_700px)]:[&_:is(th,td)]:[padding:10px_6px]! [@container(max-width:_700px)]:[&_:is(th,td):first-child]:[width:24%]!",
  note: "cmp-note [margin:14px_0_18px]! [padding:12px_18px]! [border-left:3px_solid_var(--purple)]! [background:linear-gradient(90deg,#8b7cff12,transparent)]! [color:var(--compare-note)]! [font-size:15px]! [overflow-wrap:anywhere]! [&_strong]:[color:var(--search-text)]! [&_strong]:[font-weight:550]! [@container(max-width:_700px)]:[padding:10px_12px]! [@container(max-width:_700px)]:[font-size:14px]!",
  grid: "cmp-grid grid! [grid-template-columns:repeat(2,minmax(0,1fr))]! [gap:16px]! [@container(max-width:_700px)]:[grid-template-columns:minmax(0,1fr)]!",
  context: "cmp-context [font-size:14px]! [color:var(--compare-help)]! [padding:12px_18px]! [border-top:var(--rim)]!",
  help: "cmp-help [font-size:14px]! [color:var(--compare-help)]! [margin-block:12px]! [overflow-wrap:anywhere]!",
} as const;
