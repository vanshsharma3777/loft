import { pythonOop } from "./content/python/oop";
import { pythonConstructors } from "./content/python/constructors";
import { pythonInheritance } from "./content/python/inheritance";
import { pythonMethodOverriding } from "./content/python/method-overriding";
import { pythonPolymorphism } from "./content/python/polymorphism";
import { pythonModules } from "./content/python/modules";
import { pythonExceptions } from "./content/python/exceptions";
import { pythonGenerators } from "./content/python/generators";
import { pythonDecorators } from "./content/python/decorators";
import { pythonThreads } from "./content/python/threads";
import { javaConstructors } from "./content/java/constructors";
import { javaEncapsulation } from "./content/java/encapsulation";
import { javaStatic } from "./content/java/static";
import { javaMethodOverloading } from "./content/java/method-overloading";
import { javaInheritance } from "./content/java/inheritance";
import { javaMethodOverriding } from "./content/java/method-overriding";
import { javaPolymorphism } from "./content/java/polymorphism";
import { javaAbstraction } from "./content/java/abstraction";
import { javaInterfaces } from "./content/java/interfaces";
import { javaExceptions } from "./content/java/exceptions";
import { javaThreads } from "./content/java/threads";
import { concurrency as pythonConcurrency } from "./content/python/concurrency";
import { functions } from "./content/common/functions";
import { listsDictionaries } from "./content/common/lists-and-dictionaries";
import { switchCase } from "./content/common/switch";
import { match } from "./content/common/match";
import { structsInterfaces } from "./content/go/structs-and-interfaces";
import { structsTraits } from "./content/rust/structs";
import { variables } from "./content/common/variables";
import { loops, javaLoops } from "./content/common/loops";
import { recursion } from "./content/common/recursion";
import { concurrency } from "./content/go/concurrency";
import { borrowing } from "./content/rust/borrowing";
import { oop } from "./content/java/oop";
import { conditions } from "./content/common/conditions";
export const LANGS = ["python", "go", "rust", "java"] as const;
export type Lang = (typeof LANGS)[number];
type Line = [code: string, explain: string];
export interface Topic {
  guide: Record<"category" | "tags" | "description" | "overview" | "rule" | "use" | "avoid" | "why" | "how" | "mistakes" | "uses", string>;
  id: string;
  title: string;
  realWorld: string;
  idea?: string;
  fixTask?: string;
  differences?: Partial<Record<Lang, string>>;
  guides?: Partial<Record<Lang, Topic["guide"]>>;
  code: Partial<Record<Lang, Line[]>>;
  bridge: string; // "I know Python, teach me Go"
  predict: { question: string; answer: string };
  fix: Partial<Record<Lang, string>>;
  expected: string;
}

export const lessonSources: Topic[] = [variables, loops, recursion, pythonConcurrency, concurrency, borrowing, oop, conditions,
  functions, listsDictionaries, match, switchCase, structsInterfaces, structsTraits,
  javaConstructors,
  javaEncapsulation,
  javaStatic,
  javaMethodOverloading,
  javaInheritance,
  javaMethodOverriding,
  javaPolymorphism,
  javaAbstraction,
  javaInterfaces,
  javaExceptions,
  javaThreads,
  pythonOop,
  pythonConstructors,
  pythonInheritance,
  pythonMethodOverriding,
  pythonPolymorphism,
  pythonModules,
  pythonExceptions,
  pythonGenerators,
  pythonDecorators,
  pythonThreads,
];

// Preserve the topic order and combined code used by comparison and old shares.
// Server-only challenge data must never be imported into this client-safe view.
export const TOPICS: Topic[] = [];
for (const source of lessonSources) {
  const index = TOPICS.findIndex(t => t.id === source.id);
  if (index === -1) TOPICS.push(source);
  else {
    const first = TOPICS[index];
    TOPICS[index] = {
      ...first,
      code: { ...first.code, ...source.code },
      fix: { ...first.fix, ...source.fix },
    };
  }
}

export const COMBINED = {
  needs: 4,
  task: "Read the number of items first, then one whole-number price per line. Add the prices. If the total is over 500, subtract one tenth of the total, dropping the remainder. Print only the final amount.",
};
export const findTopic = (id: string) => TOPICS.find((t) => t.id === id);
export const names = {java:"Java",go:"Go",python:"Python",rust:"Rust"};
export const languages=Object.keys(names) as Lang[];
export { javaLoops };
export function examples(topic:Topic,lang:Lang){
 return topic===loops && lang==="java"?javaLoops:[{title:topic.title,lines:topic.code[lang]!}];
}
