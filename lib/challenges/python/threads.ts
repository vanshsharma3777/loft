import type { Challenge } from "../define";

export default {
  goal: "Let a worker pack a parcel before the main thread prints Sent. Print Packed and Sent on separate lines.",
  expected: "Packed\nSent",
  broken: `from threading import Thread

def pack():
    print("Packed")

worker = Thread(target=pack)
worker.join()
worker.start()
print("Sent")`,
  fixed: `from threading import Thread

def pack():
    print("Packed")

worker = Thread(target=pack)
worker.start()
worker.join()
print("Sent")`,
  meaning: "Python says it cannot join a thread before it starts.",
  cause: "The main thread tries to wait for a worker that has not been launched.",
  hint: "Move worker.start() above worker.join().",
  steps: [
    "Move worker.start() above worker.join().",
    "Replace worker.join()\nworker.start() with worker.start()\nworker.join().",
    "Run the program and check the output."
  ],
  avoid: "Check the order of thread creation, start and join."
} satisfies Challenge;
