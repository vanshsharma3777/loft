import type { TrackTopic } from "@/lib/tracks";
import type { Lang, Topic } from "@/lib/content";
export type { Lang };
export const names = { python: "Python", go: "Go", rust: "Rust", java: "Java", cpp: "C++" };
export const languages = Object.keys(names) as Lang[];
export type Lesson = Omit<Topic, "predict" | "expected"> & {
  predict: { question: string };
};
export const isBaseCase = (line: string) => /\bif\s*\(?n\s*<=\s*1/.test(line);
export type Lines = [string, string][];
export type Frame = { action: string; state: string[] };
export type Attempt = import("@/lib/store").Attempt;
export type Challenge = { goal: string; broken: string; displayOutput: string; attempt: Attempt };
type Solution = { locked: true } | {
  locked: false; attempt: Attempt; goal: string; broken: string; fixed: string;
  meaning: string; cause: string; steps: string[]; avoid: string;
};
export type Result = {
  receipt?: string;
  attempt?: Attempt;
  ok: boolean;
  stdout: string;
  stderr: string;
  line: number | null;
  hint: string | null;
  passed?: boolean;
};
type Source = { language: Lang; code: string };
type Progress = {
  done: string[];
  dueForReview: string[];
  combined: { unlocked: boolean; task?: string; verified: number; needs: number; completed: boolean; gaveUp: boolean };
  levels: { n: number; title: string; task: string; unlocked: boolean; completed: boolean; gaveUp: boolean }[];
};

export class Missing extends Error {}
async function request<T>(path: string, data?: object): Promise<T> {
  const r = await fetch(
    "/api/" + path,
    data
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      : {},
  );
  if (r.status === 404) throw new Missing();
  if (r.status === 429) {
    const seconds = Number(r.headers.get("Retry-After"));
    const wait = seconds > 0 ? "in " + seconds + (seconds === 1 ? " second" : " seconds") : "shortly";
    throw Error("You reached the minute limit. Please try again " + wait + ".");
  }
  if (r.status === 502) {
    const failure = await r.json().catch(() => null);
    throw Error(failure?.error || "The code runner is unavailable. Try again shortly.");
  }
  const value = await r.json();
  if (!r.ok) throw Error(value.error || "Request failed. Try again.");
  return value as T;
}
export const api = {
  topics: () =>
    request<{ id: string; title: string; languages: Lang[] }[]>("lessons"),
  track: (language: Lang) =>
    request<TrackTopic[]>("lessons?lang=" + language),
  lesson: (id: string, lang?: Lang) => request<Lesson>("lessons/" + encodeURIComponent(id) + (lang ? "?lang=" + lang : "")),
  progress: (language: Lang) => request<Progress>("progress?lang=" + language),
  predict: (topic: string, language: Lang, answer: string) =>
    request<{ correct: boolean }>("predict", {
      topic,
      answer,
      language,
    }),
  visualize: (n: number) =>
    request<{ frames: Frame[] }>("visualize", { kind: "recursion", n }),
  challenge: (topic: string, language: Lang) =>
    request<Challenge>("challenge", { topic, language, action: "open" }),
  solution: (topic: string, language: Lang) =>
    request<Solution>("challenge", { topic, language, action: "solution" }),
  finish: (topic: string, language: Lang, receipt?: string) =>
    request<Attempt>("challenge", {
      topic, language, receipt, action: receipt ? "confirm" : "give-up",
    }),
  bill: (language: Lang, action: "open" | "give-up" | "solution", level = 1) =>
    request<{ code: string }>("combined", { language, action, level }),
  run: (source: Source, topic?: string, stdin?: string) => request<Result>("run", { ...source, topic, stdin }),
  submit: (topic: string, source: Source) =>
    request<Result>("submit", { ...source, topic }),
  share: (source: Source) => request<{ id: string }>("share", source),
  shared: (id: string) => request<Source>("share/" + encodeURIComponent(id)),
};

export const outcomeText: Record<Attempt["outcome"], string> = {
  open: "",
  solved: "You solved it!",
  "gave-up": "You gave up. This attempt did not earn completion.",
  exhausted: "You used all three chances. This attempt did not earn completion.",
};
