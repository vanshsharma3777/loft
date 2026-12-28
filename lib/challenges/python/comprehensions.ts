import type { Challenge } from "../define";

export default {
  goal: "List every passing score. A score of 40 passes.",
  expected: "[40, 65]",
  broken: "scores = [12, 40, 65]\nprint([s for s in scores if s > 40])",
  fixed: "scores = [12, 40, 65]\nprint([s for s in scores if s >= 40])",
  meaning: "The lowest passing score is missing.",
  cause: "The test excludes the boundary.",
  hint: "Include scores equal to 40.",
  steps: ["Include scores equal to 40.","Replace \"> 40\" with \">= 40\".","Run the program and check for [40, 65]."],
  avoid: "Include scores equal to 40.",
} satisfies Challenge;
