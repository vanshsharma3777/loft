import type { Topic } from "../../content";

export const threads: Topic = {
  guide: {
    category: "Running tasks",

    tags: "Threads,Workers,start,join",

    description:
      "A photo app shows Done too early. How can it wait for the saving task to finish before showing that message?",

    overview:
      "The program starts on a main thread. A second thread can do a job alongside it. We call that second thread a worker. Here the worker prints Saved to stand in for saving a photo. The example does not write a file.",

    rule:
      "Create the worker, start it once, then call join before any step that needs its result. When join finishes normally, the worker has ended.",

    use:
      "Wait when a later action depends on the earlier job. A photo app should finish writing a file before another task tries to share it.",

    avoid:
      "Do not make the part of an app that handles taps wait for a slow job. The screen could stop responding. This small example waits in a text program.",

    why:
      "Starting a worker tells Java it can run. It does not tell you when the job will finish. Without a wait, the main thread might announce Done before the worker prints Saved.",

    how:
      "The worker gets a single printing job. Start lets it run. If main reaches join first, it waits. If the worker already finished, join returns right away. Both paths give the same order.",

    mistakes:
      "Making a Thread object alone does not start the job. Calling run directly would do the job on the current thread. Calling start twice on the same worker causes an error.",

    uses:
      "A photo tool can wait for several smaller pictures before making an album. A backup program can wait for file copies before showing its summary."
  },

  id: "threads",
  title: "Threads",

  realWorld:
    "A photo app shows Done too early. How can it wait for the saving task to finish before showing that message?",

  idea:
    "A thread is a sequence of steps that can run alongside another sequence. Start begins a new thread and join waits for it to finish.",

  bridge:
    "Python also has start and join on a Thread object. Java asks what should happen if a waiting thread gets a request to stop waiting.",

  predict: {
    question: "Which word appears on the last line after the worker finishes?",
    answer: "Done"
  },

  expected: "Saved\nDone",

  code: {
    java: [
      [
        "class Main {",
        "A class is a plan for a kind of object. Main holds the steps that start this program."
      ],
      [
        "  public static void main(String[] args) throws InterruptedException {",
        "Java starts in main. If someone asks the waiting thread to stop waiting, join can raise an InterruptedException. The word throws lets Java pass that problem to whoever started main."
      ],
      [
        "    Thread worker = new Thread(() -> {",
        "The word new makes a Thread object called worker. The arrow gives it a job to run later. The empty parentheses mean the job takes no inputs."
      ],
      [
        "      System.out.println(\"Saved\");",
        "This print step belongs to the worker. It shows Saved to stand for a finished photo save."
      ],
      [
        "    });",
        "The brace ends the job and the parenthesis finishes the request to make a thread. The worker has not started yet."
      ],
      [
        "    worker.start();",
        "Start lets the worker run alongside main. Either thread may get the next turn."
      ],
      [
        "    worker.join();",
        "The main thread waits here until the worker ends. If the job is already over, main can go on immediately."
      ],
      [
        "    System.out.println(\"Done\");",
        "The main thread now prints Done. The wait makes sure this comes after Saved."
      ],
      [
        "  }",
        "This brace ends main. Java has reached the end of the starting steps."
      ],
      [
        "}",
        "This brace closes Main. All its methods are now defined."
      ]
    ]
  },

  fix: {
    java:
      "class Main {\n" +
      "    public static void main(String[] args) throws InterruptedException {\n" +
      "        Thread packer = new Thread(() -> System.out.println(\"Packed\"));\n" +
      "        // Start the worker here.\n" +
      "        packer.join();\n" +
      "        System.out.println(\"Sent\");\n" +
      "    }\n" +
      "}"
  }
};
