"use client";

import HomeSection from "./HomeSection";

import { useState, type FormEvent } from "react";
import { languages, names } from "../api";
import { useLang } from "../common";

const inputStyle = "mt-[7px]! mx-0! w-full! rounded-[12px]! [border:1px_solid_var(--community-input-edge)]! bg-(--community-input)! px-[14px]! py-[11px]! text-(--community-value)! [font:16px/1.5_var(--sans),sans-serif]! focus:[outline:2px_solid_var(--feature-accent)]! focus:outline-offset-[2px]! placeholder:text-(--community-placeholder)!";

function Form({ kind }: { kind: "feedback" | "topic-requests" }) {
  const lang = useLang();
  const feedback = kind === "feedback";
  const min = feedback ? 5 : 2;
  const max = feedback ? 2000 : 100;
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    const value = text.trim();
    setSent(false);
    if (value.length < min || value.length > max) {
      setError("Enter " + min + " to " + max + " characters.");
      return;
    }
    const language = data.get("language");
    if (!feedback && !languages.some(item => item === language)) {
      setError("Choose a language.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/" + kind, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          website: data.get("website"),
          ...(feedback ? { message: value } : { language, topic: value }),
        }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        setError(result.error || "Could not send. Please try again.");
        return;
      }
      setSent(true);
      setText("");
    } catch {
      setError("Could not confirm delivery. Please check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  const field = {
    id: kind, required: true, disabled: busy, value: text, minLength: min, maxLength: max,
    "aria-describedby": kind + "-status",
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setText(event.target.value);
      setSent(false);
      setError("");
    },
  };
  return (
    <form className="flex min-w-0 flex-col rounded-[22px] [border:1px_solid_var(--community-edge)]! [background:var(--community-fill)]! p-[clamp(20px,3vw,36px)]! shadow-(--community-shadow) backdrop-blur-[14px] motion-safe:[transition:border-color_.2s_ease] motion-safe:focus-within:border-[color:color-mix(in_srgb,var(--feature-accent)_60%,transparent)]! [&_label]:text-[15px] [&_label]:text-(--community-label)! [&_option]:bg-(--community-option) [&_[role=status]]:mt-[10px] [&_[role=status]]:min-h-[22px] [&_[role=status]]:text-[14px]" onSubmit={send} aria-labelledby={kind + "-title"}>
      <h3 className="m-[0_0_24px]! flex items-center gap-[12px] [font:700_clamp(22px,2.2vw,29px)/1.2_var(--display),serif]!" id={kind + "-title"}>
        <svg className="flex-none text-(--feature-accent)" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <path d={feedback ? "M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6 5v-5H2V5a2 2 0 0 1 2-2z M7 8h10 M7 12h6" : "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20 M7 12h10 M12 7v10"} />
        </svg>
        {feedback ? "Share feedback" : "Request a topic"}
      </h3>
      <div hidden><input name="website" autoComplete="off" tabIndex={-1} aria-label="Leave empty" /></div>
      {feedback ? <>
        <label htmlFor={kind}>What’s on your mind?</label>
        <textarea className={[inputStyle, "mb-0! h-auto! min-h-[150px]! flex-[1_0_auto] whitespace-pre-wrap!"].join(" ")} {...field} placeholder="What helped? What could be clearer?" />
      </> : <>
        <label htmlFor="request-language">Language</label>
        <select className={[inputStyle, "mb-[20px]!"].join(" ")} key={lang} id="request-language" name="language" defaultValue={lang} disabled={busy}
          onChange={() => { setSent(false); setError(""); }}>
          {languages.map(item => <option key={item} value={item}>{names[item]}</option>)}
        </select>
        <label htmlFor={kind}>Topic name</label>
        <input className={[inputStyle, "mb-0!"].join(" ")} {...field} type="text" placeholder="e.g. Binary trees" />
      </>}
      <div className="m-[8px_0_18px] text-right text-muted [font:12px_var(--mono),monospace]">{text.length} / {max}</div>
      <button type="submit" className="primary mt-auto! self-start rounded-[12px]! [@media(max-width:740px)]:w-full" disabled={busy} data-busy={busy}>
        {busy ? "Sending…" : feedback ? "Send feedback →" : "Request topic →"}
      </button>
      <div id={kind + "-status"} role="status" className={error ? "error" : "success"}>
        {error || (sent && (feedback ? "Thanks for your feedback!" : "Thanks! Your topic request is in."))}
      </div>
    </form>
  );
}

export default function Community() {
  return (
    <HomeSection aria-labelledby="community">
      <small>Community</small>
      <h2 id="community">Help shape Loft.</h2>
      <p>Your feedback helps make learning better for everyone.</p>
      <div className="mt-[30px] grid grid-cols-2 gap-[18px] [@media(max-width:740px)]:grid-cols-1">
        <Form kind="feedback" />
        <Form kind="topic-requests" />
      </div>
    </HomeSection>
  );
}
