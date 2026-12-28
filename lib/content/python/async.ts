import type { Topic } from "../../content";

export const pythonAsync: Topic = {
  guide: {
    category: "Advanced",
    tags: "Async,Python",
    description: "A café display waits for an order update. How can it pause a task without holding up other tasks?",
    overview: "Async code can pause while it waits. An event loop is the part that chooses which ready task runs next.",
    rule: "Use async def to define work that can pause and await to wait for a result.",
    use: "Use async when many jobs spend time waiting for replies.",
    avoid: "A long calculation with no pauses can still hold up the loop.",
    why: "Other ready work can run during the wait.",
    how: "Start an order check, pause briefly and return its status.",
    mistakes: "Calling an async function prepares work. It needs an event loop to run it.",
    uses: "A chat app can wait for a message while handling other connections.",
  },
  id: "async",
  title: "Async",
  realWorld: "A café display waits for an order update. How can it pause a task without holding up other tasks?",
  idea: "Use async def to define work that can pause and await to wait for a result.",
  bridge: "",
  predict: { question: "Which order status appears?", answer: "Ready" },
  expected: "Ready",
  code: {
    python: [
      ["import asyncio","Load Python’s tools for async work. They include an event loop."],
      ["async def order():","Define a function that can pause. Calling it makes a coroutine, a job the loop can run."],
      ["    await asyncio.sleep(0.01)","Pause this job for a hundredth of a second to mimic a wait. The loop can run other ready work."],
      ["    return \"Ready\"","Resume after the wait. Send back the order status."],
      ["status = asyncio.run(order())","Run the order job in an event loop. Store its result when it finishes."],
      ["print(status)","Show the returned text. The wait has ended."],
    ],
  },
  fix: { python: "import asyncio\nasync def stop():\n    await asyncio.sleep(0)\n    return \"Hill\"\nprint(stop())" },
};
