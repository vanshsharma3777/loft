import { findTopic, type Lang } from "./content";

const core = ["variables", "conditions", "loops", "functions", "recursion"];
const order: Record<Lang, string[]> = {
  python: [...core, "lists-and-dictionaries", "oop"],
  java: [...core, "switch", "oop"],
  go: [...core, "switch", "structs-and-interfaces", "concurrency"],
  rust: [...core, "match", "structs", "borrowing"],
};
const labels: Record<string, string> = {
  functions: "Functions", switch: "Switch", match: "Match", structs: "Structs",
  "lists-and-dictionaries": "Lists and dictionaries",
  "structs-and-interfaces": "Structs and interfaces",
  concurrency: "Goroutines and channels", borrowing: "Ownership and borrowing",
};

export function track(language: Lang) {
  return order[language].map(id => {
    const topic = findTopic(id);
    return {
      id,
      title: labels[id] ?? topic?.title ?? id,
      available: !!topic?.code[language]?.length,
    };
  });
}

export function available(language: Lang, topic: string) {
  return track(language).some(t => t.id === topic && t.available);
}
