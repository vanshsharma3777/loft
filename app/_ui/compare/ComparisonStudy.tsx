"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Snippet, Study } from "@/lib/comparisons/study";
import { names } from "../api";
import Code from "../code";
import styles from "./ComparisonStudy.module.css";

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
