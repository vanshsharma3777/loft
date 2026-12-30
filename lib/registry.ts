import goPointers from "./challenges/go/pointers";
import goMethods from "./challenges/go/methods";
import goEmbedding from "./challenges/go/embedding";
import goErrors from "./challenges/go/errors";
import goDefer from "./challenges/go/defer";
import goPanicAndRecover from "./challenges/go/panic-and-recover";
import goMutexAndWaitgroup from "./challenges/go/mutex-and-waitgroup";
import goSelect from "./challenges/go/select";
import goContext from "./challenges/go/context";
import goPackages from "./challenges/go/packages";
import goTesting from "./challenges/go/testing";
import pythonTuplesAndSets from "./challenges/python/tuples-and-sets";
import pythonFiles from "./challenges/python/files";
import pythonEncapsulation from "./challenges/python/encapsulation";
import pythonAbstraction from "./challenges/python/abstraction";
import pythonComprehensions from "./challenges/python/comprehensions";
import pythonClosures from "./challenges/python/closures";
import pythonContextManagers from "./challenges/python/context-managers";
import pythonAsync from "./challenges/python/async";
import commonStrings from "./challenges/common/strings";
import javaArrays from "./challenges/java/arrays";
import commonEnums from "./challenges/common/enums";
import javaRecords from "./challenges/java/records";
import commonGenerics from "./challenges/common/generics";
import javaLambdas from "./challenges/java/lambdas";
import javaStreams from "./challenges/java/streams";
import pythonConstructors from "./challenges/python/constructors";
import pythonInheritance from "./challenges/python/inheritance";
import pythonMethodOverriding from "./challenges/python/method-overriding";
import pythonPolymorphism from "./challenges/python/polymorphism";
import pythonModules from "./challenges/python/modules";
import pythonExceptions from "./challenges/python/exceptions";
import pythonGenerators from "./challenges/python/generators";
import pythonDecorators from "./challenges/python/decorators";
import pythonThreads from "./challenges/python/threads";
import javaConstructors from "./challenges/java/constructors";
import javaEncapsulation from "./challenges/java/encapsulation";
import javaStatic from "./challenges/java/static";
import javaMethodOverloading from "./challenges/java/method-overloading";
import javaInheritance from "./challenges/java/inheritance";
import javaMethodOverriding from "./challenges/java/method-overriding";
import javaPolymorphism from "./challenges/java/polymorphism";
import javaAbstraction from "./challenges/java/abstraction";
import javaInterfaces from "./challenges/java/interfaces";
import javaExceptions from "./challenges/java/exceptions";
import javaThreads from "./challenges/java/threads";
import { LANGS, lessonSources, type Lang, type Topic } from "./content";
import type { Challenge } from "./challenges/define";
import commonFunctions from "./challenges/common/functions";
import commonListsAndDictionaries from "./challenges/common/lists-and-dictionaries";
import commonSwitch from "./challenges/common/switch";
import commonMatch from "./challenges/common/match";
import rustStructs from "./challenges/rust/structs";
import goStructsAndInterfaces from "./challenges/go/structs-and-interfaces";
import commonVariables from "./challenges/common/variables";
import commonConditions from "./challenges/common/conditions";
import commonLoops from "./challenges/common/loops";
import commonRecursion from "./challenges/common/recursion";
import pythonConcurrency from "./challenges/python/concurrency";
import goConcurrency from "./challenges/go/concurrency";
import rustConcurrency from "./challenges/rust/concurrency";
import javaConcurrency from "./challenges/java/concurrency";
import pythonBorrowing from "./challenges/python/borrowing";
import goBorrowing from "./challenges/go/borrowing";
import rustBorrowing from "./challenges/rust/borrowing";
import javaBorrowing from "./challenges/java/borrowing";
import pythonOop from "./challenges/python/oop";
import goOop from "./challenges/go/oop";
import { rustChallenges } from "./challenges/rust/track";
import { cppChallenges } from "./challenges/cpp/track";
import rustOop from "./challenges/rust/oop";
import javaOop from "./challenges/java/oop";

// Server only. Some legacy challenges have no published lesson yet.
type Entry = { lesson?: Topic; challenge?: Challenge };
const registry: Record<Lang, Map<string, Entry>> = {
  python: new Map(), java: new Map(), go: new Map(), rust: new Map(), cpp: new Map(),
};

