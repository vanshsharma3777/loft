import type { Challenge } from "../define";

export default {
  goal: "Count distinct bus stops on this route.",
  expected: "3",
  broken: "route = (\"Hill\", \"Lake\", \"Hill\", \"Park\")\nprint(len(route))",
  fixed: "route = (\"Hill\", \"Lake\", \"Hill\", \"Park\")\nprint(len(set(route)))",
  meaning: "The route visits one stop twice.",
  cause: "The tuple counts every visit.",
  hint: "Remove repeated names before counting.",
  steps: ["Remove repeated names before counting.","Replace \"len(route)\" with \"len(set(route))\".","Run the program and check for 3."],
  avoid: "Remove repeated names before counting.",
} satisfies Challenge;
