import type { Topic } from "../../content";

export const pythonContextManagers: Topic = {
  guide: {
    category: "Advanced",
    tags: "Context managers,Python",
    description: "A café reads a slip from a text stream. How can it make sure the stream closes when reading ends?",
    overview: "A stream lets you read text in order. A context manager sets up a resource and cleans up when you leave a with block.",
    rule: "Use the resource inside the indented block.",
    use: "Use with for files and other tools that support it.",
    avoid: "Do not read a stream after closing it.",
    why: "Cleanup also runs if a step raises an exception.",
    how: "Open a stream in memory, read it and check whether it closed.",
    mistakes: "Moving the read outside the indentation leaves it too late.",
    uses: "A store can close a daily sales file even if a row has a mistake.",
  },
  id: "context-managers",
  title: "Context managers",
  realWorld: "A café reads a slip from a text stream. How can it make sure the stream closes when reading ends?",
  idea: "Use the resource inside the indented block.",
  bridge: "",
  predict: { question: "What does the last line print, True or False?", answer: "True" },
  expected: "True",
  code: {
    python: [
      ["from io import StringIO","Load a tool that makes text act like an open file. It keeps the text in memory."],
      ["with StringIO(\"Tea\") as slip:","Open a stream containing one order. Call it slip inside the block."],
      ["    print(slip.read())","Read and print the order while the stream is open. This is the last indented step."],
      ["print(slip.closed)","Leaving the block closes the stream. The closed flag reports whether that happened."],
    ],
  },
  fix: { python: "from io import StringIO\nwith StringIO() as log:\n    log.write(\"Started\")\n    print(log.closed)" },
};
