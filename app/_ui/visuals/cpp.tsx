import type { Flow } from "./flows";
import { boxes, positions, slider, choices, lesson, type Row, type Step, type Value } from "./trace";

const label = (text: string) => <small>{text}</small>;
const link = (text: string, on = true) => <div className="arrow" data-on={on}>{text}</div>;
const empty = (text: string) => <div className="traceBox">{text}</div>;

const references = lesson(
  "A reference is a second name for one box. Watch every name show the same number, then change the bonus.",
  slider("Bonus", 5, 0, 20), "score += 5", n => "score += " + n,
  n => {
    const scene = (value: number, names: string, text: string, on = true) => <>
      {label("Names for the box")}
      <div className="chip" key={names}>{names}</div>
      {link("▼ all mean the same box", on)}
      {boxes(on ? 0 : -1, ["one int box", value])}
      {boxes(-1, ["Output", text])}
    </>;
    return [
      [/int points/, "Make one box and put 40 in it. So far it has one name.", scene(40, "points", "—")],
      [/int& nickname/, "nickname is tied to the same box. Nothing is copied.", scene(40, "points · nickname", "—")],
      [/nickname \+=/, "Add 10 through nickname. Reading points would now give 50.", scene(50, "points · nickname", "—")],
      [/addBonus\(points\)/, "Call the function with points.", scene(50, "points · nickname", "—")],
      [/void addBonus/, "score becomes a third name for that same box.", scene(50, "points · nickname · score", "—")],
      [/score \+=/, `Add ${n} through score. The box now holds ${50 + n}.`, scene(50 + n, "points · nickname · score", "—")],
      [/std::cout/, `The function has ended, so the name score is gone. Print ${50 + n}.`, scene(50 + n, "points · nickname", String(50 + n))],
    ];
  }, n => String(50 + n),
);

const pointers = lesson(
  "The pointer box holds an address, and the arrow shows where it leads. 0x10 is a made-up address; real ones differ on each run.",
  slider("Tickets", 3, 1, 9), "tickets = 3", n => "tickets = " + n,
  n => {
    const scene = (count: number, pointer: "none" | "where" | "stock", active: number, out = "—") => <>
      {label("The pointer")}
      {pointer === "none" ? empty("No pointer yet") : boxes(active === 1 ? 0 : -1,
        [pointer === "stock" ? "stock (copy of where)" : "where", "0x10"])}
      {link("▼ points to address 0x10", pointer !== "none")}
      {boxes(active === 0 ? 0 : -1, ["tickets · lives at 0x10", count])}
      {boxes(-1, ["Output", out])}
    </>;
    return [
      [/int tickets/, `Make a box holding ${n}. It has an address, shown as 0x10.`, scene(n, "none", 0)],
      [/int\* where/, "&tickets gets that address. Store it in where.", scene(n, "where", 1)],
      [/sell\(where\)/, "Pass the address to sell. The number is not copied.", scene(n, "where", 1)],
      [/stock != nullptr/, "The pointer holds a real address, so it is safe to follow.", scene(n, "stock", 1)],
      [/\*stock -= 1/, `Follow the arrow and lower the number: ${n} becomes ${n - 1}.`, scene(n - 1, "stock", 0)],
      [/std::cout/, `tickets and *where read the same box, so both print ${n - 1}.`, scene(n - 1, "where", 0, `${n - 1} ${n - 1}`)],
    ];
  }, n => `${n - 1} ${n - 1}`,
);

