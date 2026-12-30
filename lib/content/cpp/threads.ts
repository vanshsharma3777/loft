import type { Topic } from "../../content";

export const cppThreads: Topic = {
  id: "threads",
  title: "Threads",
  guide: {
    category: "Advanced",
    tags: "std::thread,join,Concurrency",
    description: "A thread runs a job alongside the rest of your program. join makes you wait for it to finish.",
    overview: "A program starts with one thread, the one running main. Creating a std::thread starts another. Both can make progress at the same time, so the order in which they reach their lines is not fixed.",
    rule: "join or detach every thread before its std::thread object is destroyed. Join before you read a result the thread writes.",
    use: "Use a thread when a slow job, such as saving a photo, should not hold up other work, or when work can be split across processor cores.",
    avoid: "Starting a thread costs time, so tiny jobs are faster done directly. Avoid two threads changing one value without protection such as std::mutex.",
    why: "While a photo is being saved, the program may still have things to do. But it must not say Saved before the saving is done.",
    how: "std::thread worker(...) starts the lambda at once. main continues to the next line. worker.join() pauses main until the lambda has ended, so the message it wrote is ready.",
    mistakes: "Forgetting join makes the program stop with an error. Reading shared data while another thread is writing it is a data race, and the result cannot be trusted.",
    uses: "Downloads, servers handling many users, games, video processing and background saving.",
  },
  realWorld: "A phone saves a photo in the background. How can it show Saved only after the work ends?",
  idea: "Start the job, do other things, then join before using its result.",
  bridge: "Like threading.Thread in Python or Thread in Java. The C++ thread starts as soon as it is created.",
  predict: { question: "What is printed?", answer: "Saved" },
  expected: "Saved",
  code: {
    cpp: [
      ["#include <iostream>", "This brings in the input and output tools. std::cout needs them."],
      ["#include <string>", "This gives us std::string for the status."],
      ["#include <thread>", "This gives us std::thread."],
      ["int main() {", "The program starts running here, on the main thread."],
      ["    std::string status = \"Saving\";", "Both threads can see this text. It starts as Saving."],
      ["    std::thread worker([&status] {", "Start a second thread running this lambda. [&status] lets it change the original."],
      ["        status = \"Saved\";", "The worker records that the job is done."],
      ["    });", "This ends the lambda and the thread's creation. The worker may already be running."],
      ["    worker.join();", "main waits here until the worker finishes. After this it is safe to read status."],
      ["    std::cout << status << \"\\n\";", "Print the status. It is always Saved because we joined first."],
      ["}", "main ends here."],
    ],
  },
  fix: {
    cpp: `#include <iostream>
#include <string>
#include <thread>
int main() {
    std::string status = "Saving";
    std::thread worker([status]() mutable { status = "Saved"; });
    worker.join();
    std::cout << status << "\\n";
}`,
  },
};
