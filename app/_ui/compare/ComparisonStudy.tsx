"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Snippet, Study } from "@/lib/comparisons/study";
import { names } from "../api";
import Code from "../code";

function Highlight({ code, mark }: Snippet) {
  // Split on literal tokens so punctuation in the source stays intact.
  const parts = mark.reduce<string[]>((chunks, token) =>
    chunks.flatMap(chunk => mark.includes(chunk) ? [chunk] :
      chunk.split(token).flatMap((part, i) => i ? [token, part] : [part])), [code]);
  return <code>{parts.map((part, i) => mark.includes(part) ? <mark key={i}>{part}</mark> : part)}</code>;
}

export default function ComparisonStudy({ study, title }: { study: Study; title: string }) {
  const { languages, steps, summary, code } = study;
  const [index, setIndex] = useState(0);
  const step = steps[index];
  const heading = useRef<HTMLHeadingElement>(null);
  const size = steps.length;

  const move = useCallback((next: number) => {
    if (next < 0 || next > size) return;
    setIndex(next);
    if (heading.current && heading.current.getBoundingClientRect().top < 100) {
      heading.current.scrollIntoView({ block: "start" });
    }
  }, [size]);

  useEffect(() => {
    function arrow(e: KeyboardEvent) {
      if (e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey || e.shiftKey ||
          (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
      if (e.target instanceof Element && e.target.closest("header,select,input,textarea,[contenteditable],details,[role=region]")) return;
      e.preventDefault();
      move(index + (e.key === "ArrowRight" ? 1 : -1));
    }
    window.addEventListener("keydown", arrow);
    return () => window.removeEventListener("keydown", arrow);
  }, [index, move]);

  return (
    <div className={styles.study}>
      <div className={styles.header}>
        <h1>{title}<span>.</span></h1>
        <div className={styles.pair}>{names[languages[0]]} <span aria-hidden="true">⇄</span> {names[languages[1]]}</div>
      </div>
      <div className={styles.track} role="group" aria-label="Comparison steps">
        {[...steps.map(item => item.title), "Key differences"].map((label, i) =>
          <button key={label} aria-label={i === size ? label : "Step " + (i + 1) + ": " + label}
            aria-current={i === index ? "step" : undefined} data-past={i < index}
            onClick={() => move(i)} />)}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <small>{step ? "Step " + (index + 1) + " / " + size : "Summary"}</small>
        <h2 ref={heading}>{step?.title ?? "Key differences"}</h2>
      </div>
      {step ? <>
        <div className={styles.columns}>
          {languages.map((lang, i) => (
            <section key={lang} className={styles.snippet} data-lang={lang}>
              <div><strong>{names[lang]}</strong><span>{i ? "Comparing with" : "Your language"}</span></div>
              <Highlight {...step.snippets[i]} />
            </section>
          ))}
        </div>
        <dl className={styles.notes}>
          <div><dt>What differs?</dt><dd>{step.difference}</dd></div>
          <div><dt>Why?</dt><dd>{step.why}</dd></div>
          <div><dt>What stays the same?</dt><dd>{step.same}</dd></div>
        </dl>
        {step.trace && <div className={styles.trace}>{step.trace}</div>}
      </> : (
        <table className={styles.table}>
          <thead><tr><th scope="col">Concept</th>{languages.map(l => <th scope="col" key={l}>{names[l]}</th>)}</tr></thead>
          <tbody>{summary.map(([label, left, right]) =>
            <tr key={label}><th scope="row">{label}</th><td>{left}</td><td>{right}</td></tr>)}</tbody>
        </table>
      )}
      <div className={styles.controls}>
        <button disabled={!index} onClick={() => move(index - 1)}>← Previous</button>
        <span>{step ? (index + 1) + " / " + size : "Summary"}</span>
        <button className="primary" onClick={() => move(step ? index + 1 : 0)}>
          {!step ? "Restart" : index === size - 1 ? "Summary →" : "Next →"}
        </button>
      </div>
      <details className={styles.full}>
        <summary>View full code</summary>
        <div className={styles.columns}>
          {languages.map((lang, i) => <section key={lang}>
            <small>{names[lang]}</small>
            <Code lines={code[i]} />
          </section>)}
        </div>
      </details>
    </div>
  );
}

const styles = {
  study: "study-study [--violet:var(--compare-violet)]! [--line:1px_solid_var(--lab-edge)]! [max-width:1080px]! [margin-inline:auto]! [&_h2]:[margin:8px_0_22px]! [&_h2]:[font-size:clamp(27px,3vw,38px)]! [&_h2]:[scroll-margin-top:125px]!",
  header: "study-header flex! justify-between! items-center! [gap:12px]! flex-wrap! [margin:24px_0_12px]! [&_h1]:[font-size:clamp(42px,6vw,76px)]! [&_h1]:[margin:0]!",
  controls: "study-controls flex! justify-between! items-center! [gap:12px]! [&_span]:[font:14px/1.6_var(--mono),monospace]! [&_span]:[font-size:12px]! [&_span]:[color:var(--compare-small)]! [margin:24px_0]! [&_button]:[min-height:44px]! [&_button]:[border-radius:12px]! [@media(max-width:_720px)]:[&_button]:[padding-inline:9px]! [@media(max-width:_720px)]:[&_button]:[font-size:12px]! [@media(max-width:_720px)]:[gap:5px]!",
  snippet: "study-snippet [&_div]:flex! [&_div]:justify-between! [&_div]:items-center! [&_div]:[gap:12px]! [&_div]:[font:14px/1.6_var(--mono),monospace]! [--accent:var(--primary)]! [border:1px_solid_color-mix(in_srgb,var(--accent)_32%,transparent)]! [background:linear-gradient(135deg,color-mix(in_srgb,var(--accent)_9%,transparent),transparent_80%),var(--compare-inset)]! [box-shadow:inset_0_1px_#ffffff12]! [border-radius:18px]! [padding:clamp(16px,2vw,26px)]! [&_+_.study-snippet]:[--accent:var(--violet)]! [&_strong]:[color:var(--accent)]! [&_span]:[font-size:12px]! [&_span]:[color:var(--compare-small)]! [&_code]:[display:block]! [&_code]:[padding-block:20px_6px]! [&_code]:[white-space:pre-wrap]! [&_code]:[overflow-wrap:anywhere]! [&_code]:[font:500_clamp(15px,1.5vw,20px)/1.8_var(--mono),monospace]! [&_mark]:[color:var(--accent)]! [&_mark]:[border-bottom:2px_solid_currentColor]! [&_mark]:[background:color-mix(in_srgb,var(--accent)_12%,transparent)]! [@media(max-width:_720px)]:[&_code]:[padding-top:10px]!",
  pair: "study-pair flex! justify-between! items-center! [gap:12px]! [font:14px/1.6_var(--mono),monospace]! [border:var(--line)]! [background:linear-gradient(115deg,#00d5f514,#8b7cff17)]! [padding:8px_18px]! [border-radius:24px]! [&_span]:[color:var(--violet)]!",
  trace: "study-trace [font:14px/1.6_var(--mono),monospace]! [color:var(--green)]! text-center! [padding:12px]! [background:#00e08a0d]! [border-radius:10px]!",
  table: "study-table [&_td]:[font:14px/1.6_var(--mono),monospace]! [padding:6px_24px]! [border:var(--line)]! [border-radius:18px]! [background:var(--flow-fill)]! [&_tbody_:is(td,th)]:[border-top:var(--line)]! [&_thead_th:last-child]:[color:var(--violet)]! w-full! text-left! [border-spacing:0]! [table-layout:fixed]! [overflow-wrap:anywhere]! [&_:is(th,td)]:[padding:16px_8px]! [&_thead]:[color:var(--primary)]! [@media(max-width:_720px)]:[padding:0_4px]! [@media(max-width:_720px)]:[&_:is(th,td)]:[font-size:12px]! [@media(max-width:_720px)]:[&_:is(th,td)]:[padding:12px_5px]!",
  track: "study-track flex! [margin-bottom:16px]! [&_button]:[flex:1]! [&_button]:[padding:0_3px]! [&_button]:[height:44px]! [&_button]:[background:none]! [&_button]:[border:none]! [&_button::before]:[content:'']! [&_button::before]:[display:block]! [&_button::before]:[height:5px]! [&_button::before]:[background:var(--flow-step)]! [&_button::before]:[border-radius:6px]! [&_button[data-past=true]::before]:[background:var(--green)]! [&_button[aria-current]::before]:[background:var(--primary)]! [&_button[aria-current]::before]:[box-shadow:0_0_12px_#00d5f544]! [&_button:hover::before]:[background:var(--violet)]!",
  columns: "study-columns grid! [grid-template-columns:repeat(2,minmax(0,1fr))]! [gap:16px]! [@media(max-width:_720px)]:[grid-template-columns:minmax(0,1fr)]! [@media(max-width:_720px)]:[gap:8px]!",
  notes: "study-notes [padding:6px_24px]! [border:var(--line)]! [border-radius:18px]! [background:var(--flow-fill)]! [&_div]:grid! [&_div]:[grid-template-columns:190px_1fr]! [&_div]:[gap:16px]! [&_div]:[padding:16px_0]! [&_div_+_div]:[border-top:var(--line)]! [&_dt]:[font-weight:600]! [&_dt]:[color:var(--primary)]! [&_div:nth-child(2)_dt]:[color:var(--violet)]! [&_div:last-child_dt]:[color:var(--green)]! [&_dd]:[margin:0]! [&_dd]:[color:var(--compare-description)]! [@media(max-width:_720px)]:[&_div]:[grid-template-columns:minmax(0,1fr)]! [@media(max-width:_720px)]:[&_div]:[gap:8px]! [@media(max-width:_720px)]:[padding:0_16px]!",
  full: "study-full [border-top:var(--line)]! [&_summary]:[color:var(--primary)]! [&_summary]:[padding:18px_0]! [&_small]:[margin-bottom:10px]!",
} as const;