const memory = lesson(
  "Top: the stack, which cleans itself. Bottom: the heap, which you must give back. Change how many boxes are requested.",
  slider("Seats", 3, 1, 5), "seats = 3", n => "seats = " + n,
  n => {
    const scene = (filled: number, total: number, state: "none" | "live" | "freed", active = -1) => <>
      {label("Stack · automatic")}
      {boxes(-1, ["seats", n], ["marks", state === "none" ? "—" : state === "live" ? "→ heap" : filled < 0 ? "nullptr" : "old address"], ["total", total])}
      {link("▼ marks leads to the heap", state === "live")}
      {label("Heap · you manage it")}
      {state === "live"
        ? positions(Array.from({ length: n }, (_, i) => i < filled ? (i + 1) * 10 : "?"), active)
        : empty(state === "none" ? "Nothing requested yet" : "Returned with delete[]")}
    </>;
    const sum = 5 * n * (n + 1);
    return [
      [/int seats/, `Store ${n} on the stack.`, scene(0, 0, "none")],
      [/new int/, `Ask the heap for ${n} boxes. Their values are unknown until written.`, scene(0, 0, "live")],
      ...Array.from({ length: n }, (_, i): Step => [/marks\[i\] =/,
        `Write ${(i + 1) * 10} into box ${i} and add it. total is ${5 * (i + 1) * (i + 2)}.`,
        scene(i + 1, 5 * (i + 1) * (i + 2), "live", i)]),
      [/delete\[\]/, "Give the row back. marks still holds the old address, which must not be used.", scene(0, sum, "freed")],
      [/marks = nullptr/, "Empty the pointer so the old address cannot be used by mistake.", scene(-1, sum, "freed")],
      [/std::cout/, `total lives on the stack, so printing ${sum} is safe.`, scene(-1, sum, "freed")],
    ];
  }, n => String(5 * n * (n + 1)),
);

const collections = lesson(
  "The vector is shown by position and the map by key. Change the new mark for Vansh.",
  slider("New mark", 96, 0, 100), '"Vansh"] = 96', n => '"Vansh"] = ' + n,
  n => {
    const scene = (names: string[], marks: Row[], at = -1, key = -1, out = "—") => <>
      {label("students · vector")}
      {positions(names, at)}
      {label("marks · map (sorted by key)")}
      {marks.length ? boxes(key, ...marks) : empty("Empty map")}
      {boxes(-1, ["Output", out])}
    </>;
    const two = ["Vansh", "Aman"], three = [...two, "Rahul"], left = ["Vansh", "Rahul"];
    const both: Row[] = [["Aman", 85], ["Vansh", 90]];
    const updated: Row[] = [["Aman", 85], ["Vansh", n]];
    return [
      [/vector<std::string> students/, "Make a vector with two names.", scene(two, [])],
      [/push_back/, "Add Rahul at the end, index 2.", scene(three, [], 2)],
      [/map<std::string, int> marks/, "Make an empty map.", scene(three, [])],
      [/marks\["Vansh"\] =/, "Save 90 under the key Vansh.", scene(three, [["Vansh", 90]], -1, 0), 1],
      [/marks\["Aman"\] =/, "Save 85 under Aman. It sorts before Vansh.", scene(three, both, -1, 0)],
      [/marks\["Vansh"\] =/, `The key exists, so 90 is replaced by ${n}.`, scene(three, updated, -1, 1), 2],
      [/students\.erase/, "Remove index 1. Rahul shifts left.", scene(left, updated, 1)],
      [/marks\.erase/, "Remove the Aman pair.", scene(left, [["Vansh", n]])],
      [/std::cout/, `Read index 1 and the key Vansh: Rahul ${n}.`, scene(left, [["Vansh", n]], 1, 0, "Rahul " + n)],
    ];
  }, n => "Rahul " + n,
);

const scans = ["Asha", "Ben", "Chen"];
const sets = lesson(
  "Choose who is scanned last. A new name joins the set; a repeat is ignored.",
  choices("Last scan", scans), 'lateScan = "Asha"', n => `lateScan = "${scans[n]}"`,
  n => {
    const scene = (items: string[], incoming: string, verdict: string, out = "—") => <>
      {label("Being scanned")}
      <div className="chip" key={incoming + verdict}>{incoming}</div>
      {link(verdict)}
      {label("guests · set")}
      <div className="object">{items.length ? items.map(name => <div key={name} className="node" data-on={name === incoming}><span>{name}</span></div>) : empty("Empty set")}</div>
      {boxes(-1, ["size", items.length], ["Output", out])}
    </>;
    const final = n === 2 ? scans : scans.slice(0, 2);
    return [
      [/set<std::string> guests/, "Start with an empty set.", scene([], "—", "nothing yet")],
      [/insert\("Asha"\)/, "Asha is new, so she is added.", scene(["Asha"], "Asha", "▼ new: added")],
      [/insert\("Ben"\)/, "Ben is new, so he is added.", scene(["Asha", "Ben"], "Ben", "▼ new: added")],
      [/lateScan =/, `The next pass belongs to ${scans[n]}.`, scene(["Asha", "Ben"], scans[n], "▼ waiting at the door")],
      [/insert\(lateScan\)/, n === 2 ? "Chen is new, so the set grows." : `${scans[n]} is already inside, so nothing changes.`,
        scene(final, scans[n], n === 2 ? "▼ new: added" : "✕ repeat: ignored")],
      [/std::cout/, `There are ${final.length} different guests, and count("Ben") is 1.`, scene(final, "Ben", "? is Ben inside: yes", final.length + " 1")],
    ];
  }, n => (n === 2 ? 3 : 2) + " 1",
);

