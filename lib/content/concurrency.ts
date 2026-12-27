import type { Topic } from "../content";

export const concurrency: Topic = {
  guide: {
    "category": "Program structure",
    "tags": "Tasks,Waiting,Messages",
    "description": "Let a second job work while the main program can keep going.",
    "overview": "Concurrency means more than one job can be in progress. Each job needs a clear way to tell the others when it finishes.",
    "rule": "Start the other job before you wait for its result.",
    "use": "A slow request would keep other work waiting.",
    "avoid": "Every step needs the result of the previous step.",
    "why": "A download takes time. You want the rest of the app to respond while it waits for the file.",
    "how": "Start a small job that reports when it finishes. In Python the main program waits for that job to end. In Go it waits for a message from the job.",
    "mistakes": "Waiting for a job you never started can cause an error. If two jobs wait for each other, neither can continue.",
    "uses": "Browsers download several files while keeping the page usable."
  },
  "id": "concurrency",
  "title": "Concurrency",
  "realWorld": "Waiting for a background job to finish",
  "code": {
    "python": [
      ["from threading import Thread", "Bring in Thread, a tool for running a separate job. We need it to give work to another part of the program. No job has started yet."],
      ["t = Thread(target=print, args=('done',))", "Create a job named t that will print the word done. The target is the task and args holds the text to give it. The job is ready but still waiting."],
      ["t.start()", "Start the job so it can work while the main program continues. Its state changes from waiting to running. It writes done to the screen."],
      ["t.join()", "Wait for t to finish before moving on. This makes sure the job has finished when we leave. The text stays the same."]
    ],
    "go": [
      ["package main", "A package is a group of Go files. Calling this one main tells Go it can run as a program. No values are stored yet."],
      ["import \"fmt\"", "Bring in fmt, a set of tools for showing text and numbers. We need its Println tool later. Nothing appears on screen yet."],
      ["func main() {", "The program starts inside main. This groups the steps the computer should run first. No numbers have changed yet."],
      ["\tch := make(chan string)", "Make a channel called ch, a path for sending a value between jobs. We need it to carry text back to main. It starts empty."],
      ["\tgo func() { ch <- \"done\" }()", "Start a separate job called a goroutine. The arrow sends the word done through ch so main knows the work is finished. The sender waits until main takes the word."],
      ["\tfmt.Println(<-ch)", "Take the message from ch and print it. This waits if the other job is still busy. The screen shows done once the message arrives."],
      [
        "}",
        ""
      ]
    ]
  },
  "bridge": "go f() starts a lightweight task; channels pass data and synchronise.",
  "predict": {
    "question": "What is printed?",
    "answer": "done"
  },
  "fix": {
    "go": "package main\nimport \"fmt\"\nfunc main() {\n\tch := make(chan string)\n\tch <- \"done\"\n\tfmt.Println(<-ch)\n}",
    "python": "from threading import Thread\nt = Thread(target=print, args=(\"done\",))\nt.join()"
  },
  "expected": "done"
};
