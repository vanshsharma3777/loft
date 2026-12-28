import { boxes, choices, lesson, positions, slider, type Step, type Value } from "./trace";

const print = (value: Value) => boxes(0, ["Output", value]);

const students = ["Vansh", "Aman", "Rahul"];
const lists = lesson(
  "The list uses a position. The dictionary uses the name found there.",
  choices("Index", ["0 · Vansh", "1 · Aman", "2 · Rahul"]), "students[0]", n => "students[" + n + "]",
  n => {
    const scene = (read: boolean, changed: boolean) => <>
      {positions(students, read ? n : -1)}
      {boxes(changed ? n + 1 : read ? 0 : -1, ["name", read ? students[n] : "—"],
        ...students.map((name, i): [string, number] => [name, changed && n === i ? 96 : [90, 85, 88][i]]))}
    </>;
    return [
      [/students =/, "Store three names. Positions start at zero.", positions(students)],
      [/marks =/, "Give each name its own score.", scene(false, false)],
      [/name =/, "Read " + students[n] + " at position " + n + ".", scene(true, false)],
      [/marks\[name\] =/, "Change only the score for " + students[n] + ".", scene(true, true)],
      [/print/, "Look up that same name and print the score.", print(96)],
    ];
  }, () => "96",
);

const badges = ["B", "C", "A"];
const sets = lesson(
  "A tuple keeps every scan. A set keeps each badge once, with no fixed order.",
  choices("Last scan", badges), '"B")', n => '"' + badges[n] + '")',
  n => {
    const scans = ["A", "B", "A", badges[n]];
    const seen = new Set<string>();
    const steps: Step[] = [[/scans =/, "Save all four scans in a tuple.", positions(scans)]];
    scans.forEach((badge, i) => {
      const repeat = seen.has(badge);
      seen.add(badge);
      steps.push([/set\(scans/, repeat ? badge + " is already in the set. Keep it once." : "Add " + badge + " to the set.",
        <>{positions(scans, i)}{boxes(0, ["guests", "{ " + [...seen].join(", ") + " }"], ["Count", seen.size])}</>]);
    });
    steps.push([/print/, "Count different badges, including each one just once.", print(seen.size)]);
    return steps;
  }, n => n === 1 ? "3" : "2",
);

const modules = lesson(
  "Each box holds six mugs. Try 12 and 13 to see why math.ceil rounds up.",
  slider("Mugs", 17, 1, 24), "mugs = 17", n => "mugs = " + n,
  n => {
    const count = Math.ceil(n / 6);
    const steps: Step[] = [[/mugs =/, "Start with the mugs to pack.", boxes(0, ["mugs", n])]];
    for (let i = 0; i < count; i++) {
      const used = Math.min(n - 6 * i, 6);
      steps.push([/math.ceil/, used === 6 ? "Six mugs fill a box." : "The remaining mugs need their own box.",
        boxes(i, ...Array.from({length: i + 1}, (_, j): [string, string] => ["Box " + (j + 1), (j === i ? used : 6) + " / 6"]))]);
    }
    steps.push([/print/, "Print the number of whole boxes needed.", print(count)]);
    return steps;
  }, n => String(Math.ceil(n / 6)),
);

const entries = ["two", "2", "12"];
const exceptions = lesson(
  "Try to read a number. Only a failed conversion takes the except path.",
  choices("Entry", entries), '"two"', n => JSON.stringify(entries[n]),
  n => {
    const text = JSON.stringify(entries[n]);
    const steps: Step[] = [
      [/entry =/, "Store the input as text.", boxes(0, ["entry", text])],
      [/try:/, "Try the conversion inside this block.", boxes(1, ["entry", text], ["Path", "try"])],
    ];
    if (n) steps.push([/int\(entry/, "The digits become a whole number.", boxes(1, ["entry", text], ["seat", entries[n]])],
      [/print\(seat/, "Print the number. Skip the error handler.", print(entries[n])]);
    else steps.push([/int\(entry/, "The word two has no digits. Python raises a ValueError.", boxes(0, ["Error", "ValueError"])],
      [/except/, "Skip the normal print line and handle the error.", boxes(0, ["Path", "except ValueError"])],
      [/Use digits/, "Ask for digits instead.", print("Use digits")]);
    return steps;
  }, n => n ? entries[n] : "Use digits",
);

const codes = ["K7", "B", "A12"];
const files = lesson(
  "The cursor marks where the next read starts. Writing leaves it at the end.",
  choices("Ticket", codes), '"K7"', n => JSON.stringify(codes[n]),
  n => {
    const code = codes[n];
    const file = (text: string, pos: number) => boxes(0, ["File", text.slice(0, pos) + "│" + text.slice(pos)], ["Cursor", pos]);
    return [
      [/with TemporaryFile/, "Open an empty file for writing and reading.", file("", 0)],
      [/ticket.write/, "Write the ticket. The cursor moves past the text.", file(code, code.length)],
      [/ticket.seek/, "Move back to position zero so the text can be read.", file(code, 0)],
      [/ticket.read/, "Read to the end and print the text.", <>{file(code, code.length)}{print(code)}</>],
    ];
  }, n => codes[n],
);

const constructors = lesson(
  "Self means the ticket being set up. A dash means its seat has not been set yet.",
  slider("First seat", 12, 1, 18), "Ticket(12)", n => "Ticket(" + n + ")",
  n => {
    const scene = (i: number, first: Value, second: Value, seat: Value) =>
      boxes(i, ["Input seat", seat], ["Ticket 1 · seat", first], ["Ticket 2 · seat", second]);
    return [
      [/first =/, "Make the first ticket.", scene(1, "—", "—", "—")],
      [/def __init__/, "Pass in seat " + n + ".", scene(0, "—", "—", n)],
      [/self.seat =/, "Store the seat on this ticket.", scene(1, n, "—", n)],
      [/second =/, "Make a separate ticket.", scene(2, n, "—", "—")],
      [/def __init__/, "This time self points to the second ticket.", scene(0, n, "—", 18)],
      [/self.seat =/, "Set its seat to 18. The first stays the same.", scene(2, n, 18, 18)],
      [/print/, "Read and print the first seat.", scene(1, n, 18, "—")],
    ];
  }, String,
);

const encapsulation = lesson(
  "The underscore asks other code to use the methods. Python still allows direct access.",
  slider("Cans", 1, 0, 3), "_cans = 1", n => "_cans = " + n,
  n => {
    let stock = n;
    const scene = (action: string) => boxes(0, ["machine._cans", stock], ["Action", action]);
    const steps: Step[] = [[/self._cans =/, "Set the starting stock.", scene("Ready")]];
    for (const i of [1, 2]) {
      steps.push([/machine.sell/, "Ask for one can.", scene("Sale " + i), i],
        [/if self/, stock ? "There is a can to sell." : "No cans remain. Skip the sale.", scene(stock ? "In stock" : "Empty")]);
      if (stock) {
        stock--;
        steps.push([/_cans -=/, "Take one can out.", scene("Sold")]);
      }
    }
    steps.push([/return self/, "Read the count without changing it.", scene("Read")], [/print/, "Print the remaining stock.", print(stock)]);
    return steps;
  }, n => String(Math.max(0, n - 2)),
);

const inheritance = lesson(
  "Van gets drive from Vehicle. Both trips change the same van.",
  slider("First trip", 5, 1, 12), "drive(5)", n => "drive(" + n + ")",
  n => {
    const scene = (miles: number, distance: Value) => boxes(distance === "—" ? 0 : 1,
      ["van.miles", miles], ["distance", distance], ["Method from", "Vehicle"]);
    return [
      [/van =/, "Make a van using the setup from Vehicle.", boxes(0, ["Van → Vehicle", "__init__"])],
      [/miles =/, "Start the van at zero miles.", scene(0, "—")],
      [/van.drive/, "Use the drive method from Vehicle.", scene(0, n), 1],
      [/miles \+=/, "Add the first trip.", scene(n, "—")],
      [/van.drive/, "Drive six more miles.", scene(n, 6), 2],
      [/miles \+=/, "Add six to the earlier reading.", scene(n + 6, "—")],
      [/print/, "Print the distance for both trips.", print(n + 6)],
    ];
  }, n => String(n + 6),
);

const bells = ["Bell", "NurseryBell"];
const overriding = lesson(
  "Python looks for ring on the object's own class first. NurseryBell has its own version.",
  choices("Object", bells, 1), "bell = NurseryBell()", n => "bell = " + bells[n] + "()",
  n => {
    const sound = n ? "Chime" : "Buzz";
    return [
      [/bell =/, "Make a " + bells[n] + " object.", boxes(0, ["bell", "→ " + bells[n]])],
      [/bell.ring/, "Ask this object for its sound.", boxes(0, ["Call", "bell.ring()"])],
      [/def ring/, "Use the version on " + bells[n] + ".", boxes(0, ["Method", bells[n] + ".ring"]), n + 1],
      [/return "/, "Give the sound back to the caller.", boxes(0, ["Sound", sound]), n + 1],
      [/print/, "Print the returned sound.", print(sound)],
    ];
  }, n => n ? "Chime" : "Buzz",
);

const abstraction = lesson(
  "The caller asks for a label. Only postage needs to know how to work out the price.",
  slider("First factor", 2, 1, 8), "return 2 * 2", n => "return " + n + " * 2",
  n => [
    [/parcel =/, "Create a book parcel.", boxes(0, ["parcel", "BookParcel"])],
    [/parcel.label/, "Ask for a label.", boxes(0, ["Call", "parcel.label()"])],
    [/self.postage/, "The label needs a price. Ask postage for it.", boxes(1, ["Label", "Postage: …"], ["Call", "postage()"])],
    [/return \d/, "Multiply " + n + " by two.", boxes(0, ["Price", n * 2])],
    [/self.postage/, "Put the price into the label.", boxes(0, ["Label", "Postage: " + n * 2])],
    [/print/, "Print the finished label.", print("Postage: " + n * 2)],
  ], n => "Postage: " + n * 2,
);

const offers = (n: number) => [3, n, 5].filter(x => x > 0).map(x => 2 * x);
const comprehensions = lesson(
  "Read one price at a time. Check the condition before doubling a price.",
  slider("Middle price", -1, -3, 5), "3, -1, 5", n => "3, " + n + ", 5",
  n => {
    const prices = [3, n, 5];
    const result: number[] = [];
    const steps: Step[] = [[/prices =/, "Start with three prices.", positions(prices)]];
    prices.forEach((p, i) => {
      const scene = () => <>{positions(prices, i)}{boxes(1, ["p", p], ["Building", "[" + result.join(", ") + "]"])}</>;
      steps.push([/offers =/, p > 0 ? p + " is positive. Keep it." : p + " is not positive. Skip it.", scene()]);
      if (p > 0) {
        result.push(p * 2);
        steps.push([/offers =/, "Double " + p + " and add " + p * 2 + " to the new list.", scene()]);
      }
    });
    steps.push([/print/, "Print the finished list.", print("[" + result.join(", ") + "]")]);
    return steps;
  }, n => "[" + offers(n).join(", ") + "]",
);

const closures = lesson(
  "Local holds a function that remembers fee after with_delivery finishes. This is a closure.",
  slider("Fee", 3, 0, 9), "with_delivery(3)", n => "with_delivery(" + n + ")",
  n => [
    [/local =/, "Pass the fee into with_delivery.", boxes(0, ["fee", n])],
    [/def total/, "Make a function that can use this fee.", boxes(0, ["total → fee", n])],
    [/return total/, "Save the function as local. It still remembers the fee.", boxes(0, ["local", "→ total"], ["Saved fee", n])],
    [/local\(12/, "Call the saved function with a price of 12.", boxes(1, ["Saved fee", n], ["price", 12])],
    [/return price/, "Add the price and the remembered fee.", boxes(0, ["12 + " + n, 12 + n])],
    [/print/, "Print the total.", print(12 + n)],
  ], n => String(12 + n),
);

const drinks = ["Tea", "Coffee", "Milk"];
const managers = lesson(
  "With opens a block of code. Leaving it closes this text stream automatically.",
  choices("Slip", drinks), '"Tea"', n => JSON.stringify(drinks[n]),
  n => [
    [/with StringIO/, "Open a text stream in memory.", boxes(0, ["slip", drinks[n]], ["closed", "False"])],
    [/slip.read/, "Read and print the drink while the stream is open.", boxes(0, ["Printed", drinks[n]], ["closed", "False"])],
    [/with StringIO/, "Leave the block. Python closes the stream.", boxes(1, ["Printed", drinks[n]], ["closed", "True"])],
    [/slip.closed/, "Print True to confirm it is closed.", boxes(1, ["Line 1", drinks[n]], ["Line 2", "True"])],
  ], n => drinks[n] + "\nTrue",
);

const waits = ["0.01", "0.05", "0.1"];
const asyncOrder = lesson(
  "Await pauses this order. Other tasks could run during the wait, but this example has just one. Playback slows down the steps.",
  choices("Seconds", waits), "sleep(0.01)", n => "sleep(" + waits[n] + ")",
  n => [
    [/status =/, "Start the order and wait for its result.", boxes(0, ["asyncio.run", "running"], ["status", "—"])],
    [/async def/, "Enter the order function.", boxes(0, ["order", "running"])],
    [/await/, "Pause the order for " + waits[n] + " seconds.", boxes(0, ["order", "waiting"], ["Timer", waits[n] + " s"])],
    [/return/, "The wait is over. Return Ready.", boxes(0, ["order → caller", "Ready"])],
    [/status =/, "Save the result in status.", boxes(0, ["status", "Ready"])],
    [/print/, "Print the saved result.", print("Ready")],
  ], () => "Ready",
);

export const pythonLessons = {
  "lists-and-dictionaries": lists, "tuples-and-sets": sets, modules, exceptions, files,
  constructors, encapsulation, inheritance, "method-overriding": overriding, abstraction,
  comprehensions, closures, "context-managers": managers, async: asyncOrder,
};

