import type { Topic } from "../../content";

export const goDefer: Topic = {
  guide: {
    category: "Errors",
    tags: "Defer,Go",
    description: "A shop needs to lock up even if it closes early. Where can you put the reminder?",
    overview: "The word defer schedules a call for when the surrounding function ends. An early return still runs it.",
    rule: "Schedule cleanup right after getting a resource, such as an open file.",
    use: "Close a file when a function returns.",
    avoid: "Avoid piling up deferred calls in a long loop.",
    why: "The closing step stays beside the opening step.",
    how: "Open the shop, schedule the lock and leave early.",
    mistakes: "A deferred call runs at the end of the function, even if a smaller block ends first.",
    uses: "A program can release a lock on every exit path.",
  },
  id: "defer",
  title: "Defer",
  realWorld: "A shop needs to lock up even if it closes early. Where can you put the reminder?",
  idea: "Schedule cleanup right after getting a resource, such as an open file.",
  bridge: "Python often uses finally for cleanup. Go can schedule a call with defer.",
  predict: { question: "Which word appears last?", answer: "Locked" },
  expected: "Locked",
  code: {
    go: [
      ["package main", "A package groups Go code. The name main marks a program you can run."],
      ["import \"fmt\"", "Import makes another package available. The fmt package has tools for printing."],
      ["func main() {", "The word func defines a function, a named group of steps. Go starts in main and the brace opens its steps."],
      ["\tfmt.Println(\"Open\")", "Show that the shop opened. This stands in for starting work."],
      ["\tdefer fmt.Println(\"Locked\")", "Schedule a message for the end of main. It does not print yet."],
      ["\tfmt.Println(\"Closing early\")", "Announce the change of plan. The scheduled call is still waiting."],
      ["\treturn", "Leave main early. Go runs the deferred call before finishing."],
      ["}", "Close the main function. The program ends when main returns."],
    ],
  },
  fix: { go: "package main\nimport \"fmt\"\nfunc main() {\n\tfmt.Println(\"Goodbye\")\n\tfmt.Println(\"Receipt\")\n}" },
};
