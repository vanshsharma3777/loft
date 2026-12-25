export const LANGS = ["python", "go", "rust", "java"] as const;
export type Lang = (typeof LANGS)[number];
type Line = [code: string, explain: string];
export interface Topic {
  id: string;
  title: string;
  realWorld: string;
  code: Partial<Record<Lang, Line[]>>;
  bridge: string; // "I know Python, teach me Go"
  predict: { question: string; answer: string };
  fix: Partial<Record<Lang, string>>;
  expected: string;
}

export const TOPICS: Topic[] = [
  {
    id: "variables",
    title: "Variables",
    realWorld: "Tracking a cart total",
    code: {
      python: [
        ["price = 40", "Name a value"],
        ["qty = 2", "Another one"],
        ["print(price * qty)", "Prints 80"],
      ],
      go: [
        ["package main", "Runnable program"],
        ['import "fmt"', "Printing package"],
        ["func main() {", "Start here"],
        ["\tprice, qty := 40, 2", ":= declares and infers"],
        ["\tfmt.Println(price * qty)", "Prints 80"],
        ["}", "End"],
      ],
    },
    bridge:
      "Go fixes a variable's type when declared; Python names can be rebound to any type.",
    predict: { question: "What does it print?", answer: "80" },
    fix: {
      python: 'price = "40"\nprint(price + 40)',
      go: 'package main\nimport "fmt"\nfunc main() {\n\tvar price int = "40"\n\tfmt.Println(price + 40)\n}',
    },
    expected: "80",
  },
  {
    id: "loops",
    title: "Loops",
    realWorld: "Adding up daily sales",
    code: {
      python: [
        ["total = 0", "Running sum"],
        ["for i in range(1, 4):", "i is 1, 2, 3"],
        ["    total += i", "Add each"],
        ["print(total)", "Prints 6"],
      ],
      go: [
        ["package main", "Program"],
        ['import "fmt"', "Printing"],
        ["func main() {", "Entry"],
        ["\ttotal := 0", "Running sum"],
        ["\tfor i := 1; i <= 3; i++ {", "Go's only loop keyword"],
        ["\t\ttotal += i", "Add each"],
        ["\t}", "Loop ends"],
        ["\tfmt.Println(total)", "Prints 6"],
        ["}", "End"],
      ],
    },
    bridge: "Go has no while or range(1, 4): one for keyword does it.",
    predict: { question: "Final total?", answer: "6" },
    fix: {
      rust: 'fn main() {\n    let total = 0;\n    for i in 1..=3 { total += i; }\n    println!("{total}");\n}',
    },
    expected: "6",
  },
  {
    id: "recursion",
    title: "Recursion",
    realWorld: "Walking nested folders",
    code: {
      python: [
        ["def fact(n):", "Define"],
        ["    if n <= 1: return 1", "Base case stops it"],
        ["    return n * fact(n - 1)", "Calls itself"],
        ["print(fact(4))", "Prints 24"],
      ],
      go: [
        ["package main", "Program"],
        ['import "fmt"', "Printing"],
        ["func fact(n int) int {", "Typed input and output"],
        ["\tif n <= 1 { return 1 }", "Base case"],
        ["\treturn n * fact(n-1)", "Calls itself"],
        ["}", "End"],
        ["func main() { fmt.Println(fact(4)) }", "Prints 24"],
      ],
      rust: [
        ["fn fact(n: u64) -> u64 {", "Typed function"],
        ["    if n <= 1 { return 1; }", "Base case"],
        ["    n * fact(n - 1)", "Last expression is returned"],
        ["}", "End"],
        ['fn main() { println!("{}", fact(4)); }', "Prints 24"],
      ],
      java: [
        ["public class Main {", "Code lives in a class"],
        ["  static int fact(int n) {", "Static method"],
        ["    if (n <= 1) return 1;", "Base case"],
        ["    return n * fact(n - 1);", "Calls itself"],
        ["  }", "End"],
        [
          "  public static void main(String[] a) { System.out.println(fact(4)); }",
          "Prints 24",
        ],
        ["}", "End class"],
      ],
    },
    bridge: "Same idea everywhere; Go, Rust and Java make you declare types.",
    predict: { question: "fact(4) prints?", answer: "24" },
    fix: { python: "def fact(n):\n    return n * fact(n - 1)\nprint(fact(4))" },
    expected: "24",
  },
  {
    id: "concurrency",
    title: "Goroutines and threads",
    realWorld: "Downloading files at once",
    code: {
      python: [
        ["from threading import Thread", "Thread type"],
        ["t = Thread(target=print, args=('done',))", "Describe the work"],
        ["t.start()", "Run it"],
        ["t.join()", "Wait for it"],
      ],
      go: [
        ["package main", "Program"],
        ['import "fmt"', "Printing"],
        ["func main() {", "Entry"],
        ["\tch := make(chan string)", "A channel"],
        ['\tgo func() { ch <- "done" }()', "Goroutine sends"],
        ["\tfmt.Println(<-ch)", "Main waits and receives"],
        ["}", "End"],
      ],
    },
    bridge:
      "go f() starts a lightweight task; channels pass data and synchronise.",
    predict: { question: "What is printed?", answer: "done" },
    fix: {
      go: 'package main\nimport "fmt"\nfunc main() {\n\tch := make(chan string)\n\tch <- "done"\n\tfmt.Println(<-ch)\n}',
    },
    expected: "done",
  },
];

