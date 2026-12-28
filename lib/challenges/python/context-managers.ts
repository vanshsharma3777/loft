import type { Challenge } from "../define";

export default {
  goal: "Print whether the log is closed after leaving the with block.",
  expected: "True",
  broken: "from io import StringIO\nwith StringIO() as log:\n    log.write(\"Started\")\n    print(log.closed)",
  fixed: "from io import StringIO\nwith StringIO() as log:\n    log.write(\"Started\")\nprint(log.closed)",
  meaning: "The log is still open during the check.",
  cause: "The print line is inside the block.",
  hint: "Move the check outside the block.",
  steps: ["Move the check outside the block.","Replace \"    print\" with \"print\".","Run the program and check for True."],
  avoid: "Move the check outside the block.",
} satisfies Challenge;
