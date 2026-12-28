import type { Topic } from "../../content";

export const pythonExceptions: Topic = {
  guide: {
    category: "Organizing code",
    tags: "Exceptions,Python",
    description: "A ticket machine asks for a seat number. What should it show when someone types two?",
    overview: "An exception is a signal that a step failed. You can catch it and show a helpful message.",
    rule: "Put the risky step under try and name the expected error after except.",
    use: "Catch errors you know how to handle.",
    avoid: "Do not hide every error with a bare except.",
    why: "A typing mistake should give the passenger another chance.",
    how: "Try to read a number and choose a message if that fails.",
    mistakes: "ValueError means a value is unsuitable here. A number written as a word cannot be read as digits.",
    uses: "Forms can explain why a date or amount failed a check.",
  },
  id: "exceptions",
  title: "Exceptions",
  realWorld: "A ticket machine asks for a seat number. What should it show when someone types two?",
  idea: "Put the risky step under try and name the expected error after except.",
  bridge: "",
  predict: { question: "What message does the machine print?", answer: "Use digits" },
  expected: "Use digits",
  code: {
    python: [
      ["entry = \"two\"","Save the text a passenger typed. The quotes make this a string."],
      ["try:","Try the indented steps below. If one fails, Python looks for a matching except."],
      ["    seat = int(entry)","The int function reads a whole number. It needs digits such as 2."],
      ["    print(seat)","Print the seat if the conversion worked. Python skips this line if int failed."],
      ["except ValueError:","Catch a value that int could not read. Other kinds of errors still reach the caller."],
      ["    print(\"Use digits\")","Tell the passenger how to enter a seat. This line runs only for the caught error."],
    ],
  },
  fix: { python: "guests = 0\ntry:\n    print(90 // guests)\nexcept ValueError:\n    print(\"No guests\")" },
};
