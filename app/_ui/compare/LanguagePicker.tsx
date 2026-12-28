"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { languages, names, type Lang } from "../api";
import styles from "./LanguagePicker.module.css";

export default function LanguagePicker({ topic, lang, available }: {
  topic: string;
  lang: Lang;
  available: Lang[];
}) {
  const reason = useSearchParams().get("compare");
  const enabled = available.some(other => other !== lang);
  const [open, setOpen] = useState(enabled && !!reason);
  const container = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!reason) return;
    container.current?.scrollIntoView({ block: "center" });
    button.current?.focus({ preventScroll: true });
  }, [reason]);

  return (
    <div id="compare" ref={container} className={styles.picker}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          button.current?.focus();
        }
      }}>
      <button ref={button} type="button" disabled={!enabled} aria-expanded={open}
        aria-controls="compare-options" onClick={() => setOpen(!open)}>
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 7h17l-4-4 M21 17H4l4 4" />
        </svg>
        Compare with another language
        <span aria-hidden="true">⌄</span>
      </button>
      {!enabled && <div className={styles.note}>This topic is currently available only in {names[lang]}.</div>}
      <div id="compare-options" hidden={!open} className={styles.options}>
        <small>{reason === "invalid" ? "Choose a different available language" : "Compare " + names[lang] + " with"}</small>
        {languages.filter(other => other !== lang).map(other => available.includes(other)
          ? <Link key={other} href={"/compare/" + topic + "?lang=" + lang + "&with=" + other}>
              {names[other]} <span aria-hidden="true">→</span>
            </Link>
          : <div key={other} aria-disabled="true">{names[other]} <span>Unavailable</span></div>)}
      </div>
    </div>
  );
}
