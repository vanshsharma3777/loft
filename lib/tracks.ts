import { findTopic, type Lang } from "./content";

const core = ["variables", "conditions", "loops", "functions", "recursion"];
const order: Record<Lang, string[]> = {
  python: [...core, "lists-and-dictionaries", "match", "oop"],
  java: [...core, "switch", "lists-and-dictionaries", "oop"],
  go: [...core, "switch", "lists-and-dictionaries", "structs-and-interfaces", "concurrency"],
  rust: [...core, "match", "lists-and-dictionaries", "structs", "borrowing"],
};
const labels: Record<string, string> = {
  functions: "Functions", switch: "Switch", match: "Match", structs: "Structs and traits",
  "lists-and-dictionaries": "Lists and dictionaries",
  "structs-and-interfaces": "Structs and interfaces",
  concurrency: "Goroutines and channels", borrowing: "Ownership and borrowing",
};

export const collectionNames = { python: "Lists and dictionaries", go: "Slices and maps", java: "Lists and maps", rust: "Vectors and hash maps" };

export function track(language: Lang) {
  return order[language].map(id => {
    const topic = findTopic(id);
    return {
      id,
      title: id === "lists-and-dictionaries" ? collectionNames[language] : labels[id] ?? topic?.title ?? id,
      available: !!topic?.code[language]?.length,
    };
  });
}

export function available(language: Lang, topic: string) {
  return track(language).some(t => t.id === topic && t.available);
}
