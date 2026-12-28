import { boxes, positions, slider, choices, lesson, type Row, type Step, type Value } from "./trace";

const readings = [18, 21, 23, 16, 24];
const arrays = lesson(
  "Indexes start at zero. Change the length and watch the last index move.",
  slider("Length", 3, 1, 5), "{18, 21, 23}", n => "{" + readings.slice(0, n).join(", ") + "}",
  n => {
    const values = readings.slice(0, n);
    const scene = (stage: number) => <>
      {positions(values, stage ? n - 1 : -1)}
      {boxes(stage, ["length", n], ["last", stage ? n - 1 : "—"], ["Output", stage === 2 ? values[n - 1] : "—"])}
    </>;
    return [
      [/int\[\] temperatures/, "Store the readings in order. Start counting positions at 0.", scene(0)],
      [/int last =/, `Subtract 1 from ${n}. The last index is ${n - 1}.`, scene(1)],
      [/println/, `Read position ${n - 1} and print ${values[n - 1]}.`, scene(2)],
    ];
  }, n => String(readings[n - 1]),
);

const collections = lesson(
  "A list uses positions. A map uses keys. This run visits Vansh before Rahul, but HashMap does not promise an order.",
  slider("New score", 96, 90, 100), '"Vansh", 96', n => '"Vansh", ' + n,
  n => {
    const list = (names: string[], index = -1, printed = "—") => <>
      <small>students · ArrayList</small>
      {names.length ? positions(names, index) : <div className="traceBox">Empty list</div>}
      {boxes(-1, ["Size", names.length], ["Last printed", printed])}
    </>;
    const names = ["Vansh", "Aman", "Rahul"];
    const updated = ["Vansh", "Aman Sharma", "Rahul"];
    const remaining = updated.slice(0, 2);
    const map = (rows: Row[], active: number, printed = "Aman Sharma") => <>
      <small>marks · HashMap</small>
      {rows.length ? boxes(active, ...rows) : <div className="traceBox">Empty map</div>}
      {boxes(-1, ["Last printed", printed])}
    </>;
    const scores: Row[] = [["Vansh", 90], ["Aman", 85], ["Rahul", 88]];
    const changed: Row[] = [["Vansh", n], ...scores.slice(1)];
    const final = [changed[0], changed[2]];
    return [
      [/new ArrayList/, "Start with an empty list.", list([])],
      [/students\.add/, "Put Vansh at index 0.", list(names.slice(0, 1), 0), 1],
      [/students\.add/, "Add Aman at index 1.", list(names.slice(0, 2), 1), 2],
      [/students\.add/, "Add Rahul at index 2.", list(names, 2), 3],
      [/students\.get/, "Read index 0 and print Vansh. The list stays the same.", list(names, 0, "Vansh")],
      [/students\.set/, "Replace Aman with Aman Sharma at index 1.", list(updated, 1, "Vansh")],
      [/students\.remove/, "Remove Rahul. Two names remain.", list(remaining, -1, "Vansh")],
      [/for \(String student/, "Start with the first name.", list(remaining, 0, "Vansh")],
      [/println\(student\)/, "Print Vansh again, this time inside the loop.", list(remaining, 0, "Vansh")],
      [/for \(String student/, "Move to the second name.", list(remaining, 1, "Vansh")],
      [/println\(student\)/, "Print the updated name, Aman Sharma.", list(remaining, 1, "Aman Sharma")],
      [/new HashMap/, "Create a separate map for scores.", map([], -1)],
      [/marks\.put/, "Use Vansh as the key for 90.", map(scores.slice(0, 1), 0), 1],
      [/marks\.put/, "Store 85 under Aman.", map(scores.slice(0, 2), 1), 2],
      [/marks\.put/, "Store 88 under Rahul. The map is separate from the list.", map(scores, 2), 3],
      [/marks\.get/, "Look up Vansh and print 90.", map(scores, 0, "90")],
      [/marks\.put/, `Set the score for Vansh to ${n}. The key stays the same.`, map(changed, 0, "90"), 4],
      [/marks\.remove/, "Remove Aman and the score stored with that key.", map(final, -1, "90")],
      [/marks\.entrySet/, "Pick the first pair in this run.", map(final, 0, "90")],
      [/entry\.getKey/, "Print the name and its current score.", map(final, 0, "Vansh " + n)],
      [/marks\.entrySet/, "Move to the other pair.", map(final, 1, "Vansh " + n)],
      [/entry\.getKey/, "Print Rahul and 88.", map(final, 1, "Rahul 88")],
    ];
  }, n => `Vansh\nVansh\nAman Sharma\n90\nVansh ${n}\nRahul 88`,
);

const constructors = lesson(
  "Each new ticket has its own seat. The word this points to the ticket being set up.",
  slider("First seat", 12, 1, 18), "Ticket(12)", n => "Ticket(" + n + ")",
  n => {
    const scene = (active: number, first: Value, second: Value, seat: Value) =>
      boxes(active, ["Input seat", seat], ["Ticket 1 · seat", first], ["Ticket 2 · seat", second]);
    return [
      [/Ticket first/, "Create the first ticket. Its whole-number field starts at 0.", scene(1, 0, "—", "—")],
      [/Ticket\(int seat/, "Pass in seat " + n + ".", scene(0, 0, "—", n)],
      [/this\.seat/, "Copy the input onto the first ticket.", scene(1, n, "—", n)],
      [/Ticket second/, "Make a separate ticket with a fresh field.", scene(2, n, 0, "—")],
      [/Ticket\(int seat/, "This time the input is 19.", scene(0, n, 0, 19)],
      [/this\.seat/, "Set the second seat. The first stays the same.", scene(2, n, 19, 19)],
      [/println/, "Read the first ticket and print " + n + ".", scene(1, n, 19, "—")],
    ];
  }, String,
);

const encapsulation = lesson(
  "Only the machine changes its private count. Try starting with zero cans, then two.",
  slider("Cans", 1, 0, 3), "cans = 1", n => "cans = " + n,
  n => {
    const scene = (cans: number, action: string) => boxes(0, ["Private cans", cans], ["Action", action]);
    const steps: Step[] = [[/private int cans/, "Set the starting stock inside the machine.", scene(n, "Ready")]];
    let stock = n;
    for (const attempt of [1, 2]) {
      steps.push([/machine\.sell/, "Ask the machine for one can.", scene(stock, "Sale " + attempt), attempt]);
      const sold = stock > 0;
      if (sold) stock--;
      steps.push([/if \(cans/, sold ? "Stock is above zero. Take one can." : "No cans remain. Skip the sale.",
        scene(stock, sold ? "Sold" : "Empty")]);
    }
    steps.push([/int left\(/, "Return the count without changing it.", scene(stock, "Read")],
      [/println/, "Print " + stock + ".", scene(stock, "Print")]);
    return steps;
  }, n => String(Math.max(0, n - 2)),
);

const inheritance = lesson(
  "Van gets drive from Vehicle. Both calls change the miles on the same van.",
  slider("First trip", 7, 1, 15), "drive(7)", n => "drive(" + n + ")",
  n => {
    const scene = (miles: number, call: string, active: number) =>
      boxes(active, ["Van · miles", miles], ["Call", call], ["Method from", "Vehicle"]);
    const steps: Step[] = [[/new Van/, "Create a van. Its inherited counter starts at zero.", scene(0, "—", 0)]];
    let miles = 0;
    for (const [i, distance] of [n, 4].entries()) {
      const call = "drive(" + distance + ")";
      steps.push([/van\.drive/, "Ask the van to travel " + distance + " miles.", scene(miles, call, 1), i + 1],
        [/void drive/, "Use the method defined in Vehicle.", scene(miles, call, 2)]);
      miles += distance;
      steps.push([/miles \+=/, "Add the distance to this van’s counter.", scene(miles, call, 0)]);
    }
    steps.push([/println/, "Print the total distance, " + miles + ".", scene(miles, "—", 0)]);
    return steps;
  }, n => String(n + 4),
);
const overloading = lesson(
  "Java picks a method from the input types and count before the program runs.",
  slider("Side", 3, 1, 9), "area(3)", n => "area(" + n + ")",
  n => {
    const scene = (active: number, a: Value, b: Value) => boxes(active,
      ["area(side)", a], ["area(width, height)", b], ["Total", active === 2 ? n * n + 8 : "—"]);
    return [
      [/square = area/, "One number selects the square method.", scene(0, n, "—")],
      [/int area\(int side/, "Give side the value " + n + ".", scene(0, "side = " + n, "—")],
      [/return side/, "Multiply the side by itself.", scene(0, n + " × " + n + " = " + n * n, "—")],
      [/rectangle = area/, "Two numbers select the rectangle method.", scene(1, n * n, "4, 2")],
      [/int area\(int width/, "Set width to 4 and height to 2.", scene(1, n * n, "4 × 2")],
      [/return width/, "The rectangle covers 8 square units.", scene(1, n * n, 8)],
      [/println/, "Add the two areas and print " + (n * n + 8) + ".", scene(2, n * n, 8)],
    ];
  }, n => String(n * n + 8),
);

const overriding = lesson(
  "The variable always has type Bell. Change the object to see which ring method runs.",
  choices("Object", ["Bell", "NurseryBell"], 1), "new NurseryBell()", n => n ? "new NurseryBell()" : "new Bell()",
  n => {
    const type = n ? "NurseryBell" : "Bell";
    const sound = n ? "Chime" : "Ding";
    const scene = (active: number) => boxes(active,
      ["Bell button", "→ " + type], ["Method", active ? type + ".ring()" : "—"], ["Sound", active >= 2 ? sound : "—"]);
    return [
      [/Bell button/, "Store a reference to a " + type + " object.", scene(0)],
      [/button\.ring/, "Ask the object for its sound.", scene(1)],
      [/String ring\(/, "Use the version on " + type + ". It returns " + sound + ".", scene(2), n + 1],
      [/println/, "Print " + sound + ".", scene(2)],
    ];
  }, n => n ? "Chime" : "Ding",
);

const abstraction = lesson(
  "Parcel supplies the label format. BookParcel supplies the missing price.",
  slider("Postage", 4, 1, 10), "return 4;", n => "return " + n + ";",
  n => [
    [/new BookParcel/, "Create a book parcel.", boxes(0, ["Parcel book", "→ BookParcel"])],
    [/book\.label/, "Ask for the label inherited from Parcel.", boxes(0, ["Call", "book.label()"])],
    [/String label\(/, "Start the shared label method.", boxes(0, ["Parcel.label()", "Postage: …"])],
    [/return "Postage/, "The label needs a price. Call postage on this book.", boxes(1, ["Parcel.label()", "Postage: …"], ["Call", "postage()"])],
    [/@Override int postage/, "BookParcel gives back " + n + ".", boxes(1, ["Parcel.label()", "Postage: …"], ["BookParcel", n])],
    [/return "Postage/, "Join the text and price.", boxes(0, ["Parcel.label()", "Postage: " + n], ["BookParcel", n])],
    [/println/, "Print the finished label.", boxes(0, ["Output", "Postage: " + n])],
  ], n => "Postage: " + n,
);

const messages = ["Cake ready", "Bread ready", "Order ready"];
const interfaces = lesson(
  "Notifier says what the caller can ask for. Phone contains the steps that do it.",
  choices("Message", messages), "Cake ready", n => messages[n],
  n => [
    [/new Phone/, "Store a Phone in a Notifier variable.", boxes(0, ["Notifier notice", "→ Phone"])],
    [/notice\.send/, "Send the text through the interface.", boxes(0, ["Call", "notice.send"], ["Text", messages[n]])],
    [/public void send/, "The phone handles the call. Its message now holds the text.", boxes(0, ["Method", "Phone.send"], ["message", messages[n]])],
    [/println/, "Add the device name and print the message.", boxes(0, ["Output", "Phone: " + messages[n]])],
  ], n => "Phone: " + messages[n],
);

const inputs = ["two", "2", "12"];
const exceptions = lesson(
  "Compare text made of digits with a word. Only a failed conversion takes the catch path.",
  choices("Input", inputs), '"two"', n => '"' + inputs[n] + '"',
  n => {
    const input = inputs[n];
    const scene = (step: string, tickets: string, out = "—") => <>
      <div className="chip" key={step}>{step}</div>
      {boxes(out === "—" ? 1 : 2, ["Text", '"' + input + '"'], ["tickets", tickets], ["Output", out])}
    </>;
    const steps: Step[] = [
      [/String input/, "Store the input as text.", scene("Start", "—")],
      [/try \{/, "Try to read a whole number.", scene("try", "—")],
    ];
    if (n === 0) steps.push(
      [/parseInt/, "The word two cannot be read as digits. No number is stored.", scene("NumberFormatException", "—")],
      [/catch \(/, "Skip the normal print line. The catch block handles this error.", scene("catch", "—")],
      [/println\("Use digits"/, "Print a message asking for digits.", scene("catch", "—", "Use digits")],
    );
    else steps.push(
      [/parseInt/, "Read the digits and store " + input + " as a number.", scene("try", input)],
      [/println\(tickets/, "Print the number. Skip the catch block.", scene("Success", input, input)],
    );
    return steps;
  }, n => n ? inputs[n] : "Use digits",
);

const generics = lesson(
  "T stands for a type. Follow the same constructor with a String and an Integer. These type checks happen before the program runs.",
  slider("Key", 14, 1, 30), "Box<>(14)", n => "Box<>(" + n + ")",
  n => {
    const scene = (active: number, value: Value, key: Value) =>
      boxes(active, ["note · String", value], ["key · Integer", key]);
    return [
      [/Box<String> note/, "For note, T stands for String.", scene(0, "—", "—")],
      [/Box\(T item/, "Pass the text Locker to the constructor.", scene(0, "item → Locker", "—")],
      [/value = item/, "Store the text in the first box.", scene(0, "Locker", "—")],
      [/Box<Integer> key/, "For key, T stands for Integer.", scene(1, "Locker", "—")],
      [/Box\(T item/, "Pass " + n + " to the same constructor.", scene(1, "Locker", "item → " + n)],
      [/value = item/, "Save the number in the second box.", scene(1, "Locker", n)],
      [/println/, "Read both values and print them together.", boxes(0, ["Output", "Locker " + n])],
    ];
  }, n => "Locker " + n,
);

const lambdas = lesson(
  "A lambda is a short piece of code you can save for later. Watch when it actually runs.",
  slider("Price", 10, 0, 20), "apply(10)", n => "apply(" + n + ")",
  n => [
    [/price ->/, "Save the rule in wrap. Nothing has been added yet.", boxes(0, ["wrap", "price → price + 2"], ["total", "—"])],
    [/wrap\.apply/, "Call apply with " + n + ". This gives price its value.", boxes(0, ["price", n], ["total", "—"])],
    [/price ->/, "Run the saved rule now. Add 2.", boxes(0, ["wrap", n + " + 2 → " + (n + 2)], ["total", "—"])],
    [/wrap\.apply/, "Store the returned number in total.", boxes(1, ["price", n], ["total", n + 2])],
    [/println/, "Print the new price.", boxes(0, ["Output", n + 2])],
  ], n => String(n + 2),
);

const times = [58, 60, 65, 54];
const streams = lesson(
  "The filter waits until count asks for results. Follow one time at a time. The original list stays unchanged.",
  slider("Cutoff", 60, 54, 66), "t < 60", n => "t < " + n,
  n => {
    let count = 0;
    const scene = (index: number, test: string, active: number) => <>
      {positions(times, index)}
      {boxes(active, ["Filter", test], ["Count", count])}
    </>;
    const steps: Step[] = [
      [/List\.of/, "Store four race times.", scene(-1, "—", -1)],
      [/times\.stream/, "Open a stream over the list.", scene(-1, "Ready", -1)],
      [/\.filter/, "Set the rule. Keep times below " + n + ".", scene(-1, "t < " + n, 0)],
      [/\.count/, "Start counting. Now the filter needs to run.", scene(-1, "t < " + n, 1)],
    ];
    times.forEach((time, index) => {
      const keep = time < n;
      const result = time + " < " + n + (keep ? " ✓" : " ✕");
      steps.push([/\.filter/, keep ? "Keep " + time + "." : "Skip " + time + ". The count stays the same.", scene(index, result, 0)]);
      if (keep) {
        count++;
        steps.push([/\.count/, "Add one to the count.", scene(index, result, 1)]);
      }
    });
    steps.push([/println/, "Print the final count, " + count + ".", scene(-1, "Finished", 1)]);
    return steps;
  }, n => String(times.filter(time => time < n).length),
);

export const javaLessons = {
  arrays, "lists-and-dictionaries": collections, constructors, encapsulation, inheritance,
  "method-overloading": overloading, "method-overriding": overriding, abstraction,
  interfaces, exceptions, generics, lambdas, streams,
};

