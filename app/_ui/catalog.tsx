"use client";
import { useCallback, useState } from "react";
import { api, names } from "./api";
import { Load, Jump, useLang } from "./common";
import { authClient } from "./account";
import MarkButton from "./mark";

export default function Catalog({ compact = false }: { compact?: boolean }) {
  const [query, search] = useState("");
  const [level, setLevel] = useState("");
  const lang = useLang();
  const { data } = authClient.useSession();
  const userId = data?.user.id;
  const load = useCallback(() => Promise.all([
    api.track(lang),
    userId ? api.progress(lang).then(p => p.done) : Promise.resolve([] as string[]),
  ]), [lang, userId]);
  return (
    <>
      <small>loft / {names[lang]}</small>
      {compact ? <h2>Explore topics</h2> : <h1>Choose a topic<span>.</span></h1>}
      <Load key={lang + userId} load={load}>
        {([topics, done]) => {
          const ready = topics.filter(t => t.available);
          const count = ready.filter(t => done.includes(t.id)).length;
          const shown = topics.filter(t =>
            t.title.toLowerCase().includes(query.trim().toLowerCase()) &&
            (!level || info[t.id]?.[0] === level));
          return (
            <>
              {userId && <p>{count} of {ready.length} done <progress value={count} max={ready.length} /></p>}
              {!compact && (
                <div className="filters">
                  <input type="search" aria-label="Search topics" placeholder="Search topics…" value={query} onChange={e => search(e.target.value)} />
                  <select aria-label="Level" value={level} onChange={e => setLevel(e.target.value)}>
                    <option value="">All levels</option>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                  </select>
                </div>
              )}
              {!shown.length && <p role="status">No topics match. Try another search.</p>}
              <div className="topics">
                {shown.map(t => {
                  const meta = info[t.id];
                  return (
                    <div key={t.id} className="topicCard">
                      {t.available ? (
                        <>
                          <Jump className="topic" to={"/learn/" + t.id}>
                            <div className="meter"><b>{meta?.[0]}</b></div>
                            <h3>{t.title}</h3>
                            <p>{meta?.[2]}</p>
                            <div className="meter">Open lesson <b>→</b></div>
                          </Jump>
                          <MarkButton topic={t.id} lang={lang} initial={done.includes(t.id)} />
                        </>
                      ) : (
                        <div className="topic soon"><h3>{t.title}</h3><p>Coming soon</p></div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          );
        }}
      </Load>
    </>
  );
}
// Editorial estimates for reading the example and completing the exercises.
export const info: Record<string, [string, number, string]> = {
  functions: ["Beginner", 15, "Write a calculation once and call it with different numbers."],
  "lists-and-dictionaries": ["Beginner", 15, "Keep students in order and look up scores by name."],
  match: ["Intermediate", 15, "Choose a response for each web status code."],
  switch: ["Beginner", 10, "Turn a day number into a weekday."],
  "structs-and-interfaces": ["Intermediate", 20, "Send email and text messages through one Go interface."],
  structs: ["Intermediate", 20, "Give different Rust structs a shared way to send messages."],
  recursion: [
    "Intermediate",
    15,
    "Open folders inside folders by repeating the same steps.",
  ],
  conditions: ["Beginner", 8, "Decide whether an order gets free delivery."],
  variables: ["Beginner", 5, "Give a price a name and work out the total."],
  loops: ["Beginner", 10, "Add up daily sales by repeating a step."],
  concurrency: [
    "Intermediate",
    15,
    "Start another job and wait for it to finish.",
  ],
  borrowing: [
    "Intermediate",
    15,
    "Let code read a piece of text while keeping it safe to change.",
  ],
  oop: ["Intermediate", 15, "Keep a bank balance and its rules together."],
};
