import { names, type Lang } from "../content";
import { lessonFor } from "../registry";
import type { Study, Snippet } from "./study";

const syntax = {
  python: {
    declaration: "def",
    type: "No type written",
    whyType: "Python uses the value passed in to determine its type at runtime.",
    stop: "Python uses a colon to start the action after the test.",
    whyStop: "The colon separates the condition from the code that runs when it is true.",
    print: "print",
    whyPrint: "Python’s built-in print accepts the answer directly.",
  },
  go: {
    declaration: "func",
    type: "int",
    whyType: "Go puts the type after the name. Its int can also hold negative numbers.",
    stop: "Go puts the action in braces without a written semicolon.",
    whyStop: "Go lets you leave out the semicolon before a closing brace.",
    print: "fmt.Println",
    whyPrint: "Go imports fmt to use its Println function.",
  },
  rust: {
    declaration: "fn",
    type: "u64",
    whyType: "Rust uses a colon for the input and an arrow for the result. This example uses u64 for non-negative whole numbers.",
    stop: "Rust puts the action in braces and writes a semicolon after 1.",
    whyStop: "The braces group the action. The semicolon ends the early return statement.",
    print: "println!",
    whyPrint: "Rust’s {} marks where the answer goes in the printed text.",
  },
  java: {
    declaration: "static int",
    type: "int",
    whyType: "Java puts int before the input name and before the method name. This type also allows negative numbers.",
    stop: "Java puts the test in parentheses and ends the return with a semicolon.",
    whyStop: "Java requires parentheses around the test. One return statement can follow without braces.",
    print: "System.out.println",
    whyPrint: "Java sends the answer to System.out, the program’s usual text output.",
  },
};

function example(lang: Lang) {
  const lines = lessonFor(lang, "recursion")!.code[lang]!;
  const extract = (pattern: RegExp) => {
    for (const [line] of lines) {
      const match = line.match(pattern);
      if (match) return match[0];
    }
    throw new Error("Missing recursion snippet for " + lang + ": " + pattern);
  };
  const declaration = extract(/(?:fn|func|def|static int) fact\(.+/);
  const product = extract(/(?:return )?n \* fact\(n\s*-\s*1\);?/);
  return {
    lang, lines, ...syntax[lang as Exclude<Lang, "cpp">], declarationLine: declaration,
    types: extract(/fact\(n(?:: u64| int)?\)(?: -> u64| int)?|int fact\(int n\)/),
    base: extract(/if .+return 1.*/),
    call: extract(/fact\(n\s*-\s*1\)/),
    product,
    output: extract(/(?:print|fmt\.Println|System\.out\.println|println!)\(.*fact\(4\)\);?/),
  };
}

export function recursionStudy(left: Lang, right: Lang): Study {
  const a = example(left), b = example(right);
  const pair = [a, b] as const;
  const includes = (lang: Lang) => left === lang || right === lang;
  const sides = (snippet: (item: typeof a) => Snippet): [Snippet, Snippet] => [snippet(a), snippet(b)];
  const other = left === "rust" ? right : left;
  const bothTyped = !includes("python");
  const spacing = a.call !== b.call;
  const java = includes("java");
  const rust = includes("rust");
  function stopMarks(lang: Lang) {
    if (lang === "python") return [":"];
    if (lang === "java") return ["(", ")", ";"];
    if (rust && includes("go")) return lang === "rust" ? [";"] : [];
    return lang === "go" ? ["{", "}"] : ["{", "}", ";"];
  }
  function productMarks(lang: Lang) {
    if (rust) return lang === "rust" ? [] : ["return"];
    if (java) return lang === "java" ? [";"] : [];
    return [lang === "go" ? "n-1" : "n - 1"];
  }
  const ending = (lang: Lang) => lang === "rust" ? "Final expression" : "return";
  return {
    languages: [left, right],
    code: [a.lines, b.lines],
    steps: [
      {
        title: "Declaring a function",
        snippets: sides(x => ({ code: x.declarationLine, mark: [x.declaration] })),
        difference: pair.map(x => names[x.lang] + " starts with " + x.declaration + ".").join(" "),
        why: java
          ? "In Java, fact belongs to Main. The word static lets main call it without creating an object. The other example defines a function directly."
          : "Each language has a keyword that tells it where a function begins.",
        same: "Both define a function called fact. It takes one input named n.",
      },
      {
        title: "Understanding types",
        snippets: sides(x => ({ code: x.types, mark: x.lang === "rust" ? [": u64", "-> u64"] : x.lang === "python" ? [] : ["int"] })),
        difference: pair.map(x => x.lang === "python" ? "Python leaves the types out here." :
          names[x.lang] + " uses " + x.type + " for both the input and the result.").join(" "),
        why: a.whyType + " " + b.whyType,
        same: bothTyped ? "Both declare the input and result types. The number 4 fits both." :
          "Both examples pass in a whole number and get a whole number back.",
      },
      {
        title: "Knowing when to stop",
        snippets: sides(x => ({ code: x.base, mark: stopMarks(x.lang) })),
        difference: a.stop + " " + b.stop,
        why: rust && includes("go") ? syntax.go.whyStop : a.whyStop + " " + b.whyStop,
        same: "When n is 1 or less, both return 1 immediately. This stopping rule is the base case.",
      },
      {
        title: "Calling the function again",
        snippets: sides(x => ({ code: x.call, mark: spacing ? [x.lang === "go" ? "n-1" : "n - 1"] : [] })),
        difference: spacing ? "Only the spacing around the minus sign differs." : "Nothing changes here. Both calls are written the same way.",
        why: spacing ? "Spaces around the minus sign do not change the calculation." :
          "Both put the smaller input inside the parentheses after the function name.",
        same: "Each call subtracts one from n. The next call gets closer to the stopping rule.",
        trace: "fact(4) → fact(3) → fact(2) → fact(1)",
      },
      {
        title: "Returning the answer",
        snippets: sides(x => ({ code: x.product, mark: productMarks(x.lang) })),
        difference: rust ? names[other] + " writes return. Rust leaves it out here." :
          java ? "Both use return. Java also writes a semicolon at the end." : "Both use return. Only the spacing differs.",
        why: rust ? "Rust can use the last expression as the answer when it has no trailing semicolon. " + names[other] + " uses a return statement here." :
          java ? "The semicolon ends Java’s return statement. The other example ends the line without writing one." :
          "The return statement sends the result back to the caller. Spaces around the minus sign do not affect the answer.",
        same: "Both multiply n by the answer from the smaller call. The answers travel back in reverse order.",
        trace: "1 → 2 × 1 = 2 → 3 × 2 = 6 → 4 × 6 = 24",
      },
      {
        title: "Printing the result",
        snippets: sides(x => ({ code: x.output, mark: x.lang === "rust" ? [x.print, '"{}"'] : [x.print] })),
        difference: pair.map(x => names[x.lang] + " uses " + x.print + ".").join(" "),
        why: a.whyPrint + " " + b.whyPrint,
        same: "Both call fact(4) and print the answer to 4 × 3 × 2 × 1.",
        trace: "Output: 24",
      },
    ],
    summary: [
      ["Declaration", a.declaration, b.declaration],
      ["Types", a.types, b.types],
      ["Stop when", "n <= 1", "n <= 1"],
      ["Final result", ending(left), ending(right)],
      ["Print", a.print, b.print],
      ["Output", "24", "24"],
    ],
  };
}
