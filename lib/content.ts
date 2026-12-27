import { functions } from "./content/functions";
import { listsDictionaries } from "./content/listsDictionaries";
import { switchCase } from "./content/switch";
import { match } from "./content/match";
import { structsInterfaces } from "./content/structsInterfaces";
import { structsTraits } from "./content/structsTraits";
import { variables } from "./content/variables";
import { loops, javaLoops } from "./content/loops";
import { recursion } from "./content/recursion";
import { concurrency } from "./content/concurrency";
import { borrowing } from "./content/borrowing";
import { oop } from "./content/oop";
import { conditions } from "./content/conditions";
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

export const TOPICS: Topic[] = [variables, loops, recursion, concurrency, borrowing, oop, conditions,
  functions, listsDictionaries, match, switchCase, structsInterfaces, structsTraits];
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
