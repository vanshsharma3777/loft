import { setTimeout as delay } from "node:timers/promises";
import { z } from "zod";
import type { Lang } from "./content";

// Judge0 CE preview IDs from /languages. No API key or paid provider fallback.
const API = "https://ce.judge0.com/submissions";
const LANGUAGE_ID: Record<Lang, number> = {
  python: 109, // Python 3.13
  go: 107, // Go 1.23
  rust: 108, // Rust 1.85
  java: 91, // JDK 17
  cpp: 105, // C++ (GCC 14)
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
  constructor(message = "Judge0 is unavailable. Please try again shortly.") {
    super(message);
  }
}

const responseSchema = z.object({
  token: z.string().uuid().optional(),
  status: z.object({ id: z.number().int(), description: z.string() }).optional(),
  stdout: z.string().nullish(),
  stderr: z.string().nullish(),
  compile_output: z.string().nullish(),
  message: z.string().nullish(),
});

function decode(value?: string | null) {
  return value ? Buffer.from(value, "base64").toString("utf8") : "";
}

async function request(url: string, options: RequestInit) {
  const response = await fetch(url, { ...options, cache: "no-store" });
  if (!response.ok) {
    // Keep user code, inputs and submission tokens out of logs.
    console.warn("Judge0 request failed", options.method ?? "GET", response.status);
    if (response.status === 429 || response.status === 503)
      throw new RunnerUnavailable("Judge0 is busy. Wait a minute and try again.");
    throw new RunnerUnavailable();
  }
  return responseSchema.parse(await response.json());
}

async function submit(language: Lang, code: string, stdin: string) {
  const signal = AbortSignal.timeout(30_000);
  let result = await request(API + "?base64_encoded=true&wait=true", {
    method: "POST", signal, headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      language_id: LANGUAGE_ID[language],
      source_code: Buffer.from(code).toString("base64"),
      stdin: Buffer.from(stdin).toString("base64"),
    }),
  });
  // A busy server can return a token before execution finishes. Never resubmit the code.
  const token = result.token;
  for (let poll = 0; !result.status || result.status.id < 3; poll++) {
    if (!token || poll >= 16) throw new RunnerUnavailable();
    await delay(Math.min(400 * (poll + 1), 1500), undefined, { signal });
    result = await request(API + "/" + token + "?base64_encoded=true", { signal });
  }
  const { id, description } = result.status;
  if (id === 13 || id > 14) throw new RunnerUnavailable();
  const ok = id === 3;
  const stdout = decode(result.stdout);
  const diagnostics = [decode(result.compile_output), decode(result.stderr), decode(result.message)]
    .filter(Boolean).join("\n");
  const stderr = ok ? decode(result.stderr) : diagnostics || description;
  const line = stderr.match(/\b(?:main|prog|source)\.(?:go|rs|java|cpp):(\d+)/i)?.[1]
    ?? [...stderr.matchAll(/\.py", line (\d+)/g)].pop()?.[1];
  const hint = ok ? null : id === 5 ? "Your program took too long. Check for a loop that never ends."
    : HINTS.find(([re]) => re.test(stderr))?.[1]
      ?? (stderr.split("\n").find(s => /error|exception/i.test(s))?.slice(0, 180)
        || "Check that your program starts and prints a value.");
  return { ok, stdout, stderr, line: line ? Number(line) : null, hint };
}

export async function run(language: Lang, code: string, stdin = "") {
  try {
    return await submit(language, code, stdin);
  } catch (error) {
    if (error instanceof RunnerUnavailable) throw error;
    console.warn("Judge0 execution failed", error instanceof Error ? error.name : "Unknown error");
    throw new RunnerUnavailable();
  }
}
