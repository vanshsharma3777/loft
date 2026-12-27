import type { Challenge } from "../define";

export default {
  goal: "A background job prepares a weather report. Wait for it to finish and print Ready once.",
  expected: "Ready",
  meaning: "Java says it cannot find get() on the thread.",
  cause: "The thread runs the job. The task named report holds the result.",
  hint: "Call get() on the task that holds the result, not on the thread.",
  steps: [
    "Keep worker.start() so the task can run.",
    "Use report.get() to wait for and read the word."
  ],
  avoid: "Check that each job can finish before another job waits for it.",
  broken: `class Main {
    public static void main(String[] args) throws Exception {
        java.util.concurrent.FutureTask<String> report =
            new java.util.concurrent.FutureTask<>(() -> "Ready");
        Thread worker = new Thread(report);
        worker.start();
        System.out.println(worker.get());
    }
}`,
  fixed: `class Main {
    public static void main(String[] args) throws Exception {
        java.util.concurrent.FutureTask<String> report =
            new java.util.concurrent.FutureTask<>(() -> "Ready");
        Thread worker = new Thread(report);
        worker.start();
        System.out.println(report.get());
    }
}`
} satisfies Challenge;
