export const LANGS = ["python", "go", "rust", "java"] as const;
export type Lang = (typeof LANGS)[number];
type Line = [code: string, explain: string];
export interface Topic {
  id: string; title: string; realWorld: string;
  code: Partial<Record<Lang, Line[]>>;
  bridge: string; // "I know Python, teach me Go"
  predict: { question: string; answer: string };
  fix: Partial<Record<Lang, string>>; expected: string;
}

export const TOPICS: Topic[] = [
  { id: "variables", title: "Variables", realWorld: "Tracking a cart total",
    code: {
      python: [["price = 40", "Name a value"], ["qty = 2", "Another one"], ["print(price * qty)", "Prints 80"]],
      go: [["package main", "Runnable program"], ['import "fmt"', "Printing package"], ["func main() {", "Start here"], ["\tprice, qty := 40, 2", ":= declares and infers"], ["\tfmt.Println(price * qty)", "Prints 80"], ["}", "End"]],
    },
    bridge: "Go fixes a variable's type when declared; Python names can be rebound to any type.",
    predict: { question: "What does it print?", answer: "80" },
    fix: { python: 'price = "40"\nprint(price + 40)', go: 'package main\nimport "fmt"\nfunc main() {\n\tvar price int = "40"\n\tfmt.Println(price + 40)\n}' },
    expected: "80" },
  { id: "loops", title: "Loops", realWorld: "Adding up daily sales",
    code: {
      python: [["total = 0", "Running sum"], ["for i in range(1, 4):", "i is 1, 2, 3"], ["    total += i", "Add each"], ["print(total)", "Prints 6"]],
      go: [["package main", "Program"], ['import "fmt"', "Printing"], ["func main() {", "Entry"], ["\ttotal := 0", "Running sum"], ["\tfor i := 1; i <= 3; i++ {", "Go's only loop keyword"], ["\t\ttotal += i", "Add each"], ["\t}", "Loop ends"], ["\tfmt.Println(total)", "Prints 6"], ["}", "End"]],
    },
    bridge: "Go has no while or range(1, 4): one for keyword does it.",
    predict: { question: "Final total?", answer: "6" },
    fix: { rust: 'fn main() {\n    let total = 0;\n    for i in 1..=3 { total += i; }\n    println!("{total}");\n}' },
    expected: "6" },
  { id: "recursion", title: "Recursion", realWorld: "Walking nested folders",
    code: {
      python: [["def fact(n):", "Define"], ["    if n <= 1: return 1", "Base case stops it"], ["    return n * fact(n - 1)", "Calls itself"], ["print(fact(4))", "Prints 24"]],
      go: [["package main", "Program"], ['import "fmt"', "Printing"], ["func fact(n int) int {", "Typed input and output"], ["\tif n <= 1 { return 1 }", "Base case"], ["\treturn n * fact(n-1)", "Calls itself"], ["}", "End"], ["func main() { fmt.Println(fact(4)) }", "Prints 24"]],
      rust: [["fn fact(n: u64) -> u64 {", "Typed function"], ["    if n <= 1 { return 1; }", "Base case"], ["    n * fact(n - 1)", "Last expression is returned"], ["}", "End"], ['fn main() { println!("{}", fact(4)); }', "Prints 24"]],
      java: [["public class Main {", "Code lives in a class"], ["  static int fact(int n) {", "Static method"], ["    if (n <= 1) return 1;", "Base case"], ["    return n * fact(n - 1);", "Calls itself"], ["  }", "End"], ["  public static void main(String[] a) { System.out.println(fact(4)); }", "Prints 24"], ["}", "End class"]],
    },
    bridge: "Same idea everywhere; Go, Rust and Java make you declare types.",
    predict: { question: "fact(4) prints?", answer: "24" },
    fix: { python: "def fact(n):\n    return n * fact(n - 1)\nprint(fact(4))" },
    expected: "24" },
  { id: "concurrency", title: "Goroutines and threads", realWorld: "Downloading files at once",
    code: {
      python: [["from threading import Thread", "Thread type"], ["t = Thread(target=print, args=('done',))", "Describe the work"], ["t.start()", "Run it"], ["t.join()", "Wait for it"]],
      go: [["package main", "Program"], ['import "fmt"', "Printing"], ["func main() {", "Entry"], ["\tch := make(chan string)", "A channel"], ['\tgo func() { ch <- "done" }()', "Goroutine sends"], ["\tfmt.Println(<-ch)", "Main waits and receives"], ["}", "End"]],
    },
    bridge: "go f() starts a lightweight task; channels pass data and synchronise.",
    predict: { question: "What is printed?", answer: "done" },
    fix: { go: 'package main\nimport "fmt"\nfunc main() {\n\tch := make(chan string)\n\tch <- "done"\n\tfmt.Println(<-ch)\n}' },
    expected: "done" },
];

export const COMBINED = { needs: 4, task: "Write fact(n), loop from 1 to 4, and print the sum of the factorials.", expected: "33" };
export const findTopic = (id: string) => TOPICS.find((t) => t.id === id);
