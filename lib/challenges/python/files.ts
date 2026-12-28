import type { Challenge } from "../define";

export default {
  goal: "Read the entire train name from a temporary file.",
  expected: "Comet",
  broken: "from tempfile import TemporaryFile\nwith TemporaryFile(mode=\"w+\") as train:\n    train.write(\"Comet\")\n    train.seek(1)\n    print(train.read())",
  fixed: "from tempfile import TemporaryFile\nwith TemporaryFile(mode=\"w+\") as train:\n    train.write(\"Comet\")\n    train.seek(0)\n    print(train.read())",
  meaning: "The first letter is missing.",
  cause: "The bookmark skips the first character.",
  hint: "Start reading at the first position.",
  steps: ["Start reading at the first position.","Replace \"seek(1)\" with \"seek(0)\".","Run the program and check for Comet."],
  avoid: "Start reading at the first position.",
} satisfies Challenge;
