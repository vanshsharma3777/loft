"use client";

import { useState, type FormEvent } from "react";
import { languages, names } from "../api";
import { useLang } from "../common";
import styles from "./Community.module.css";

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
    <form className={styles.form} onSubmit={send} aria-labelledby={kind + "-title"}>
      <h3 id={kind + "-title"}>
        <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <path d={feedback ? "M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-6 5v-5H2V5a2 2 0 0 1 2-2z M7 8h10 M7 12h6" : "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20 M7 12h10 M12 7v10"} />
        </svg>
        {feedback ? "Share feedback" : "Request a topic"}
      </h3>
      <div hidden><input name="website" autoComplete="off" tabIndex={-1} aria-label="Leave empty" /></div>
      {feedback ? <>
        <label htmlFor={kind}>What’s on your mind?</label>
        <textarea {...field} placeholder="What helped? What could be clearer?" />
      </> : <>
        <label htmlFor="request-language">Language</label>
        <select key={lang} id="request-language" name="language" defaultValue={lang} disabled={busy}
          onChange={() => { setSent(false); setError(""); }}>
          {languages.map(item => <option key={item} value={item}>{names[item]}</option>)}
        </select>
        <label htmlFor={kind}>Topic name</label>
        <input {...field} type="text" placeholder="e.g. Binary trees" />
      </>}
      <div className={styles.count}>{text.length} / {max}</div>
      <button type="submit" className="primary" disabled={busy} data-busy={busy}>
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
    <section className="band" aria-labelledby="community">
      <small>Community</small>
      <h2 id="community">Help shape Loft.</h2>
      <p>Your feedback helps make learning better for everyone.</p>
      <div className={styles.grid}>
        <Form kind="feedback" />
        <Form kind="topic-requests" />
      </div>
    </section>
  );
}
