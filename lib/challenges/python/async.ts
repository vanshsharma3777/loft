import type { Challenge } from "../define";

export default {
  goal: "Wait for the bus stop name and print it.",
  expected: "Hill",
  broken: "import asyncio\nasync def stop():\n    await asyncio.sleep(0)\n    return \"Hill\"\nprint(stop())",
  fixed: "import asyncio\nasync def stop():\n    await asyncio.sleep(0)\n    return \"Hill\"\nprint(asyncio.run(stop()))",
  meaning: "The program prints an unfinished job.",
  cause: "The stop function was called without running its coroutine.",
  hint: "Use the event loop to get the result.",
  steps: ["Use the event loop to get the result.","Replace \"print(stop())\" with \"print(asyncio.run(stop()))\".","Run the program and check for Hill."],
  avoid: "Use the event loop to get the result.",
} satisfies Challenge;
