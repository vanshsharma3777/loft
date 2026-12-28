import type { Challenge } from "../define";

export default {
  goal: "Use the clock’s display method to print the full time with its unit.",
  expected: "5 min",
  broken: "class Clock:\n    def minutes(self):\n        return 5\n    def display(self):\n        return f\"{self.minutes()} min\"\nclock = Clock()\nprint(clock.minutes())",
  fixed: "class Clock:\n    def minutes(self):\n        return 5\n    def display(self):\n        return f\"{self.minutes()} min\"\nclock = Clock()\nprint(clock.display())",
  meaning: "The screen shows a bare number.",
  cause: "The caller uses the raw minute count.",
  hint: "Ask the clock for its complete display.",
  steps: ["Ask the clock for its complete display.","Replace \"clock.minutes()\" with \"clock.display()\".","Run the program and check for 5 min."],
  avoid: "Ask the clock for its complete display.",
} satisfies Challenge;
