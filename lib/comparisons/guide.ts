import type { Lang } from "../content";
import type { ComparisonTopic } from "../content/common/comparisons";

// Captured from the full lesson programs, including every Java print statement.
export const outputs: Record<ComparisonTopic, Record<Exclude<Lang, "cpp">, string> & { cpp?: string }> = {
  variables: { python: "80", go: "80", rust: "80", java: "80" },
  loops: { python: "6", go: "6", rust: "6", java: "6" },
  functions: {
    python: "30", go: "Sum: 30", rust: "Sum: 30",
    java: "Sum: 30\nDecimal Sum: 6.0\nProduct: 20\nTotal: 60\nDifference: 15",
  },
  recursion: { python: "24", go: "24", rust: "24", java: "24" },
};

export function outputNote(topic: ComparisonTopic, shown: Lang[]) {
  if (topic !== "functions") return "Every version prints " + outputs[topic].python + " because the inputs and calculation are the same.";
  const has = (lang: Lang) => shown.includes(lang);
  return (has("python") ? "Python prints 30 alone. The other versions add a “Sum:” label." :
    "The first line shows the same sum of 10 and 20.") +
    (has("java") ? " Java also adds decimals, multiplies, totals three numbers and subtracts." : "");
}

export const notes = {
  python: {
    type: "A name can hold different kinds of values.",
    syntax: "A colon starts a group of steps. Spaces show which lines belong to it.",
    errors: "A bad mix of values can fail when the line runs.",
    loops: "range(1, 4) stops before 4.",
    variables: "Use = to give a name its first value.",
    functions: "Use def and write return to send back the answer.",
    recursion: "Use return even on the last line of the function.",
  },
  go: {
    type: "Go works out the type with :=. Function inputs have written types.",
    syntax: "Braces group steps. Put the opening brace on the same line.",
    errors: "Go stops the build if a local variable goes unused.",
    loops: "The test i <= 3 includes 3. The two plus signs add one.",
    variables: "Use := for new names and = to change existing ones.",
    functions: "Write a int, with the type after the input name.",
    recursion: "Write return before the multiplication.",
  },
  rust: {
    type: "Rust can work out a local value’s type. A function states its input types.",
    syntax: "Braces group steps. A final value without a semicolon can be the answer.",
    errors: "Rust stops the build if you change a fixed value.",
    loops: "The equals sign in 1..=3 includes 3. Use mut for total.",
    variables: "Use let for a new name. Add mut if it must change.",
    functions: "Write -> i32 for the answer. Leave the semicolon off a + b.",
    recursion: "Use u64 for this count. The last product has no semicolon.",
  },
  java: {
    type: "int holds whole numbers. double can hold decimals.",
    syntax: "Methods belong to a class. End statements with a semicolon.",
    errors: "Java checks that values fit their types before running.",
    loops: "Put the start, test and update inside parentheses.",
    variables: "Write int before each name in this example.",
    functions: "Use static here so main can call add without making an object.",
    recursion: "Write return before the product and end it with a semicolon.",
  },
};

const pitfalls: Record<ComparisonTopic, Record<Exclude<Lang, "cpp">, string> & { cpp?: string }> = {
  variables: {
    python: "Writing int price here fails. Use price = 40.",
    go: "Using = alone needs an existing name. Use price := 40 to create it.",
    rust: "Leaving out let makes Rust look for an existing name. Start with let price.",
    java: "A new name needs a type here. Start with int price.",
  },
  loops: {
    python: "Stopping at 3 skips the last turn. Use range(1, 4).",
    go: "Using i < 3 skips 3. Use i <= 3.",
    rust: "The range 1..3 skips 3. Use 1..=3.",
    java: "Using i < 3 skips 3. Use i <= 3.",
  },
  functions: {
    python: "Printing the sum does not send it back to the caller. Use return.",
    go: "Leaving out the type after the inputs means the function cannot return a sum. Add int.",
    rust: "A semicolon after a + b discards the answer. Leave it off.",
    java: "Without static, main needs an object to call add. Keep static here.",
  },
  recursion: {
    python: "Calling the function again without returning the product loses the answer. Use return.",
    go: "An unused product does not go back to the caller. Write return before it.",
    rust: "A semicolon after the final product discards it. Leave it off.",
    java: "A call on its own loses the result. Return the whole product.",
  },
};

export function transferTip(topic: ComparisonTopic, from: Lang, target: Lang) {
  const to = target as Exclude<Lang, "cpp">; // C++ is not offered for comparison yet
  if (topic === "loops" && from === "python") return "Do not copy Python’s stop value 4. " + notes[to].loops;
  if (topic === "loops" && to === "python") return "Using 3 as the stop would skip the last turn. " + notes.python.loops;
  if (topic === "variables" && from === "go") return "Do not use := here. " + notes[to].variables;
  if ((topic === "functions" || topic === "recursion") && from === "rust")
    return "A final calculation alone will not return the answer. " + notes[to][topic];
  if (topic === "functions" && from === "java" && to === "go")
    return "Writing int a reverses the order. " + notes.go.functions;
  return pitfalls[topic][to];
}
