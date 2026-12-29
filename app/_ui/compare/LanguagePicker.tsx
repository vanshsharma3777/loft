"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { languages, names, type Lang } from "../api";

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

const styles = {
  picker: "pick-picker [margin-top:22px]! [width:fit-content]! [max-width:100%]! [scroll-margin-top:120px]! [&_button]:[border:1px_solid_rgb(0_213_245_/_30%)]! [&_button]:[background:linear-gradient(120deg,rgb(0_213_245_/_10%),rgb(139_124_255_/_7%))]! [&_button]:[border-radius:14px]! [&_button]:[box-shadow:inset_0_1px_rgb(255_255_255_/_10%)]! [&_button]:flex! [&_button]:w-full! [&_button]:items-center! [&_button]:justify-center! [&_button]:[color:var(--primary)]! [&_button]:[gap:12px]! [&_button]:[min-height:46px]! [&_button]:[white-space:normal]! [&_svg]:[flex:none]! [&_button[aria-expanded=true]_span]:[transform:rotate(180deg)]! [&_button:is(:hover,:focus-visible):enabled]:[border-color:var(--primary)]! [&_button:disabled]:[color:var(--compare-disabled)]! [&_button:disabled]:[opacity:1]! [&_button:disabled]:[border-color:var(--edge)]! [@media(max-width:_480px)]:w-full! [@media(max-width:_480px)]:[&_button]:[font-size:12px]! [@media(max-width:_480px)]:[&_button]:[gap:7px]! [@media(max-width:_480px)]:[&_button]:[padding-inline:8px]!",
  options: "pick-options [border:1px_solid_rgb(0_213_245_/_30%)]! [background:linear-gradient(120deg,rgb(0_213_245_/_10%),rgb(139_124_255_/_7%))]! [border-radius:14px]! [box-shadow:inset_0_1px_rgb(255_255_255_/_10%)]! [padding:8px]! [margin-top:8px]! [background-color:var(--compare-inset)]! [&_small]:[padding:8px_10px]! [&_a]:flex! [&_a]:justify-between! [&_a]:items-center! [&_a]:[padding:10px]! [&_a]:[border-radius:8px]! [&_a]:[font:14px/1.6_var(--mono),monospace]! [&_a]:[min-height:44px]! [&_div]:flex! [&_div]:justify-between! [&_div]:items-center! [&_div]:[padding:10px]! [&_div]:[border-radius:8px]! [&_div]:[font:14px/1.6_var(--mono),monospace]! [&_div]:[min-height:44px]! [&_div]:[color:var(--muted)]! [&_div_span]:[font-size:12px]! [&_a:is(:hover,:focus-visible)]:[background:rgb(139_124_255_/_15%)]!",
  note: "pick-note [margin-top:8px]! [color:var(--muted)]! [font-size:14px]!",
} as const;
