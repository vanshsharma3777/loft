"use client";
import { useCallback, useState } from "react";
import { api, names, languages } from "./api";
import { Load, Jump, useLang } from "./common";
import { authClient } from "./account";
export default function Catalog({
  progress = false,
  compact = false,
}: {
  progress?: boolean;
  compact?: boolean;
}) {
  const [query, search] = useState(""),
    [level, setLevel] = useState(""),
    [language, setLanguage] = useState("");
  const lang = useLang();
  const { data } = authClient.useSession();
  const accountId = data?.user.id;
  const catalog = useCallback(() => Promise.all([
    api.topics(),
    accountId || progress ? api.progress(lang) : Promise.resolve({
      done: [] as string[], dueForReview: [] as string[],
      combined: { unlocked: false, task: undefined },
    }),
  ]), [lang, accountId, progress]);
  return (
    <>
      <small>LearnStack / {names[lang]}</small>
      {compact ? (
        <h2>Explore topics</h2>
      ) : (
        <h1>
          {progress ? "Your progress" : "Choose a topic"}
          <span>.</span>
        </h1>
      )}
      <Load key={lang + accountId} load={catalog}>
        {([topics, status]) => {
          const list = (ids: string[], review = false) =>
            ids.length ? (
              ids.map((id) => (
                <Jump
                  key={id}
                  className={review ? "row" : "row completed"}
                  to={"/learn/" + id + (review ? "/predict" : "")}
                >
                  {topics.find((t) => t.id === id)?.title || id} →
                </Jump>
              ))
            ) : (
              <p>
                {review
                  ? "No reviews due."
                  : "Finish a fix to complete a topic."}
              </p>
            );
          if (progress)
            return (
              <>
                <h2 className="completed">Completed</h2>
                {list(status.done)}
                <h2 className="review">Due for review</h2>
                {list(status.dueForReview, true)}
                <h2>Combined exercise</h2>
                <p>
                  {status.combined.unlocked
                    ? status.combined.task || "Unlocked"
                    : "Locked. Finish four topics to unlock it."}
                </p>
              </>
            );

          if (!topics.length) return <p>No topics available yet.</p>;
          const filtered = topics
            .filter(
              (t) =>
                t.title.toLowerCase().includes(query.trim().toLowerCase()) &&
                (!level || info[t.id]?.[0] === level) &&
                (!language || t.languages.some((l) => l === language)),
            )
            .sort(
              (a, b) =>
                Number(b.id === "recursion") - Number(a.id === "recursion"),
            );
          return (
            <>
              {!compact && (
                <div className="filters">
                  <input
                    type="search"
                    aria-label="Search topics"
                    placeholder="Search topics…"
                    value={query}
                    onChange={(e) => search(e.target.value)}
                  />
                  <select
                    aria-label="Level"
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                  >
                    <option value="">All levels</option>
                    <option>Beginner</option>
                    <option>Intermediate</option>
                  </select>
                  <select
                    aria-label="Filter languages"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                  >
                    <option value="">All languages</option>
                    {languages.map((l) => (
                      <option value={l} key={l}>
                        {names[l]}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              {!filtered.length && (
                <p role="status">
                  No topics match. Try another search or filter.
                </p>
              )}
              <div className="topics">
                {filtered.map((t) => {
                  const meta = info[t.id];
                  return (
                    <Jump key={t.id} className="topic" to={"/learn/" + t.id}>
                      <div className="meter">
                        <b>{meta?.[0]}</b>
                        {meta && <span>About {meta[1]} min</span>}
                      </div>
                      <h3>{t.title}</h3>
                      <p>{meta?.[2]}</p>
                      <div className="langs">
                        {t.languages.map((l) => (
                          <span key={l} data-lang={l}>
                            {names[l]}
                          </span>
                        ))}
                      </div>
                      <div className={status.done.includes(t.id) ? "meter completed" : "meter"}>
                        {status.done.includes(t.id) ? "✓ Done" : "Open lesson"}{" "}
                        <b>→</b>
                      </div>
                    </Jump>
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