for (const lesson of lessonSources) {
  for (const lang of LANGS) {
    if (!lesson.code[lang]?.length) continue;
    if (registry[lang].has(lesson.id)) throw Error("Duplicate lesson: " + lang + "/" + lesson.id);
    registry[lang].set(lesson.id, { lesson });
  }
}

function register(lang: Lang, id: string, challenge: Challenge) {
  const entry = registry[lang].get(id);
  if (entry?.challenge) throw Error("Duplicate challenge: " + lang + "/" + id);
  registry[lang].set(id, { ...entry, challenge });
}

function registerCommon(id: string, build: (lang: Lang) => Challenge | undefined) {
  for (const lang of LANGS) {
    const task = build(lang);
    if (task) register(lang, id, task);
  }
}

register("python", "tuples-and-sets", pythonTuplesAndSets);
register("python", "files", pythonFiles);
register("python", "encapsulation", pythonEncapsulation);
register("python", "abstraction", pythonAbstraction);
register("python", "comprehensions", pythonComprehensions);
register("python", "closures", pythonClosures);
register("python", "context-managers", pythonContextManagers);
register("python", "async", pythonAsync);
register("go", "pointers", goPointers);
register("go", "methods", goMethods);
register("go", "embedding", goEmbedding);
register("go", "errors", goErrors);
register("go", "defer", goDefer);
register("go", "panic-and-recover", goPanicAndRecover);
register("go", "mutex-and-waitgroup", goMutexAndWaitgroup);
register("go", "select", goSelect);
register("go", "context", goContext);
register("go", "packages", goPackages);
register("go", "testing", goTesting);
registerCommon("strings", commonStrings);
register("java", "arrays", javaArrays);
registerCommon("enums", commonEnums);
register("java", "records", javaRecords);
registerCommon("generics", commonGenerics);
register("java", "lambdas", javaLambdas);
register("java", "streams", javaStreams);
registerCommon("functions", commonFunctions);
registerCommon("lists-and-dictionaries", commonListsAndDictionaries);
registerCommon("switch", commonSwitch);
registerCommon("match", commonMatch);
register("rust", "structs", rustStructs);
register("go", "structs-and-interfaces", goStructsAndInterfaces);
registerCommon("variables", commonVariables);
registerCommon("conditions", commonConditions);
registerCommon("loops", commonLoops);
registerCommon("recursion", commonRecursion);
register("python", "concurrency", pythonConcurrency);
register("go", "concurrency", goConcurrency);
register("rust", "concurrency", rustConcurrency);
register("java", "concurrency", javaConcurrency);
register("python", "borrowing", pythonBorrowing);
register("go", "borrowing", goBorrowing);
register("rust", "borrowing", rustBorrowing);
register("java", "borrowing", javaBorrowing);
register("python", "oop", pythonOop);
register("python", "constructors", pythonConstructors);
register("python", "inheritance", pythonInheritance);
register("python", "method-overriding", pythonMethodOverriding);
register("python", "polymorphism", pythonPolymorphism);
register("python", "modules", pythonModules);
register("python", "exceptions", pythonExceptions);
register("python", "generators", pythonGenerators);
register("python", "decorators", pythonDecorators);
register("python", "threads", pythonThreads);
register("go", "oop", goOop);
register("rust", "oop", rustOop);
for (const { id, ...task } of cppChallenges) register("cpp", id, task);
for (const { id, ...task } of rustChallenges) register("rust", id, task);
register("java", "oop", javaOop);
register("java", "constructors", javaConstructors);
register("java", "encapsulation", javaEncapsulation);
register("java", "static", javaStatic);
register("java", "method-overloading", javaMethodOverloading);
register("java", "inheritance", javaInheritance);
register("java", "method-overriding", javaMethodOverriding);
register("java", "polymorphism", javaPolymorphism);
register("java", "abstraction", javaAbstraction);
register("java", "interfaces", javaInterfaces);
register("java", "exceptions", javaExceptions);
register("java", "threads", javaThreads);

export function lessonFor(lang: Lang, id: string) {
  return registry[lang].get(id)?.lesson;
}

export function getChallenge(id: string, lang: Lang) {
  return registry[lang].get(id)?.challenge;
}
