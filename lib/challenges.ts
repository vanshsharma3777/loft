import type { Lang } from "./content";

type Explanation = {
  meaning: string;
  cause: string;
  hint: string;
  steps: string[];
  avoid: string;
};

export type Challenge = Explanation & {
  goal: string;
  expected: string;
  broken: string;
  fixed: string;
};

type Example = [broken: string, mistake: string, replacement: string, notes?: Partial<Explanation>];

function challenge(
  goal: string, expected: string, notes: Explanation,
  examples: Record<Lang, Example>,
) {
  return (language: Lang): Challenge => {
    const [broken, mistake, replacement, details] = examples[language];
    return { goal, expected, ...notes, ...details, broken, fixed: broken.replace(mistake, replacement) };
  };
}

const challenges: Record<string, (language: Lang) => Challenge> = {
  variables: challenge(
    "A bus has 36 seats. Nine are taken. Print how many seats are still free.", "27",
    {
      "meaning": "The program prints 9, the number of seats in use.",
      "cause": "The calculation saves the right number in free, but the print line reads taken.",
      "hint": "Check which name the last line reads. Is it the number of empty seats?",
      "steps": [
        "Find the name that stores seats minus taken.",
        "Print free instead of taken."
      ],
      "avoid": "Read each name aloud before using it. Ask what number it holds."
    }, {
      python: [`seats = 36
taken = 9
free = seats - taken
print(taken)`, "taken)", "free)"],
      go: [`package main
import "fmt"

func main() {
    seats := 36
    taken := 9
    free := seats - taken
    fmt.Println(seats - free)
}`, "seats - free", "free", {
        "cause": "Subtracting the empty seats from all seats counts the occupied ones again.",
        "hint": "The name free already holds the number of empty seats. Check what the print line subtracts.",
        "steps": [
          "Find the calculation that stores the empty seat count.",
          "Print free on its own."
        ]
      }],
      rust: [`fn main() {
    let seats = 36;
    let taken = 9;
    let free = seats - taken;
    println!("{}", taken);
}`, "taken)", "free)"],
      java: [`class Main {
    public static void main(String[] args) {
        int seats = 36;
        int taken = 9;
        int free = seats - taken;
        System.out.println(taken);
    }
}`, "taken)", "free)"],
    }),
  conditions: challenge(
    "A pond freezes at 0 degrees or below. Print Ice at freezing temperatures and Water otherwise.", "Ice",
    {
      "meaning": "The pond is at zero, but the program prints Water.",
      "cause": "The comparison tests for temperatures above zero. It chooses the wrong path for ice.",
      "hint": "Check which side of zero counts as ice. Include zero itself.",
      "steps": [
        "Find the comparison with zero.",
        "Use <= to include zero and colder temperatures."
      ],
      "avoid": "Test a cold day, exactly zero and a warm day."
    }, {
      python: [`temp = 0
if temp > 0:
    print("Ice")
else:
    print("Water")`, "> 0", "<= 0"],
      go: [`package main
import "fmt"

func main() {
    temp := 0
    if temp > 0 {
        fmt.Println("Ice")
    } else {
        fmt.Println("Water")
    }
}`, "> 0", "<= 0"],
      rust: [`fn main() {
    let temp = 0;
    if temp > 0 {
        println!("Ice");
    } else {
        println!("Water");
    }
}`, "> 0", "<= 0"],
      java: [`class Main {
    public static void main(String[] args) {
        int temp = 0;
        if (temp > 0) {
            System.out.println("Ice");
        } else {
            System.out.println("Water");
        }
    }
}`, "> 0", "<= 0"],
    }),
  loops: challenge(
    "A player earns 2 stars on each of 4 turns. Print the total stars.", "8",
    {
      "meaning": "The player ends up with only 2 stars.",
      "cause": "Each turn replaces the old score with 2. Earlier turns disappear.",
      "hint": "Trace turn two. Does the new score include the first two stars?",
      "steps": [
        "Keep the starting score at zero outside the loop.",
        "Change = to += inside the loop so each turn adds two stars."
      ],
      "avoid": "Write down the score after each turn. It should grow each time."
    }, {
      python: [`stars = 0
for turn in range(4):
    stars = 2
print(stars)`, "stars = 2", "stars += 2"],
      go: [`package main
import "fmt"

func main() {
    stars := 0
    for turn := 0; turn < 4; turn++ {
        stars = 2
    }
    fmt.Println(stars)
}`, "stars = 2", "stars += 2"],
      rust: [`fn main() {
    let mut stars = 0;
    for _turn in 0..4 {
        stars = 2;
    }
    println!("{}", stars);
}`, "stars = 2", "stars += 2"],
      java: [`class Main {
    public static void main(String[] args) {
        int stars = 0;
        for (int turn = 0; turn < 4; turn++) {
            stars = 2;
        }
        System.out.println(stars);
    }
}`, "stars = 2", "stars += 2"],
    }),
  recursion: challenge(
    "A staircase has rows of 1, 2, 3 and 4 bricks. Use the smaller staircase to count all the bricks.", "10",
    {
      "meaning": "The program counts one extra brick.",
      "cause": "The stopping rule gives one brick to a staircase with no rows. Every later answer includes that extra brick.",
      "hint": "Think about the smallest staircase. How many bricks are in zero rows?",
      "steps": [
        "Find the line that handles zero rows.",
        "Return 0 there. Leave the step that adds the next row alone."
      ],
      "avoid": "Check the result for zero rows and one row before trying four."
    }, {
      python: [`def bricks(rows):
    if rows == 0:
        return 1
    return rows + bricks(rows - 1)

print(bricks(4))`, "return 1", "return 0"],
      go: [`package main
import "fmt"

func bricks(rows int) int {
    if rows == 0 { return 1 }
    return rows + bricks(rows - 1)
}

func main() {
    fmt.Println(bricks(4))
}`, "return 1", "return 0"],
      rust: [`fn bricks(rows: i32) -> i32 {
    if rows == 0 { return 1; }
    rows + bricks(rows - 1)
}

fn main() {
    println!("{}", bricks(4));
}`, "return 1", "return 0"],
      java: [`class Main {
    static int bricks(int rows) {
        if (rows == 0) return 1;
        return rows + bricks(rows - 1);
    }

    public static void main(String[] args) {
        System.out.println(bricks(4));
    }
}`, "return 1", "return 0"],
    }),
  concurrency: challenge(
    "A background job prepares a weather report. Wait for it to finish and print Ready once.", "Ready",
    {
      "meaning": "The main program does not get the finished report.",
      "cause": "The main program waits at the wrong time.",
      "hint": "Check when the weather job starts and when the main program waits.",
      "steps": [
        "Find the line that controls the worker.",
        "Start the job before waiting for its result."
      ],
      "avoid": "Check that each job can finish before another job waits for it."
    }, {
      python: [`from threading import Thread

def forecast():
    print("Ready")

worker = Thread(target=forecast)
worker.join()
worker.start()`, "worker.join()\nworker.start()", "worker.start()\nworker.join()", {
        "meaning": "Python cannot wait for a job that has not started.",
        "cause": "join() runs before start().",
        "hint": "You called join() before start(). Start the thread first.",
        "steps": [
          "Move worker.start() above worker.join().",
          "Call join() after the job starts so the main program waits."
        ]
      }],
      go: [`package main
import "fmt"

func main() {
    report := make(chan string)
    go func() {
        report <- "Ready"
    }()
    fmt.Println(report)
}`, "Println(report)", "Println(<-report)", {
        "meaning": "The screen shows a channel address instead of Ready.",
        "cause": "A channel carries a message. Printing the channel itself does not take the message out.",
        "hint": "Print the message inside report. Use the receive arrow to wait for it.",
        "steps": [
          "Find the channel that carries the word Ready.",
          "Use <-report inside Println to receive the word."
        ]
      }],
      rust: [`use std::thread;

fn main() {
    let worker = thread::spawn(|| "Ready");
    let report = worker;
    println!("{}", report);
}`, "report = worker;", "report = worker.join().unwrap();", {
        "meaning": "Rust cannot print a job as text.",
        "cause": "worker is a handle, a way to reach the running job. It is not the word the job returns.",
        "hint": "Wait with join() and take the text out of the result before printing it.",
        "steps": [
          "Call worker.join() to wait for the job.",
          "Use unwrap() to take the word from a successful result before printing it."
        ]
      }],
      java: [`class Main {
    public static void main(String[] args) throws Exception {
        java.util.concurrent.FutureTask<String> report =
            new java.util.concurrent.FutureTask<>(() -> "Ready");
        Thread worker = new Thread(report);
        worker.start();
        System.out.println(worker.get());
    }
}`, "worker.get()", "report.get()", {
        "meaning": "Java says it cannot find get() on the thread.",
        "cause": "The thread runs the job. The task named report holds the result.",
        "hint": "Call get() on the task that holds the result, not on the thread.",
        "steps": [
          "Keep worker.start() so the task can run.",
          "Use report.get() to wait for and read the word."
        ]
      }],
    }),
  borrowing: challenge(
    "A ranger shares a trail map with a reader. Rename Oak to Pine on the original map. Print the first trail through the reader.", "Pine",
    {
      meaning: "The reader still shows Oak.",
      cause: "The reader got a separate copy of the map. Changing the original cannot change that copy.",
      hint: "Look at the line that creates view. Does it share the map or make a new copy?",
      steps: ["Find where view gets a copy of trails.", "Let view refer to the same list so it sees the new name."],
      avoid: "Decide whether the reader needs the latest values or a copy of the old ones.",
    }, {
      python: [`trails = ["Oak", "Lake"]
view = trails.copy()
trails[0] = "Pine"
print(view[0])`, "trails.copy()", "trails"],
      go: [`package main
import "fmt"

func main() {
    trails := [2]string{"Oak", "Lake"}
    view := trails
    trails[0] = "Pine"
    fmt.Println(view[0])
}`, "view := trails", "view := &trails", {
        steps: ["Go copies the whole array when you assign it to view.", "Use &trails to point to the original array instead."],
      }],
      rust: [`fn main() {
    let mut trails = ["Oak", "Lake"];
    let view = &trails;
    trails[0] = "Pine";
    println!("{}", view[0]);
}`, "    let view = &trails;\n    trails[0] = \"Pine\";", "    trails[0] = \"Pine\";\n    let view = &trails;", {
        meaning: "Rust cannot change the map while the reader still needs it.",
        cause: "The reader borrows the list before the name changes and uses it afterwards.",
        hint: "The reader still needs the list. Finish renaming the trail before you create view.",
        steps: ["Move the line that sets Pine above the line that creates view.", "Borrow the updated list with &trails and print its first item."],
        avoid: "Finish your edits before lending the list to a reader.",
      }],
      java: [`class Main {
    public static void main(String[] args) {
        String[] trails = {"Oak", "Lake"};
        String[] view = trails.clone();
        trails[0] = "Pine";
        System.out.println(view[0]);
    }
}`, "trails.clone()", "trails"],
    }),
  oop: challenge(
    "A robot starts with 3 energy units. Each move costs one unit. Move once and print the energy left.", "2",
    {
      "meaning": "The robot gains energy when it moves.",
      "cause": "The move action adds one to the stored energy. A move should use one unit.",
      "hint": "Look inside the move action. Does a move spend energy or add it?",
      "steps": [
        "Find the line inside move that changes energy.",
        "Use -= instead of += to take one unit away."
      ],
      "avoid": "Check the value before and after one action. A cost should reduce it."
    }, {
      python: [`class Robot:
    def __init__(self):
        self.energy = 3

    def move(self):
        self.energy += 1

bot = Robot()
bot.move()
print(bot.energy)`, "energy += 1", "energy -= 1"],
      go: [`package main
import "fmt"

type Robot struct { energy int }

func (bot *Robot) move() {
    bot.energy += 1
}

func main() {
    bot := Robot{energy: 3}
    bot.move()
    fmt.Println(bot.energy)
}`, "energy += 1", "energy -= 1"],
      rust: [`struct Robot { energy: i32 }

impl Robot {
    fn move_once(&mut self) {
        self.energy += 1;
    }
}

fn main() {
    let mut bot = Robot { energy: 3 };
    bot.move_once();
    println!("{}", bot.energy);
}`, "energy += 1", "energy -= 1"],
      java: [`class Main {
    public static void main(String[] args) {
        Robot bot = new Robot();
        bot.move();
        System.out.println(bot.energy);
    }
}

class Robot {
    int energy = 3;
    void move() {
        energy += 1;
    }
}`, "energy += 1", "energy -= 1"],
    }),
};

export function getChallenge(topic: string, language: Lang) {
  return Object.hasOwn(challenges, topic) ? challenges[topic](language) : undefined;
}
