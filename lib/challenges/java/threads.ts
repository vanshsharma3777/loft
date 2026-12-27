import type { Challenge } from "../define";

export default {
  goal: "Start a background worker to print Packed. Wait for it and then print Sent.",
  expected: "Packed\nSent",
  meaning: "Only Sent appears.",
  cause: "Creating a thread does not run its job. Joining a thread that never started returns immediately.",
  hint: "Start packer before calling join.",
  steps: [
    "Start packer before calling join.",
    "Replace // Start the worker here. with packer.start();",
    "Run the program and check the output."
  ],
  avoid: "Check that each worker starts once before you wait for it.",
  broken: `class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread packer = new Thread(() -> System.out.println("Packed"));
        // Start the worker here.
        packer.join();
        System.out.println("Sent");
    }
}`,
  fixed: `class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread packer = new Thread(() -> System.out.println("Packed"));
        packer.start();
        packer.join();
        System.out.println("Sent");
    }
}`
} satisfies Challenge;
