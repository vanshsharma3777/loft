import type { Lang } from "./content";

const API = "https://wandbox.org/api";
const NAME: Record<Lang, string> = { python: "Python", go: "Go", rust: "Rust", java: "Java" };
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
type Compiler = { name: string; language: string };
let cache: Compiler[] | null = null;

async function compilerFor(language: Lang) {
  if (!cache) {
    const res = await fetch(`${API}/list.json`, { signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(`Wandbox returned ${res.status}`);
    cache = (await res.json()) as Compiler[];
  }
  const found = cache.find((c) => c.language === NAME[language] && !c.name.includes("head")
    && (language !== "python" || c.name.startsWith("cpython-3")));
  if (!found) throw new Error(`No compiler for ${language}`);
  return found.name;
}

export async function run(language: Lang, code: string, stdin = "") {
  // Wandbox saves Java as prog.java, so a public class named Main will not compile.
  const source = language === "java" ? code.replace(/public\s+class\s+Main\b/, "class Main") : code;
  const res = await fetch(`${API}/compile.json`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ compiler: await compilerFor(language), code: source, stdin }),
    signal: AbortSignal.timeout(30_000),
  });
  if (!res.ok) throw new Error(`Wandbox returned ${res.status}`);
  const d = await res.json();
  if (d.status == null && !d.signal) throw Error("Missing runner status");
  const ok = d.status === "0" && !d.signal;
  const stderr: string = ok ? (d.program_error ?? "") : [d.compiler_error, d.program_error].filter(Boolean).join("\n");
  const line = stderr.match(/prog\.(?:go|rs|java):(\d+)/)?.[1]
    ?? [...stderr.matchAll(/prog\.py", line (\d+)/g)].pop()?.[1];
  const hint = ok ? null : HINTS.find(([re]) => re.test(stderr))?.[1]
    ?? (d.signal ? "Stopped: it ran too long or used too much memory." : stderr.split("\n").find((s: string) => /error|exception/i.test(s))?.slice(0, 180) || "Check that your program starts and prints a value.");
  return { ok, stdout: (d.program_output ?? "") as string, stderr, line: line ? Number(line) : null, hint };
}
