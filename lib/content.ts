import { goVariables } from "./content/common/variables";
import { goStrings } from "./content/common/strings";
import { goConditions } from "./content/common/conditions";
import { goSwitch } from "./content/common/switch";
import { goLoops } from "./content/common/loops";
import { goFunctions } from "./content/common/functions";
import { goRecursion } from "./content/common/recursion";
import { goListsAndDictionaries } from "./content/common/lists-and-dictionaries";
import { goPointers } from "./content/go/pointers";
import { goMethods } from "./content/go/methods";
import { goEmbedding } from "./content/go/embedding";
import { goGenerics } from "./content/common/generics";
import { goErrors } from "./content/go/errors";
import { goDefer } from "./content/go/defer";
import { goPanicAndRecover } from "./content/go/panic-and-recover";
import { goMutexAndWaitgroup } from "./content/go/mutex-and-waitgroup";
import { goSelect } from "./content/go/select";
import { goContext } from "./content/go/context";
import { goPackages } from "./content/go/packages";
import { goTesting } from "./content/go/testing";
import { pythonTuplesAndSets } from "./content/python/tuples-and-sets";
import { pythonModules } from "./content/common/modules";
import { pythonExceptions } from "./content/python/exceptions";
import { pythonFiles } from "./content/python/files";
import { pythonOop } from "./content/python/oop";
import { pythonConstructors } from "./content/python/constructors";
import { pythonEncapsulation } from "./content/python/encapsulation";
import { pythonInheritance } from "./content/python/inheritance";
import { pythonMethodOverriding } from "./content/python/method-overriding";
import { pythonPolymorphism } from "./content/python/polymorphism";
import { pythonAbstraction } from "./content/python/abstraction";
import { pythonComprehensions } from "./content/python/comprehensions";
import { pythonClosures } from "./content/common/closures";
import { pythonDecorators } from "./content/python/decorators";
import { pythonGenerators } from "./content/python/generators";
import { pythonContextManagers } from "./content/python/context-managers";
import { pythonThreads } from "./content/python/threads";
import { pythonAsync } from "./content/python/async";
import { pythonConcurrency } from "./content/python/concurrency";
import { strings } from "./content/common/strings";
import { arrays } from "./content/java/arrays";
import { enums } from "./content/common/enums";
import { records } from "./content/java/records";
import { generics } from "./content/common/generics";
import { lambdas } from "./content/java/lambdas";
import { streams } from "./content/java/streams";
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
import { constructors } from "./content/java/constructors";
import { encapsulation } from "./content/java/encapsulation";
import { staticMembers } from "./content/java/static";
import { methodOverloading } from "./content/java/method-overloading";
import { inheritance } from "./content/java/inheritance";
import { methodOverriding } from "./content/java/method-overriding";
import { polymorphism } from "./content/java/polymorphism";
import { abstraction } from "./content/java/abstraction";
import { interfaces } from "./content/java/interfaces";
import { exceptions } from "./content/java/exceptions";
import { threads } from "./content/java/threads";
import { conditions } from "./content/common/conditions";
export const LANGS = ["python", "go", "rust", "java", "cpp"] as const;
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

import { rustTrack } from "./content/rust/track";

import { cppTrack } from "./content/cpp/track";

export const lessonSources: Topic[] = [variables, loops, recursion, concurrency, borrowing, oop, conditions,
  functions, listsDictionaries, match, switchCase, structsInterfaces, structsTraits,
  constructors, encapsulation, staticMembers, methodOverloading, inheritance,
  methodOverriding, polymorphism, abstraction, interfaces, exceptions, threads,
  strings, arrays, enums, records, generics, lambdas, streams,
  pythonTuplesAndSets, pythonModules, pythonExceptions, pythonFiles,
  pythonOop, pythonConstructors, pythonEncapsulation, pythonInheritance,
  pythonMethodOverriding, pythonPolymorphism, pythonAbstraction, pythonComprehensions,
  pythonClosures, pythonDecorators, pythonGenerators, pythonContextManagers,
  pythonThreads, pythonAsync, pythonConcurrency,
  goVariables, goStrings, goConditions, goSwitch,
  goLoops, goFunctions, goRecursion, goListsAndDictionaries,
  goPointers, goMethods, goEmbedding, goGenerics,
  goErrors, goDefer, goPanicAndRecover, goMutexAndWaitgroup,
  goSelect, goContext, goPackages, goTesting, ...rustTrack, ...cppTrack];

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
export const names = {cpp:"C++",java:"Java",go:"Go",python:"Python",rust:"Rust"};
export const languages=Object.keys(names) as Lang[];
export { javaLoops };
export function examples(topic:Topic,lang:Lang){
 return topic.id === loops.id && lang==="java"?javaLoops:[{title:topic.title,lines:topic.code[lang]!}];
}