const iterators = lesson(
  "The marker ▲ is the iterator. It moves one item at a time and stops at end, which is after the last item.",
  slider("Third score", 3, 0, 20), "2, 3}", n => `2, ${n}}`,
  n => {
    const start = [1, 2, n];
    const scene = (values: number[], at: number, total: number) => <>
      {label("scores · vector")}
      {positions([...values, "end"], at)}
      {link(at < 0 ? "no iterator yet" : at === 3 ? "▲ it == end(): stop" : `▲ it is at position ${at}`, at >= 0)}
      {boxes(at >= 0 && at < 3 ? 1 : -1, ["total", total], ["*it", at >= 0 && at < 3 ? values[at] : "—"])}
    </>;
    let total = 0;
    const values = [...start];
    const steps: Step[] = [
      [/scores = \{/, "Store three scores. end is a marker, not a score.", scene(start, -1, 0)],
    ];
    start.forEach((score, i) => {
      steps.push([/for \(auto it/, i ? "Move forward one item. It is not end yet." : "Put the iterator on the first item.", scene([...values], i, total)]);
      values[i] = score * 2;
      steps.push([/\*it \*= 2/, `Double the item under the iterator: ${score} becomes ${score * 2}.`, scene([...values], i, total)]);
      total += values[i];
      steps.push([/total \+= \*it/, `Add ${values[i]}. total is ${total}.`, scene([...values], i, total)]);
    });
    steps.push([/for \(auto it/, "The iterator reaches end, so the loop stops.", scene([...values], 3, total)]);
    steps.push([/std::cout/, `Print ${total}.`, scene([...values], 3, total)]);
    return steps;
  }, n => String(6 + 2 * n),
);

const algorithms = lesson(
  "Each step calls one ready-made algorithm. Change the first time and see the order, position and total update.",
  slider("First time", 72, 50, 99), "{72,", n => `{${n},`,
  n => {
    const raw = [n, 55, 64, 58];
    const sorted = [...raw].sort((a, b) => a - b);
    const position = sorted.indexOf(64);
    const total = raw.reduce((a, b) => a + b, 0);
    const scene = (items: number[], at: number, pos: string | number, sum: string | number, out = "—") => <>
      {label("times")}
      {positions(items, at)}
      {boxes(-1, ["position", pos], ["total", sum], ["Output", out])}
    </>;
    return [
      [/times = \{/, "Store the times in the order they arrived.", scene(raw, -1, "—", "—")],
      [/std::sort/, "sort puts the smallest first.", scene(sorted, 0, "—", "—")],
      [/std::find/, `find checks from the left and stops at the first 64.`, scene(sorted, position, "—", "—")],
      [/int position/, `64 is ${position} steps from the start.`, scene(sorted, position, position, "—")],
      [/std::accumulate/, `accumulate adds ${sorted.join(" + ")} = ${total}.`, scene(sorted, -1, position, total)],
      [/std::cout/, "Print the first item, the position and the total.", scene(sorted, 0, position, total, `${sorted[0]} ${position} ${total}`)],
    ];
  }, n => `${Math.min(n, 55)} ${[n, 55, 64, 58].sort((a, b) => a - b).indexOf(64)} ${n + 177}`,
);

const screen = (value: string | number = "—", on = false) => boxes(on ? 0 : -1, ["Output", value]);
const object = (name: string, ...rows: Row[]) => <div className="object"><b>{name}</b>{boxes(-1, ...rows)}</div>;
const lit = (name: string, active: number, ...rows: Row[]) => <div className="object"><b>{name}</b>{boxes(active, ...rows)}</div>;
const paths = (taken: number, ...names: [string, string][]) => <div className="branches">{names.map(([name, value], i) =>
  <div key={name} className="node" data-on={taken === i}><span>{name}</span><strong>{taken < 0 ? value : taken === i ? value : "skipped"}</strong></div>)}</div>;
const chip = (text: string) => <div className="chip" key={text}>{text}</div>;

const people = ["Mira", "Ravi", "Zoya"];
const strings = lesson(
  "Joining makes a new string and leaves the parts as they were. Choose a name.",
  choices("Name", people), 'name = "Mira"', n => `name = "${people[n]}"`,
  n => {
    const name = people[n];
    const scene = (badge: string, at: number, out?: string) => <>
      {boxes(at === 0 ? 0 : -1, ["name", `"${name}"`])}
      {link(`▼ "Hi " + name`, at >= 1)}
      {boxes(at === 1 ? 0 : -1, ["badge", badge])}
      {screen(out, at === 2)}
    </>;
    return [
      [/name = /, `Store the text ${name} in name.`, scene("—", 0)],
      [/badge = /, "Put Hi and a space in front of the name. The result is a new string.", scene(`"Hi ${name}"`, 1)],
      [/std::cout/, "Print the badge.", scene(`"Hi ${name}"`, 2, "Hi " + name)],
    ];
  }, n => "Hi " + people[n],
);

const conditions = lesson(
  "Only one of the two paths runs. Try 49 and 50 to see the edge.",
  slider("Order total", 50, 0, 100), "total = 50;", n => `total = ${n};`,
  n => {
    const yes = n >= 50;
    const scene = (stage: number) => <>
      {boxes(stage === 0 ? 0 : -1, ["total", n])}
      {boxes(stage === 1 ? 0 : -1, [`${n} >= 50 ?`, stage ? String(yes) : "?"])}
      {link("▼ pick one path", stage > 0)}
      {paths(stage === 2 ? (yes ? 0 : 1) : -1, ["if (true)", "Free"], ["else (false)", "Paid"])}
    </>;
    return [
      [/int total/, `Store ${n} in total.`, scene(0)],
      [/if \(total/, `Is ${n} at least 50? The answer is ${yes}.`, scene(1)],
      [yes ? /"Free/ : /"Paid/, `Print ${yes ? "Free" : "Paid"}. The other path never runs.`, scene(2)],
    ];
  }, n => (n >= 50 ? "Free" : "Paid"),
);

const drinks = ["Water", "Coffee", "Tea"];
const switchFlow = lesson(
  "switch jumps straight to the matching case. Any other number goes to default.",
  { label: "Choice", initial: 2, options: [1, 2, 3, 4] }, "choice = 2", n => "choice = " + n,
  n => {
    const hit = n === 1 ? 0 : n === 2 ? 1 : 2;
    const out = ["Coffee", "Tea", "Water"][hit];
    const scene = (found: boolean) => <>
      {chip("choice = " + n)}
      {link("▼ jump to the match", found)}
      {boxes(found ? hit : -1, ["case 1", "Coffee"], ["case 2", "Tea"], ["default", "Water"])}
      {screen(found ? out : undefined)}
    </>;
    return [
      [/int choice/, `The customer picks ${n}.`, scene(false)],
      [/switch \(choice\)/, "Compare choice with the case labels.", scene(false)],
      [[/case 1:/, /case 2:/, /default:/][hit], hit === 2 ? `No case is ${n}, so default runs and prints Water.` : `case ${n} matches. Print ${out}, then break leaves the switch.`, scene(true)],
    ];
  }, n => drinks[n === 1 ? 1 : n === 2 ? 2 : 0],
);

const readings = [18, 21, 23];
const arrays = lesson(
  "Positions start at 0, so three boxes are numbered 0, 1 and 2. Change the last reading.",
  slider("Last reading", 23, 0, 45), "21, 23}", n => `21, ${n}}`,
  n => {
    const values = [...readings.slice(0, 2), n];
    const scene = (at: number, last: string | number, out?: number) => <>
      {label("temps · array of 3")}
      {positions(values, at)}
      {link("▲ temps[2]", at === 2)}
      {boxes(last === "—" ? -1 : 0, ["last", last])}
      {screen(out)}
    </>;
    return [
      [/int temps/, "Make three boxes side by side and fill them.", scene(-1, "—")],
      [/int last/, `Index 2 is the third box. Copy ${n} into last.`, scene(2, n)],
      [/std::cout/, `Print ${n}.`, scene(2, n, n)],
    ];
  }, n => String(n),
);

const functions = lesson(
  "Watch the two numbers travel into add and one result travel back.",
  slider("First number", 10, 0, 99), "add(10, 20)", n => `add(${n}, 20)`,
  n => {
    const scene = (inside: boolean, a: Value, b: Value, result: Value, out?: number) => <>
      {label("main")}
      {chip(`add(${n}, 20)`)}
      {link(result === "—" ? "▼ send the inputs" : "▲ send the result back")}
      {lit("add", inside ? (result === "—" ? 0 : 2) : -1, ["a", a], ["b", b], ["a + b", result])}
      {screen(out)}
    </>;
    return [
      [/std::cout/, `main calls add with ${n} and 20.`, scene(false, "—", "—", "—")],
      [/int add/, `The inputs are copied: a is ${n} and b is 20.`, scene(true, n, 20, "—")],
      [/return a \+ b/, `Add them and return ${n + 20}.`, scene(true, n, 20, n + 20)],
      [/std::cout/, `The call is replaced by ${n + 20}, which is printed.`, scene(false, "—", "—", n + 20, n + 20)],
    ];
  }, n => String(n + 20),
);

const oop = lesson(
  "The balance is locked inside the object. Every deposit passes through the rule. Try a negative first deposit.",
  slider("First deposit", 50, -20, 100), "deposit(50)", n => `deposit(${n})`,
  n => {
    const first = Math.max(n, 0);
    const scene = (call: string, verdict: string, balance: number, out?: number) => <>
      {chip(call)}
      {link(verdict)}
      {object("Account a", ["private balance", balance])}
      {screen(out)}
    </>;
    return [
      [/Account a;/, "Build an account. Its balance starts at 0.", scene("new object", "ready", 0)],
      [/a\.deposit\(/, n > 0 ? `${n} passes the test, so it is added.` : `${n} is not more than 0, so it is rejected.`,
        scene(`deposit(${n})`, n > 0 ? "▼ accepted" : "✕ rejected", first), 1],
      [/a\.deposit\(/, "-10 is rejected by the same rule.", scene("deposit(-10)", "✕ rejected", first), 2],
      [/std::cout/, `getBalance reads ${first}.`, scene("getBalance()", "▲ read only", first, first)],
    ];
  }, n => String(Math.max(n, 0)),
);

const constructors = lesson(
  "Each object gets its own seat field, filled by the constructor. Change the first seat.",
  slider("First seat", 12, 1, 40), "first(12)", n => `first(${n})`,
  n => {
    const scene = (call: string, one: Value | null, two: Value | null, out?: string) => <>
      {chip(call)}
      {link("▼ constructor fills the field")}
      {one === null ? empty("No tickets yet") : object("first", ["seat", one])}
      {two !== null && object("second", ["seat", two])}
      {screen(out)}
    </>;
    return [
      [/Ticket first/, `Create first and send ${n} to the constructor.`, scene(`Ticket(${n})`, "not set", null)],
      [/seat\(number\)/, `seat(number) stores ${n} in this object.`, scene(`number = ${n}`, n, null)],
      [/Ticket second/, "Create a second, separate ticket.", scene("Ticket(19)", n, "not set")],
      [/seat\(number\)/, "The same constructor runs again with 19.", scene("number = 19", n, 19)],
      [/std::cout/, "Each object kept its own value.", scene("read both", n, 19, `${n} 19`)],
    ];
  }, n => `${n} 19`,
);

const encapsulation = lesson(
  "The only way to the cans is through sell, which checks first. Try asking for more than 5.",
  slider("First sale", 2, 0, 8), "sell(2)", n => `sell(${n})`,
  n => {
    const ok = n > 0 && n <= 5;
    const after = ok ? 5 - n : 5;
    const scene = (call: string, verdict: string, cans: number, out?: number) => <>
      {chip(call)}
      {link(verdict)}
      {object("Machine", ["private cans", cans])}
      {screen(out)}
    </>;
    const last = after >= 10 ? after - 10 : after;
    return [
      [/Machine machine/, "A new machine holds 5 cans.", scene("new machine", "ready", 5)],
      [/machine\.sell\(/, ok ? `${n} cans are available, so sell them.` : `${n} is not a valid sale, so nothing changes.`,
        scene(`sell(${n})`, ok ? "▼ allowed" : "✕ refused", after), 1],
      [/machine\.sell\(/, `10 is more than ${after}. Refused.`, scene("sell(10)", "✕ refused", last), 2],
      [/std::cout/, `left() reports ${last}.`, scene("left()", "▲ read only", last, last)],
    ];
  }, n => String(n > 0 && n <= 5 ? 5 - n : 5),
);

const inheritance = lesson(
  "The van holds a Vehicle part and its own part. drive comes from the Vehicle part.",
  slider("First trip", 7, 0, 30), "drive(7)", n => `drive(${n})`,
  n => {
    const scene = (miles: number, active: number, out?: string) => <>
      {chip("van")}
      {lit("from Vehicle", active, ["miles", miles], ["drive()", "inherited"])}
      {object("added by Van", ["boxes", 3])}
      {screen(out)}
    </>;
    return [
      [/Van van/, "Build a van. It has both parts.", scene(0, -1)],
      [/van\.drive\(/, `Run the inherited drive. miles becomes ${n}.`, scene(n, 0), 1],
      [/van\.drive\(/, `Add 4 to the same field: ${n + 4}.`, scene(n + 4, 0), 2],
      [/std::cout/, "Read miles from the base part and boxes from the van part.", scene(n + 4, -1, `${n + 4} 3`)],
    ];
  }, n => `${n + 4} 3`,
);

const overloading = lesson(
  "The number of inputs decides which area runs. Change the side of the square.",
  slider("Side", 4, 1, 12), "area(4)", n => `area(${n})`,
  n => {
    const scene = (call: string, pick: number, square: Value, rect: Value, out?: string) => <>
      {chip(call)}
      {link("▼ match the inputs", pick >= 0)}
      {boxes(pick, ["area(int side)", "1 input"], ["area(int width, int height)", "2 inputs"])}
      {object("results", ["square", square], ["rectangle", rect])}
      {screen(out)}
    </>;
    return [
      [/int square =/, `One input, so the square version runs: ${n} × ${n}.`, scene(`area(${n})`, 0, n * n, "—")],
      [/int rectangle =/, "Two inputs, so the rectangle version runs: 2 × 4.", scene("area(2, 4)", 1, n * n, 8)],
      [/std::cout/, "Print both results.", scene("print", -1, n * n, 8, `${n * n} 8`)],
    ];
  }, n => `${n * n} 8`,
);

const bells = ["Bell", "Chime"];
const overriding = lesson(
  "press sees only a Bell reference, yet the real object decides the sound. Swap the object.",
  choices("Object", bells, 1), "Chime bell;", n => `${bells[n]} bell;`,
  n => {
    const sound = n ? "Chime" : "Buzz";
    const scene = (stage: number) => <>
      {chip(`object: ${bells[n]}`)}
      {link("▼ passed as const Bell&", stage >= 1)}
      {boxes(stage === 2 ? n : -1, ["Bell::ring (virtual)", "Buzz"], ["Chime::ring (override)", "Chime"])}
      {screen(stage === 3 ? sound : undefined)}
    </>;
    return [
      [new RegExp(`${bells[n]} bell;`), `Create a ${bells[n]} object.`, scene(0)],
      [/press\(bell\);/, "Hand it to press as a Bell.", scene(1)],
      [/bell\.ring\(\)/, `ring is virtual, so C++ checks the real object: ${bells[n]}.`, scene(2)],
      [n ? /"Chime/ : /"Buzz/, `Print ${sound}.`, scene(3)],
    ];
  }, n => (n ? "Chime" : "Buzz"),
);

const polymorphism = lesson(
  "One checkout function, two kinds of order. Change the express fee.",
  slider("Express fee", 90, 50, 150), "return 90", n => "return " + n,
  n => {
    const scene = (which: number, out?: string) => <>
      {chip("checkout(order)")}
      {link("▼ order.fee() asks the real object", which >= 0)}
      {boxes(which, ["Order::fee", 40], ["Express::fee", n])}
      {screen(out)}
    </>;
    return [
      [/Order normal/, "Make a normal order.", scene(-1)],
      [/Express fast/, "Make an express order.", scene(-1)],
      [/int checkout/, "For normal, the call reaches Order::fee and returns 40.", scene(0)],
      [/int checkout/, `For fast, the same line reaches Express::fee and returns ${n}.`, scene(1)],
      [/std::cout/, "Print both fees.", scene(-1, `40 ${n}`)],
    ];
  }, n => "40 " + n,
);

const abstraction = lesson(
  "Parcel only promises postage(). Letter keeps the promise. Change the price.",
  slider("Letter postage", 20, 5, 60), "return 20", n => "return " + n,
  n => {
    const scene = (stage: number, out?: string) => <>
      {object("Parcel (abstract)", ["postage()", "= 0, no body"])}
      {link("▲ Letter fills the gap", stage >= 1)}
      {lit("Letter", stage >= 2 ? 0 : -1, ["postage()", n])}
      {screen(out)}
    </>;
    return [
      [/Letter letter;/, "Create a Letter. It has a body for every required method.", scene(1)],
      [/print\(letter\);/, "Pass it to print as a Parcel.", scene(1)],
      [/parcel\.postage\(\)/, `The call runs Letter's version and gets ${n}.`, scene(2)],
      [/parcel\.postage\(\)/, "Print the label.", scene(2, "Postage: " + n)],
    ];
  }, n => "Postage: " + n,
);

const templates = lesson(
  "Watch T get filled in. The compiler makes one version for numbers and one for text.",
  slider("Second score", 9, 0, 20), "larger(3, 9)", n => `larger(3, ${n})`,
  n => {
    const big = Math.max(3, n);
    const scene = (t: string, a: Value, b: Value, result: Value, out?: string) => <>
      {chip("T = " + t)}
      {boxes(result === "—" ? -1 : 2, ["a", a], ["b", b], ["larger", result])}
      {screen(out)}
    </>;
    return [
      [/int score/, "Both inputs are int, so T is int.", scene("int", 3, n, "—")],
      [/return a > b/, `Compare 3 and ${n}. The larger is ${big}.`, scene("int", 3, n, big)],
      [/std::string name/, "Now ask for the text version.", scene("std::string", "Asha", "Zoya", "—")],
      [/return a > b/, "Z comes after A, so Zoya is larger.", scene("std::string", "Asha", "Zoya", "Zoya")],
      [/std::cout/, "Print both answers.", <>
        {chip("two versions were built")}
        {boxes(-1, ["larger<int>", big], ["larger<std::string>", "Zoya"])}
        {screen(`${big} Zoya`, true)}
      </>],
    ];
  }, n => Math.max(3, n) + " Zoya",
);

const typedValues = ["two", "4"];
const exceptions = lesson(
  "Good input runs straight through try. Bad input jumps to catch. Choose what was typed.",
  choices("Typed", typedValues), 'typed = "two"', n => `typed = "${typedValues[n]}"`,
  n => {
    const bad = n === 0;
    const out = bad ? "Use digits" : "8";
    const scene = (stage: number) => <>
      {chip(`typed = "${typedValues[n]}"`)}
      {link(bad && stage >= 1 ? "✕ throw invalid_argument" : "▼ try", stage >= 1)}
      {paths(stage >= 2 ? (bad ? 1 : 0) : -1, ["try block", "8"], ["catch block", "Use digits"])}
      {screen(stage === 2 ? out : undefined)}
    </>;
    return [
      [/std::string typed/, `The customer typed ${typedValues[n]}.`, scene(0)],
      [/std::stoi/, bad ? "stoi finds no digits and throws." : "stoi reads the number 4.", scene(1)],
      [bad ? /"Use digits/ : /count \* 2/, bad ? "The rest of try is skipped. catch prints the message." : "No error, so print 8 and skip catch.", scene(2)],
    ];
  }, n => (n ? "8" : "Use digits"),
);

const lambdas = lesson(
  "The lambda keeps its own copy of fee. Changing the original later does not touch it.",
  slider("Fee", 10, 0, 30), "fee = 10", n => "fee = " + n,
  n => {
    const scene = (outer: number, saved: Value, price: Value, out?: number) => <>
      {boxes(-1, ["fee (in main)", outer])}
      {link("▼ copied once", saved !== "—")}
      {lit("wrap (lambda)", price === "—" ? -1 : 1, ["saved fee", saved], ["price", price])}
      {screen(out)}
    </>;
    return [
      [/int fee/, `fee is ${n}.`, scene(n, "—", "—")],
      [/auto wrap/, `wrap saves a copy of ${n}. It does not run yet.`, scene(n, n, "—")],
      [/fee = 99/, "The original becomes 99. The saved copy stays.", scene(99, n, "—")],
      [/wrap\(100\)/, `100 + ${n} = ${100 + n}.`, scene(99, n, 100, 100 + n)],
    ];
  }, n => String(100 + n),
);

const smartPointers = lesson(
  "Arrows are owners. The value is deleted only when the last owner is gone. Choose the text.",
  choices("Catalogue", ["books", "maps"]), '"books"', n => `"${["books", "maps"][n]}"`,
  n => {
    const text = ["books", "maps"][n];
    const scene = (owners: string[], count: Value, together: Value, out?: string) => <>
      {label("Owners")}
      {owners.length ? positions(owners) : empty("No owners")}
      {link("▼ all point to one value", owners.length > 0)}
      {boxes(0, ["heap string", owners.length ? `"${text}"` : "deleted"])}
      {boxes(-1, ["use_count", count], ["together", together])}
      {screen(out)}
    </>;
    return [
      [/make_shared/, "Create the value with one owner.", scene(["first"], 1, "—")],
      [/long together/, "Prepare a number to remember the count.", scene(["first"], 1, 0)],
      [/auto second/, "Copying the pointer adds an owner. The text is not copied.", scene(["first", "second"], 2, 0)],
      [/together = /, "Record the count: 2.", scene(["first", "second"], 2, 2)],
      [/^    }$/, "The block ends, so second is gone. The value survives.", scene(["first"], 1, 2)],
      [/std::cout/, "Print both counts.", scene(["first"], 1, 2, "2 1")],
    ];
  }, () => "2 1",
);

const results = ["Saved", "Uploaded"];
const threads = lesson(
  "Two lanes run side by side. join holds main until the worker is done. Choose the job.",
  choices("Job result", results), 'status = "Saved"', n => `status = "${results[n]}"`,
  n => {
    const lane = (name: string, stage: number, text: string) =>
      <div className="lane" data-stage={stage}><span>{name}</span><i style={{ width: "auto" }} /><span>{text}</span></div>;
    const scene = (main: [number, string], worker: [number, string], status: string, out?: string) => <>
      {lane("main", ...main)}
      {lane("worker", ...worker)}
      {boxes(0, ["status (shared)", status])}
      {screen(out)}
    </>;
    return [
      [/std::string status/, "Only main is running.", scene([1, "running"], [0, "not yet"], "Saving")],
      [/std::thread worker/, "Start the worker. Now two threads can run.", scene([1, "running"], [1, "started"], "Saving")],
      [/worker\.join/, "main reaches join and waits.", scene([0, "waiting"], [1, "working"], "Saving")],
      [/status = "(Saved|Uploaded)"/, "The worker changes the shared status and ends.", scene([0, "waiting"], [2, "done"], results[n])],
      [/std::cout/, "join returns, so main safely reads the result.", scene([2, "done"], [2, "done"], results[n], results[n])],
    ];
  }, n => results[n],
);

export const cppFlows: Record<string, Flow> = {
  strings, conditions, switch: switchFlow, arrays, functions,
  references, pointers, memory, "lists-and-dictionaries": collections, sets, iterators, algorithms,
  oop, constructors, encapsulation, inheritance, "method-overloading": overloading, "method-overriding": overriding,
  polymorphism, abstraction, templates, exceptions, lambdas, "smart-pointers": smartPointers, threads,
};