export const COMBINED = {
  needs: 4,
  task: "Write fact(n), loop from 1 to 4, and print the sum of the factorials.",
  expected: "33",
};
export const findTopic = (id: string) => TOPICS.find((t) => t.id === id);
TOPICS.push({
  id: "borrowing",
  title: "Borrowing",
  realWorld: "Updating a shared string safely",
  code: {
    rust: [
      ["fn main() {", "Start the program"],
      ['    let mut s = String::from("hi");', "Create an owned string"],
      ['    s.push_str("!");', "Append before borrowing"],
      ["    let view = &s;", "Borrow a read-only view"],
      ['    println!("{}", view);', "Print the borrowed string"],
      ["}", "Release the string"],
    ],
  },
  bridge:
    "Python allows aliases while changing an object. Rust requires exclusive access for mutation.",
  predict: { question: "What does view print?", answer: "hi!" },
  fix: {
    rust: 'fn main() {\n    let mut s = String::from("hi");\n    let view = &s;\n    s.push_str("!");\n    println!("{}", view);\n}',
  },
  expected: "hi!",
});
export const names = {java:"Java",go:"Go",python:"Python",rust:"Rust"};
export const languages=Object.keys(names) as Lang[];
function java(body:Line[]):Line[]{return [
 ["class Main {","Group the program inside Main."],
 ["  public static void main(String[] args) {","Java starts here."],
 ...body.map(([s,e]):Line=>["    "+s,e]),
 ["  }","Finish main."],["}","Close the class."]
]}
const [variables,loops,recursion,concurrency]=TOPICS;
variables.code.java=java([["int price = 40;","One ticket costs 40."],["int qty = 2;","Buy two tickets."],["System.out.println(price * qty);","Multiply to get the bill."]]);
variables.code.rust=[["fn main() {","Start here."],["    let price = 40;","Bind the ticket price."],["    let qty = 2;","Bind the number of tickets."],['    println!("{}", price * qty);',"Print their product."],["}","End main."]];
variables.bridge="Python names can change type. Java uses int here, while Go and Rust infer an integer type. Rust bindings are immutable by default.";
loops.bridge="Python range stops before 4. Java and Go check i <= 3. Rust includes both endpoints with 1..=3.";
loops.code.rust=[["fn main() {","Start here."],["    let mut total = 0;","Allow the running total to change."],["    for i in 1..=3 {","Visit 1, 2 and 3."],["        total += i;","Add today's sales."],["    }","Move to the next day."],['    println!("{}", total);',"Display total sales."],["}","Finish."]];
const sum=(body:Line[])=>java([["int total = 0;","Start with an empty register."],...body,["System.out.println(total);","Print the sum after the loop."]]);
export const javaLoops=[
 {title:"for",lines:sum([["for (int i = 1; i <= 3; i++) {","Start at 1. Check before each pass and increment afterwards."],["    total += i;","Add today's sales to the register."],["}","Repeat until i reaches 4."]])},
 {title:"Enhanced for",lines:sum([["int[] sales = {1, 2, 3};","Store each day's sales."],["for (int amount : sales) {","Take each value directly, without an index."],["    total += amount;","Add this amount."],["}","Stop when no entries remain."]])},
 {title:"while",lines:sum([["int i = 1;","Begin on day one."],["while (i <= 3) {","Check first. If false, skip the body entirely."],["    total += i;","Record the day's sales."],["    i++;","Advance the day to avoid an infinite loop."],["}","Check again."]])},
 {title:"do … while",lines:sum([["int i = 1;","A first sale is guaranteed."],["do {","Run once before testing."],["    total += i;","Add the current sale."],["    i++;","Advance to the next sale."],["} while (i <= 3);","Repeat only if another sale remains."]])}
];
loops.code.java=javaLoops[0].lines;
recursion.realWorld="Counting ways to arrange four books";
concurrency.title="Concurrency";
concurrency.realWorld="Waiting for a background job to finish";
concurrency.fix.python='from threading import Thread\nt = Thread(target=print, args=("done",))\nt.join()';
TOPICS.push({id:"oop",title:"OOP",realWorld:"Keeping a bank balance private",code:{java:[
 ...java([["Account a = new Account();","Create one account object."],["a.deposit(50);","Deposit 50."],["a.deposit(-10);","The guard ignores this invalid deposit."],["System.out.println(a.getBalance());","Read the protected balance."]]),
 ["class Account {","A class defines the data and behavior of one account."],
 ["  private int balance;","Each object starts at zero. Outside code cannot directly change this field."],
 ["  void deposit(int amount) {","Expose a method for deposits."],
 ["    if (amount > 0) balance += amount;","Reject negative deposits inside the object."],
 ["  }","Finish the method."],
 ["  int getBalance() { return balance; }","Allow reading without exposing the field."],
 ["}","Finish the account blueprint."],

]},bridge:"",predict:{question:"What balance is printed?",answer:"50"},expected:"50",fix:{}});
export function examples(topic:Topic,lang:Lang){
 return topic===loops && lang==="java"?javaLoops:[{title:topic.title,lines:topic.code[lang]!}];
}
for(const topic of TOPICS) for(const lang of languages){
 const lines=topic.code[lang];
 if(!lines||topic.fix[lang]) continue;
 const source=lines.map(x=>x[0]).join("\n");
 topic.fix[lang]=topic===variables?source.replace("price * qty","price + qty"):topic===loops?source.replace("+= i","-= i"):topic===recursion?source.replace(/n\s*-\s*1/,"n"):source.replace("amount > 0","amount != 0");
}
