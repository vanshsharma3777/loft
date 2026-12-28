import type { Topic } from "../../content";

export const goPackages: Topic = {
  guide: {
    category: "Projects",
    tags: "Packages,Go",
    description: "A shop receives a product code with spaces and mixed case. How can it reuse existing text tools?",
    overview: "A package groups related Go code. An import lets your file use another package by name.",
    rule: "Use a dot to reach an exported name, which starts with a capital letter and is visible outside its package.",
    use: "Reuse a standard tool for a common task.",
    avoid: "Leave unused imports out because Go rejects them.",
    why: "A standard tool already handles many kinds of space.",
    how: "Trim the outside spaces, change the letters and print the code.",
    mistakes: "Changing the case of a name changes which name Go looks for. Use TrimSpace exactly as written.",
    uses: "A warehouse can clean scanned labels before checking stock.",
  },
  id: "packages",
  title: "Packages",
  realWorld: "A shop receives a product code with spaces and mixed case. How can it reuse existing text tools?",
  idea: "Use a dot to reach an exported name, which starts with a capital letter and is visible outside its package.",
  bridge: "Go imports packages much like Python imports modules. Go checks for unused imports.",
  predict: { question: "Which product code appears?", answer: "AB7" },
  expected: "AB7",
  code: {
    go: [
      ["package main", "A package groups Go code. The name main marks a program you can run."],
      ["import \"fmt\"", "Import makes another package available. The fmt package has tools for printing."],
      ["import \"strings\"", "Load the standard text tools. The package name is strings."],
      ["func main() {", "The word func defines a function, a named group of steps. Go starts in main and the brace opens its steps."],
      ["\traw := \" ab7 \"", "Save the code as received. The spaces inside the quotes are part of it."],
      ["\tclean := strings.TrimSpace(raw)", "Call TrimSpace from strings. It removes space at both ends."],
      ["\tcode := strings.ToUpper(clean)", "Turn letters into capitals. The digit stays the same."],
      ["\tfmt.Println(code)", "Use the fmt package to print the cleaned code. Both imports now have a job."],
      ["}", "Close the main function. The program ends when main returns."],
    ],
  },
  fix: { go: "package main\nimport \"fmt\"\nimport \"math\"\nfunc main() {\n\tfmt.Println(Sqrt(81))\n}" },
};
