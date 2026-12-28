import type { Topic } from "../../content";

export const pythonFiles: Topic = {
  guide: {
    category: "Organizing code",
    tags: "Files,Python",
    description: "A desk saves a pickup code in a text file. How can it read that code back?",
    overview: "A file holds data you can write and read. A temporary file goes away when you close it.",
    rule: "The file keeps a position like a bookmark. Move back to the start before reading.",
    use: "Use a temporary file for work you can discard.",
    avoid: "Keep a permanent copy for records you must save.",
    why: "Writing leaves the bookmark at the end.",
    how: "Open a temporary file, write one code, rewind and read.",
    mistakes: "Reading at the end gives empty text. Move the bookmark first.",
    uses: "A print service can prepare a ticket in a temporary file.",
  },
  id: "files",
  title: "Files",
  realWorld: "A desk saves a pickup code in a text file. How can it read that code back?",
  idea: "The file keeps a position like a bookmark. Move back to the start before reading.",
  bridge: "",
  predict: { question: "Which pickup code is read back?", answer: "K7" },
  expected: "K7",
  code: {
    python: [
      ["from tempfile import TemporaryFile","Load a tool for short-lived files. Python chooses a safe place for the file."],
      ["with TemporaryFile(mode=\"w+\") as ticket:","The mode w+ allows writing and reading text. The with block closes the file when its indented steps end."],
      ["    ticket.write(\"K7\")","Write the pickup code. The position moves past both characters."],
      ["    ticket.seek(0)","The seek method moves the bookmark. Zero means the start of the file."],
      ["    print(ticket.read())","Read from the bookmark to the end. Print the text before the file closes."],
    ],
  },
  fix: { python: "from tempfile import TemporaryFile\nwith TemporaryFile(mode=\"w+\") as train:\n    train.write(\"Comet\")\n    train.seek(1)\n    print(train.read())" },
};
