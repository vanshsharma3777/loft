import type { Lang } from "./content";
import { lessonFor } from "./registry";

const core = ["variables", "conditions", "loops", "functions", "recursion"];
const order: Record<Lang, string[]> = {
  python: [
    "variables", "conditions", "loops", "lists-and-dictionaries", "functions",
    "modules", "exceptions", "match", "recursion", "oop", "constructors",
    "inheritance", "method-overriding", "polymorphism", "generators", "decorators", "threads",
  ],
  java: [
    "variables", "conditions", "switch", "loops", "functions", "lists-and-dictionaries",
    "recursion", "oop", "constructors", "encapsulation", "static", "method-overloading",
    "inheritance", "method-overriding", "polymorphism", "abstraction", "interfaces",
    "exceptions", "threads",
  ],
  go: [...core, "switch", "lists-and-dictionaries", "structs-and-interfaces", "concurrency"],
  rust: [...core, "match", "lists-and-dictionaries", "structs", "borrowing"],
};
const labels: Record<string, string> = {
  oop: "OOP", functions: "Functions", switch: "Switch", match: "Match", structs: "Structs and traits",
  "lists-and-dictionaries": "Lists and dictionaries",
  "structs-and-interfaces": "Structs and interfaces",
  concurrency: "Goroutines and channels", borrowing: "Ownership and borrowing",
};

export const collectionNames = { python: "Lists and dictionaries", go: "Slices and maps", java: "Lists and maps", rust: "Vectors and hash maps" };

export function track(language: Lang) {
  return order[language].map(id => {
    const topic = lessonFor(language, id);
    return {
      id,
      title: id === "lists-and-dictionaries" ? collectionNames[language] : labels[id] ?? topic?.title ?? id,
      available: !!topic,
    };
  });
}

export function available(language: Lang, topic: string) {
  return track(language).some(t => t.id === topic && t.available);
}
