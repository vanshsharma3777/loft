import type { Challenge } from "../define";

export default {
  goal: "Build a function that remembers how many points each goal earns. Print the points for four goals worth three each.",
  expected: "12",
  broken: "def scoring(points):\n    def score(goals):\n        return goals * points\n    return score()\nleague = scoring(3)\nprint(league(4))",
  fixed: "def scoring(points):\n    def score(goals):\n        return goals * points\n    return score\nleague = scoring(3)\nprint(league(4))",
  meaning: "The scoring function runs too early.",
  cause: "The outer function calls score without a goal count.",
  hint: "Hand back the function for later use.",
  steps: ["Hand back the function for later use.","Replace \"return score()\" with \"return score\".","Run the program and check for 12."],
  avoid: "Hand back the function for later use.",
} satisfies Challenge;
