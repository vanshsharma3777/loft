import type { Topic } from "../../content";

export const goPointers: Topic = {
  guide: {
    category: "Types",
    tags: "Pointers,Go",
    description: "A desk sells one of three tickets. How can a function change the count at the desk?",
    overview: "A pointer holds the address of a value, which tells Go where that value lives.",
    rule: "Use & to get an address and * to reach the value there.",
    use: "Let a helper update an existing count.",
    avoid: "Return a new number when the caller needs the old one too.",
    why: "Changing a copy would leave the desk showing the old count.",
    how: "Pass the address of the count and subtract one there.",
    mistakes: "A nil pointer points nowhere. Check it before reading through it.",
    uses: "A scanner can update a shared stock count.",
  },
  id: "pointers",
  title: "Pointers",
  realWorld: "A desk sells one of three tickets. How can a function change the count at the desk?",
  idea: "Use & to get an address and * to reach the value there.",
  bridge: "Go copies a number when you pass it to a function. Passing its address lets the function change the original.",
  predict: { question: "How many tickets remain?", answer: "2" },
  expected: "2",
  code: {
    go: [
      ["package main", "A package groups Go code. The name main marks a program you can run."],
      ["import \"fmt\"", "Import makes another package available. The fmt package has tools for printing."],
      ["func sell(left *int) {", "The input is a pointer to a whole number. It tells sell where to find the count."],
      ["\t*left = *left - 1", "Read the count at that address and subtract one. Write the answer back at the same address."],
      ["}", "Finish the sale. The caller keeps the change."],
      ["func main() {", "The word func defines a function, a named group of steps. Go starts in main and the brace opens its steps."],
      ["\ttickets := 3", "Set the stock to three. This is the number we want to change."],
      ["\tsell(&tickets)", "Give sell the address of tickets. It can reach the original count."],
      ["\tfmt.Println(tickets)", "Read the count at the desk. Show the remaining stock."],
      ["}", "Close the main function. The program ends when main returns."],
    ],
  },
  fix: { go: "package main\nimport \"fmt\"\nfunc point(p *int) { *p += 1 }\nfunc main() {\n\tscore := 4\n\tpoint(score)\n\tfmt.Println(score)\n}" },
};
