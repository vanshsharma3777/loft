import type { Topic } from "../../content";

export const pythonThreads: Topic = {
  guide: {
    category: "Advanced",
    tags: "Threads,Python",
    description: "A photo app must finish saving before it says Done. How can it wait for a worker?",
    overview: "A thread is a sequence of steps that can run alongside another sequence. The main thread starts the program and a worker handles a separate job.",
    rule: "Use start to begin work and join to wait for it to finish.",
    use: "Use workers for tasks that spend time waiting.",
    avoid: "Keep a short calculation on the main thread when a worker adds no benefit.",
    why: "A message shown too early can make someone close the app mid-save.",
    how: "Start a worker that reports a save, wait and confirm.",
    mistakes: "Passing save() runs the function immediately. Pass the name save to the worker.",
    uses: "A backup app can wait for all copies before showing completion.",
  },
  id: "threads",
  title: "Threads",
  realWorld: "A photo app must finish saving before it says Done. How can it wait for a worker?",
  idea: "Use start to begin work and join to wait for it to finish.",
  bridge: "",
  predict: { question: "Which word appears last?", answer: "Done" },
  expected: "Done",
  code: {
    python: [
      ["from threading import Thread","Load the tool for making a thread. The main thread is already running."],
      ["def save():","Define the worker’s job. It will stand in for a photo save."],
      ["    print(\"Saved\")","Report the end of the pretend save. No photo file is needed here."],
      ["worker = Thread(target=save)","Prepare a worker. The target is the function it will run."],
      ["worker.start()","Let the worker begin. The main thread can now continue too."],
      ["worker.join()","Wait until the worker finishes. If it already finished, continue straight away."],
      ["print(\"Done\")","Show the final confirmation. The worker has already reported its save."],
    ],
  },
  fix: { python: "from threading import Thread\n\ndef pack():\n    print(\"Packed\")\n\nworker = Thread(target=pack)\nworker.join()\nworker.start()\nprint(\"Sent\")" },
};
