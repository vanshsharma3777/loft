import { z } from "zod";
import type { Lang } from "./content";

// Wandbox: a free public compile service. No API key.
const API = "https://wandbox.org/api";
const TARGET: Record<Lang, { language: string; prefix: string }> = {
  python: { language: "Python", prefix: "cpython-3" },
  go: { language: "Go", prefix: "go-" },
  rust: { language: "Rust", prefix: "rust-" },
  java: { language: "Java", prefix: "openjdk" },
  cpp: { language: "C++", prefix: "gcc-" },
};

const HINTS: [RegExp, string][] = [
  [/cannot join thread before it is started/i, "You called join() before start(). Start the thread first."],
  [/NameError|cannot find symbol|undefined:|cannot find value/i, "Check the name in the error. Use the same spelling and capital letters as the line where you created it."],
  [/IndentationError/, "Line up the spaces under the if, loop or function. Indent the steps that belong inside it."],
  [/SyntaxError|expected .*found/i, "Check the marked line and the one before it for a missing colon, quote or closing bracket."],
  [/all goroutines are asleep/, "Deadlock: every goroutine is waiting and none can continue. Check who receives from each channel."],
  [/RecursionError|stack overflow|StackOverflowError/i, "Stack overflow: the function kept calling itself. Check your base case."],
  [/E0384/, "Rust variables are immutable by default. Add mut."],
  [/E0502|E0499/, "Finish changing the text before taking a reference with &. A reader still needs the old value."],
  [/E0382/, "This value was moved. Borrow it with & or clone it."],
  [/TypeError|cannot use .* as .* value|incompatible types/, "Type mismatch: a value has a different type than expected."],
];

export class RunnerUnavailable extends Error {
  constructor(message = "The code runner is unavailable. Please try again shortly.") {
    super(message);
  }
}

const listSchema = z.array(z.object({ name: z.string(), language: z.string() }));
const responseSchema = z.object({
  status: z.string().nullish(),
  signal: z.string().nullish(),
  compiler_error: z.string().nullish(),
  program_output: z.string().nullish(),
  program_error: z.string().nullish(),
});

let cache: z.infer<typeof listSchema> | undefined;

async function request(path: string, options: RequestInit) {
  const response = await fetch(API + path, { ...options, cache: "no-store" });
  if (!response.ok) {
    // Keep user code and input out of logs.
    console.warn("Wandbox request failed", path, response.status);
    if (response.status === 429) throw new RunnerUnavailable("The code runner is busy. Wait a minute and try again.");
    throw new RunnerUnavailable();
  }
  return response.json();
}

// Newest releases first. A few are tried because one compiler can be broken.
async function compilers(language: Lang) {
  cache ??= listSchema.parse(await request("/list.json", { signal: AbortSignal.timeout(10_000) }));
  const { language: name, prefix } = TARGET[language];
  const found = cache.filter(c => c.language === name && c.name.startsWith(prefix) && !c.name.includes("head"))
    .map(c => c.name)
    .sort((a, b) => b.localeCompare(a, undefined, { numeric: true }))
    .slice(0, 3);
  if (!found.length) throw new RunnerUnavailable();
  return found;
}

async function submit(language: Lang, code: string, stdin: string) {
  // Wandbox saves Java as prog.java, so a public class named Main will not compile.
  const source = language === "java" ? code.replace(/public\s+class\s+Main\b/, "class Main") : code;
  const signal = AbortSignal.timeout(45_000);
  let failure: unknown = new RunnerUnavailable();
  for (const compiler of await compilers(language)) {
    try {
      const result = responseSchema.parse(await request("/compile.json", {
        method: "POST", signal, headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ compiler, code: source, stdin }),
      }));
      if (result.status == null && !result.signal) throw new RunnerUnavailable();
      return result;
    } catch (error) {
      failure = error;
      console.warn("Wandbox compiler failed", compiler);
    }
  }
  throw failure;
}

export async function run(language: Lang, code: string, stdin = "") {
  try {
    const result = await submit(language, code, stdin);
    const ok = result.status === "0" && !result.signal;
    const stdout = result.program_output ?? "";
    const stderr = ok ? result.program_error ?? ""
      : [result.compiler_error, result.program_error, result.signal].filter(Boolean).join("\n");
    const line = stderr.match(/\bprog\.(?:go|rs|java|cc|cpp):(\d+)/)?.[1]
      ?? [...stderr.matchAll(/prog\.py", line (\d+)/g)].pop()?.[1];
    const hint = ok ? null : result.signal ? "Your program was stopped. Check for a loop that never ends."
      : HINTS.find(([re]) => re.test(stderr))?.[1]
        ?? (stderr.split("\n").find(s => /error|exception/i.test(s))?.slice(0, 180)
          || "Check that your program starts and prints a value.");
    return { ok, stdout, stderr, line: line ? Number(line) : null, hint };
  } catch (error) {
    if (error instanceof RunnerUnavailable) throw error;
    console.warn("Wandbox execution failed", error instanceof Error ? error.name : "Unknown error");
    throw new RunnerUnavailable();
  }
}
