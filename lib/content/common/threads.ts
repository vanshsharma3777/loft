import type { Topic } from "../../content";

export const rustThreads: Topic = {
  id: "threads",
  title: "Threads",
  guide: {
    category: "Advanced",
    tags: "Threads,Rust",
    description: "A kitchen asks a worker to add two orders. How does the main task get the count back?",
    overview: "A thread runs code alongside main. join waits for it and gives back its result.",
    rule: "Join a thread when you need its result.",
    use: "Servers, downloads and heavy calculations.",
    avoid: "Very small jobs are faster without a new thread.",
    why: "The main task must wait for the worker before printing its result.",
    how: "Start the worker, add two counts and wait for its answer.",
    mistakes: "Calling unwrap on a failed join stops the program. Handle the error if a worker might fail.",
    uses: "Servers, downloads and heavy calculations.",
  },
  realWorld: "A kitchen asks a worker to add two orders. How does the main task get the count back?",
  idea: "Join a thread when you need its result.",
  bridge: "Rust checks shared data at compile time, unlike Python threads.",
  predict: {"question":"How many items does the worker report?","answer":"42"},
  expected: "42",
  code: {
    rust: [
      ["use std::thread;", "Load the thread tools from the standard library. These tools come with Rust."],
      ["fn main() {", "Rust starts running here. The steps sit between the braces."],
      ["    let worker = thread::spawn(|| 40 + 2);", "spawn starts a new thread. It works out 40 plus 2."],
      ["    println!(\"{}\", worker.join().unwrap());", "join waits for the thread. unwrap takes the number, which is printed."],
      ["}", "Close the main function. The program ends here."],
    ],
  },
  fix: { rust: "use std::thread;\nfn main() {\n    let name = String::from(\"tea\");\n    let worker = thread::spawn(|| println!(\"{name}\"));\n    worker.join().unwrap();\n}" },
};
