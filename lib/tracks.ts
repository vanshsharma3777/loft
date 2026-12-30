import type { Lang } from "./content";
import { lessonFor } from "./registry";

const order: Record<Lang, Record<string, string[]>> = {
  cpp: {
    Basics: ["variables", "strings", "conditions", "switch", "loops", "arrays", "functions", "recursion"],
    Memory: ["references", "pointers", "memory"],
    "Standard library": ["lists-and-dictionaries", "sets", "iterators", "algorithms"],
    OOP: ["oop", "constructors", "encapsulation", "inheritance", "method-overloading", "method-overriding", "polymorphism", "abstraction"],
    Advanced: ["templates", "exceptions", "lambdas", "smart-pointers", "threads"],
  },
  java: {
    Basics: ["variables", "strings", "conditions", "switch", "loops", "arrays", "functions", "recursion"],
    Collections: ["lists-and-dictionaries"],
    OOP: ["oop", "constructors", "static", "encapsulation", "inheritance", "method-overloading", "method-overriding", "polymorphism", "abstraction", "interfaces"],
    Advanced: ["enums", "records", "exceptions", "generics", "lambdas", "streams", "threads"],
  },
  python: {
    Basics: ["variables", "strings", "conditions", "match", "loops", "lists-and-dictionaries", "tuples-and-sets", "functions", "recursion"],
    "Organizing code": ["modules", "exceptions", "files"],
    OOP: ["oop", "constructors", "encapsulation", "inheritance", "method-overriding", "polymorphism", "abstraction"],
    Advanced: ["comprehensions", "closures", "decorators", "generators", "context-managers", "threads", "async"],
  },
  go: {
    Basics: ["variables", "strings", "conditions", "switch", "loops", "functions", "recursion", "lists-and-dictionaries"],
    Types: ["pointers", "structs-and-interfaces", "methods", "embedding", "generics"],
    Errors: ["errors", "defer", "panic-and-recover"],
    Concurrency: ["concurrency", "mutex-and-waitgroup", "select", "context"],
    Projects: ["packages", "testing"],
  },
  rust: {
    Basics: ["variables", "strings", "conditions", "match", "loops", "functions", "recursion"],
    Ownership: ["ownership", "borrowing", "slices", "lists-and-dictionaries"],
    Types: ["structs", "enums", "option-and-result", "traits", "generics"],
    Advanced: ["lifetimes", "closures", "iterators", "modules", "smart-pointers", "threads"],
  },
};

const labels: Record<string, string> = {
  oop: "OOP", functions: "Functions", switch: "Switch", match: "Match",
  "structs-and-interfaces": "Structs and interfaces", structs: "Structs",
  concurrency: "Goroutines and channels", borrowing: "Borrowing",
  "mutex-and-waitgroup": "Mutex and WaitGroup", "option-and-result": "Option and Result",
};

export const collectionNames = { python: "Lists and dictionaries", go: "Slices and maps", java: "Lists and maps", rust: "Vectors and hash maps", cpp: "Vectors and maps" };

export function track(language: Lang) {
  return Object.entries(order[language]).flatMap(([group, ids]) => ids.map(id => {
    const topic = lessonFor(language, id);
    const fallback = id[0].toUpperCase() + id.slice(1).replaceAll("-", " ");
    return {
      id, group,
      title: id === "lists-and-dictionaries" ? collectionNames[language] : labels[id] ?? topic?.title ?? fallback,
      available: !!topic,
    };
  }));
}

export type TrackTopic = ReturnType<typeof track>[number];

export function available(language: Lang, topic: string) {
  return track(language).some(t => t.id === topic && t.available);
}

// Skip unpublished lessons without changing the order of the published path.
export function lessonLinks(language: Lang, id: string) {
  const published = track(language).filter(t => t.available);
  const index = published.findIndex(t => t.id === id);
  if (index < 0) return null;
  return { group: published[index].group, previous: published[index - 1], next: published[index + 1] };
}
