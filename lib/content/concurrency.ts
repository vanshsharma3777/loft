import type { Topic } from "../content";

export const concurrency: Topic = {
  guide: {
    category: "Program structure",
    tags: "Tasks,Threads,Goroutines,Channels,Synchronization",

    description:
      "Learn how a program can work on multiple tasks during overlapping periods of time instead of waiting for every task to finish one by one. Concurrency helps applications remain responsive while time-consuming operations happen in the background.",

    overview:
      "Imagine you are cooking dinner. You put rice on the stove, and while it is cooking, you start cutting vegetables. You don't stand next to the stove doing nothing until the rice is ready. You make progress on another task while the first task is waiting. This is similar to concurrency in programming. A program can have multiple tasks in progress, allowing it to switch between them or manage their execution so that one task does not unnecessarily block everything else. For example, an application might download a file while responding to user actions or a web server might handle requests from multiple users. One important distinction is that concurrency does not necessarily mean tasks execute at exactly the same time. Concurrency is about managing multiple tasks that are in progress, while parallelism means actually executing multiple tasks simultaneously, often using multiple CPU cores.",

    rule:
      "When you have independent tasks, you can start one task without immediately waiting for it to finish. The main program can continue performing other work and collect the result when it is needed. However, starting a task does not automatically mean you will receive its result. You need a way to coordinate with it. In Python, threads can be started using start() and synchronized using join(). In Go, goroutines can be started using the go keyword, while channels and sync.WaitGroup help coordinate their execution. Remember three things: starting a task, communicating with it and waiting for it to finish are separate operations.",

    use:
      "Use concurrency when your application needs to handle multiple independent operations, especially when some operations spend time waiting. For example, an application might download multiple files, fetch information from different APIs or process multiple incoming requests. A web server should not need to finish serving one slow request before it can begin handling another. Concurrency allows the program to make progress on other work instead of remaining idle while waiting for network responses, database queries or file operations.",

    avoid:
      "Do not introduce concurrency when tasks must strictly execute one after another and each task depends on the previous task's result. For example, you cannot calculate a discount before knowing the original price if the calculation depends on that price. Concurrency would add unnecessary complexity without providing a meaningful benefit. Also, be careful when multiple tasks access the same shared data. Without proper synchronization, they can interfere with each other and produce unexpected results. Sometimes a simple sequential program is easier to understand, maintain and debug.",

    why:
      "Imagine you are building a messaging application. A user sends a large file while continuing to use the application. If the entire application waits for the upload to finish, the interface might stop responding. The user would not be able to open conversations, read messages or perform other actions. With concurrency, the upload can run as a separate task while the main application continues handling user interactions. The same idea applies to web servers, background workers and database applications. Concurrency improves responsiveness and helps applications make better use of available resources, particularly when tasks spend considerable time waiting for external operations to complete.",

    how:
      "Start by identifying tasks that can execute independently. For example, downloading a file and displaying a message do not necessarily depend on each other. Next, start the background task without immediately waiting for it. The main program can continue performing other operations. Finally, decide how the background task will communicate its result and how the main program will know when it has finished. In Python, import Thread from the threading module, create a thread with a target function and start it using start(). The main program can continue working and later call join() to wait for the thread. In Go, use the go keyword to start a goroutine. You can use a channel to send information between goroutines or sync.WaitGroup to wait for several goroutines to finish. Try running a background task while printing another message from the main program. Observe that both tasks can make progress without the main program immediately waiting for the background task.",

    mistakes:
      "A common beginner mistake is confusing concurrency with parallelism. Concurrency means multiple tasks are in progress during overlapping periods, whereas parallelism means multiple tasks execute simultaneously. Another mistake is starting a thread or goroutine and immediately waiting for it, which removes the opportunity to perform other work. Beginners also sometimes forget to wait for background tasks when their results are required. In Python, calling join() before start() causes an error because the thread has not started. In Go, sending a value through an unbuffered channel without another goroutine receiving it can cause a deadlock. Another important issue is a race condition, which happens when multiple tasks access shared data without proper coordination. Deadlocks can also occur when tasks wait indefinitely for one another. Always think about how tasks communicate, share data and signal completion.",

    uses:
      "Concurrency is used in almost every modern application. Web browsers download images, scripts and other resources while keeping pages responsive. Web servers handle requests from multiple users without requiring every request to finish before another begins. Messaging applications receive messages while uploading files. Database systems manage multiple queries from different users. Video streaming applications download upcoming content while playing the current video. In Go, concurrency is particularly useful for building network servers, distributed systems, background workers and message-processing applications."
  },

  id: "concurrency",
  title: "Concurrency",
  realWorld: "Running a background task while the main program continues",

  code: {
    python: [
      [
        "from threading import Thread",
        "Import Thread from Python's threading module. A thread gives us another execution path inside the same process. We will use it to run a background task while the main program continues working. Importing Thread does not start any task yet."
      ],
      [
        "import time",
        "Import Python's time module. We will use sleep() to simulate a task that takes some time to complete. This is useful for understanding what happens when a program has to wait for an operation."
      ],
      [
        "def background_job():",
        "Define a function named background_job. This function represents the work we want to perform separately. Defining the function only describes the work; it does not execute it yet."
      ],
      [
        "    print('Background job started')",
        "Display a message when the background task begins. This helps us identify when the separate task starts running."
      ],
      [
        "    time.sleep(2)",
        "Pause this thread for approximately two seconds. Imagine that the program is waiting for a file download or a network response. The thread is waiting, but the main program does not have to stop working."
      ],
      [
        "    print('Background job finished')",
        "Display a message after the waiting period ends. This tells us that the background task has completed its work."
      ],
      [
        "t = Thread(target=background_job)",
        "Create a Thread object and store it in t. The target argument tells Python which function this thread should execute. At this point, the thread has been created but has not started running."
      ],
      [
        "t.start()",
        "Start the thread. Python schedules background_job() to run independently of the main thread. The main program can now continue executing other instructions instead of waiting for the background task to finish."
      ],
      [
        "print('Main program is working')",
        "Print a message from the main thread. This demonstrates that the main program can continue doing useful work while the background task is running. Depending on scheduling, this message can appear before the background task finishes."
      ],
      [
        "t.join()",
        "Wait for the background thread to finish. The main thread pauses here if the background job is still running. Once the thread completes, execution continues. We use join() when we need to make sure the background task has finished before moving forward."
      ],
      [
        "print('Main program finished')",
        "Print the final message after the background task has completed. Because we called join(), we know that the background thread has finished before reaching this instruction."
      ]
    ],

    go: [
      [
        "package main",
        "Every executable Go program belongs to the main package. This tells Go that the package contains a program that can be executed. We are preparing to write our concurrent program."
      ],
      [
        'import "fmt"',
        "Import the fmt package. It provides functions such as Println for displaying messages on the screen. We will use it to observe what the main program and background goroutine are doing."
      ],
      [
        'import "time"',
        "Import the time package. We will use time.Sleep() to simulate a task that takes time, such as downloading a file or waiting for a network response."
      ],
      [
        "func main() {",
        "The main function is the entry point of an executable Go program. When the program starts, execution begins here. We will create and coordinate our concurrent task inside this function."
      ],
      [
        "\tch := make(chan string)",
        "Create an unbuffered channel that can carry string values. Think of a channel as a communication path between goroutines. We will use it to send a completion message from the background goroutine to the main goroutine."
      ],
      [
        "\tgo func() {",
        "The go keyword starts a new goroutine. A goroutine is a lightweight unit of concurrent execution managed by the Go runtime. We are using an anonymous function, which means we define the function directly where we start it instead of giving it a separate name. The main goroutine can continue executing while this function runs."
      ],
      [
        "\t\tfmt.Println(\"Background job started\")",
        "Print a message from the background goroutine. This helps us identify when the separate task begins."
      ],
      [
        "\t\ttime.Sleep(2 * time.Second)",
        "Pause the background goroutine for approximately two seconds. Imagine the task is waiting for a download or an external service. Other goroutines can continue executing during this wait."
      ],
      [
        "\t\tfmt.Println(\"Background job finished\")",
        "Display a message when the simulated background work is complete. The goroutine has now finished its main operation and is ready to communicate its result."
      ],
      [
        "\t\tch <- \"done\"",
        "Send the string done through the channel. The <- operator sends data into a channel when it appears on the sending side. Because this is an unbuffered channel, the sender waits until another goroutine receives the message. This is also a synchronization point between the two goroutines."
      ],
      [
        "\t}()",
        "The parentheses immediately call the anonymous function. Combined with the go keyword, this starts the function as a separate goroutine. The main goroutine does not wait for the function to finish here."
      ],
      [
        "\tfmt.Println(\"Main program is working\")",
        "The main goroutine continues executing and prints its own message while the background goroutine is working. This demonstrates that the program can make progress on multiple tasks without executing every instruction in one strictly sequential flow."
      ],
      [
        "\tresult := <-ch",
        "Receive the message sent through the channel and store it in result. The <- operator receives data from a channel when it appears on the receiving side. If the background goroutine has not sent the message yet, the main goroutine waits here until the message becomes available."
      ],
      [
        "\tfmt.Println(\"Background result:\", result)",
        "Display the result received from the background goroutine. The output includes done, confirming that the background task completed and successfully communicated with the main goroutine."
      ],
      [
        "}",
        "The main function ends. Because the main goroutine received the completion message before reaching this point, the background goroutine has completed its work. Go does not automatically wait for every goroutine when main returns, so synchronization is important."
      ]
    ]
  },

  bridge:
    "Python uses Thread objects to run separate threads of execution, while Go uses lightweight goroutines. Both allow tasks to make progress independently. Python commonly uses join() to wait for a thread, whereas Go provides channels for communication and sync.WaitGroup for coordinating multiple goroutines.",

  predict: {
    question:
      "Both programs start a background task that waits for two seconds. The main program prints its own message before waiting for the background task. What messages will eventually appear, and why doesn't the main program have to wait immediately after starting the task?",

    answer:
      "Both programs eventually display the background task's started and finished messages, the main program's working message and a final completion message. The exact order of the first three messages can vary because the operating system or Go runtime schedules the tasks. The main program can continue working because starting a thread or goroutine does not immediately block it. Python's join() and Go's channel receive ensure that the background task has completed before the final message is printed."
  },

  fix: {
    python:
      "from threading import Thread\nimport time\n\ndef background_job():\n    print('Background job started')\n    time.sleep(2)\n    print('Background job finished')\n\nt = Thread(target=background_job)\nt.join()\nt.start()\nprint('Main program finished')",

    go:
      'package main\nimport "fmt"\nfunc main() {\n\tch := make(chan string)\n\tch <- "done"\n\tfmt.Println(<-ch)\n}'
  },

  expected: "Background result: done"
};
