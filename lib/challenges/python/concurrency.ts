import type { Challenge } from "../define";

export default {
  goal: "A background job prepares a weather report. Wait for it to finish and print Ready once.",
  expected: "Ready",
  meaning: "Python cannot wait for a job that has not started.",
  cause: "join() runs before start().",
  hint: "You called join() before start(). Start the thread first.",
  steps: [
    "Move worker.start() above worker.join().",
    "Call join() after the job starts so the main program waits."
  ],
  avoid: "Check that each job can finish before another job waits for it.",
  broken: `from threading import Thread

def forecast():
    print("Ready")

worker = Thread(target=forecast)
worker.join()
worker.start()`,
  fixed: `from threading import Thread

def forecast():
    print("Ready")

worker = Thread(target=forecast)
worker.start()
worker.join()`
} satisfies Challenge;
