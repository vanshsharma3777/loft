import type { Challenge } from "../define";

export default {
  goal: "A background job prepares a weather report. Wait for it to finish and print Ready once.",
  expected: "Ready",
  meaning: "Rust cannot print a job as text.",
  cause: "worker is a handle, a way to reach the running job. It is not the word the job returns.",
  hint: "Wait with join() and take the text out of the result before printing it.",
  steps: [
    "Call worker.join() to wait for the job.",
    "Use unwrap() to take the word from a successful result before printing it."
  ],
  avoid: "Check that each job can finish before another job waits for it.",
  broken: `use std::thread;

fn main() {
    let worker = thread::spawn(|| "Ready");
    let report = worker;
    println!("{}", report);
}`,
  fixed: `use std::thread;

fn main() {
    let worker = thread::spawn(|| "Ready");
    let report = worker.join().unwrap();
    println!("{}", report);
}`
} satisfies Challenge;
