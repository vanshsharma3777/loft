import type { Lang } from "./content";
import type { run } from "./run";
import { checkBill, shopCode } from "./shop";

// Server only: holds solutions and hidden tests.
const report: Record<Lang, [before: string, inside: string, after: string]> = {
  python: ["passed = 0\n", "total += price\n    if price >= 40:\n        passed += 1", "if count > 0:\n    total //= count\nprint(total)\nprint(passed)"],
  go: ["passed := 0\n    ", "total += price\n        if price >= 40 { passed++ }", "if count > 0 { total /= count }\n    fmt.Println(total)\n    fmt.Println(passed)"],
  rust: ["let mut passed = 0;\n    ", "total += price;\n        if price >= 40 { passed += 1; }", "if count > 0 { total /= count as i64; }\n    println!(\"{}\", total);\n    println!(\"{}\", passed);"],
  cpp: ["int passed = 0;\n    ", "total += price;\n        if (price >= 40) passed++;", "if (count > 0) total /= count;\n    std::cout << total << \"\\n\" << passed << \"\\n\";"],
  java: ["int passed = 0;\n        ", "total += price;\n            if (price >= 40) passed++;", "if (count > 0) total /= count;\n        System.out.println(total);\n        System.out.println(passed);"],
};
const bank: Record<Lang, string> = {
  python: "if total + price >= 0:\n        total += price",
  go: "if total+price >= 0 { total += price }",
  rust: "if total + price >= 0 { total += price; }",
  java: "if (total + price >= 0) total += price;",
  cpp: "if (total + price >= 0) total += price;",
};
const add = /(#|\/\/) Add this price to total\./;
const after = /(#|\/\/) Apply the discount here\./;
const print = /\n *(print\(total\)|fmt\.Println\(total\)|println!\("\{\}", total\);|System\.out\.println\(total\);|std::cout << total << "\\n";)/;

export function exerciseCode(n: number, language: Lang, reveal = false) {
  if (n === 1) return shopCode(language, reveal);
  const starter = shopCode(language).replace(add, "$1 Handle this number.").replace(after, "$1 Finish the result here.");
  if (!reveal) return starter;
  const code = starter.replace(/(#|\/\/) Handle this number\./, n === 2 ? report[language][1] : bank[language]);
  if (n === 3) return code.replace(/\n *(#|\/\/) Finish the result here\./, "");
  const [before, , end] = report[language];
  return code.replace(/(total := 0|let mut total|long long total|long total|total = 0)/, before + "$1")
    .replace(print, "").replace(/(#|\/\/) Finish the result here\./, end);
}

const tests: Record<number, [stdin: string, expected: string][]> = {
  2: [["0", "0\n0"], ["3\n39\n40\n41", "40\n2"], ["2\n90\n95", "92\n2"], ["1\n10", "10\n0"]],
  3: [["0", "0"], ["3\n100\n-30\n-100", "70"], ["2\n-5\n20", "20"], ["3\n50\n-50\n-1", "0"]],
};

export async function checkExercise(n: number, language: Lang, code: string, execute: typeof run) {
  if (n === 1) return checkBill(language, code, execute);
  for (const [stdin, expected] of tests[n]) {
    const result = await execute(language, code, stdin + "\n");
    if (!result.ok || result.stdout.trim().replace(/\r/g, "") !== expected)
      return { passed: false, ok: result.ok, stdout: "", stderr: "", line: result.line,
        hint: result.ok ? "Check the empty case and the limits in the task." : "Your program stopped. Use Run to see the error." };
  }
  return { passed: true, ok: true, stdout: "All checks passed.", stderr: "", line: null, hint: null };
}
