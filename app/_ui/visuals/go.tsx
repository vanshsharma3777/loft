import { boxes, positions, slider, choices, lesson, type Step } from "./trace";

const printed = (value: string | number) => boxes(0, ["Output", value]);

const lists = lesson(
  "A slice uses a position. The map uses the name found at that position.",
  choices("Index", ["0 · Vansh", "1 · Aman"]), "students[0]", n => "students[" + n + "]",
  n => {
    const names = ["Vansh", "Aman"];
    const scene = (read: boolean, updated: boolean) => <>
      {positions(names, read ? n : -1)}
      {boxes(updated ? n + 1 : read ? 0 : -1, ["name", read ? names[n] : "—"],
        ["Vansh", updated && !n ? 96 : 90], ["Aman", updated && n ? 96 : 85])}
    </>;
    return [
      [/students :=/, "Put two names in the slice.", positions(names)],
      [/marks :=/, "Give each name a score in the map.", scene(false, false)],
      [/name :=/, "Read " + names[n] + " at index " + n + ".", scene(true, false)],
      [/marks\[name\] =/, "Change only this student's score to 96.", scene(true, true)],
      [/Println/, "Look up the same name and print its new score.", printed(96)],
    ];
  }, () => "96",
);

const pointers = lesson(
  "The arrow points to the original number. The function has no separate ticket count.",
  slider("Tickets", 3, 1, 8), "tickets := 3", n => "tickets := " + n,
  n => [
    [/tickets :=/, "Store the starting count.", boxes(0, ["tickets", n])],
    [/sell\(&/, "Pass the address of tickets to sell.", boxes(0, ["&tickets", "→ tickets"], ["tickets", n])],
    [/func sell/, "The pointer left now points to tickets.", boxes(0, ["left", "→ tickets"], ["tickets", n])],
    [/\*left =/, "Follow the pointer and sell one ticket.", boxes(1, ["left", "→ tickets"], ["tickets", n - 1])],
    [/Println/, "Back in main, print the changed count.", printed(n - 1)],
  ], n => String(n - 1),
);

const messages = ["Ready", "Sent", "Late"];
const senders = lesson(
  "Both types can Send. The value inside Sender decides which method runs.",
  choices("Message", messages), '"Ready"', n => JSON.stringify(messages[n]),
  n => {
    const steps: Step[] = [];
    for (const [type, to] of [["Email", "Mia"], ["Text", "Sam"]]) {
      const scene = (i: number) => boxes(i, ["Sender", type], ["To", to], ["msg", i === 2 ? messages[n] : "—"]);
      steps.push(
        [new RegExp("notify\\(" + type), "Pass a " + type + " value to notify.", scene(1)],
        [/s\.Send/, "Sender chooses the " + type + " method.", scene(0)],
        [new RegExp(type + "\\) Send"), "Receive the message for " + to + ".", scene(2)],
        [new RegExp("Println\\(\"" + type), "Print the type, name and message.", printed(type + ": " + to + " " + messages[n])],
      );
    }
    return steps;
  }, n => "Email: Mia " + messages[n] + "\nText: Sam " + messages[n],
);

const methods = lesson(
  "Spend uses a pointer to change the original card. A payment must fit the balance.",
  slider("First cost", 7, 1, 9), "Spend(7)", n => "Spend(" + n + ")",
  n => {
    let balance = 5;
    const steps: Step[] = [[/card :=/, "Start with five on the card.", boxes(0, ["balance", balance])]];
    [n, 2].forEach((cost, i) => {
      const scene = (active: number) => boxes(active, ["cost", cost], ["card.balance", balance]);
      steps.push([/card\.Spend/, "Ask the card to pay " + cost + ".", scene(0), i + 1],
        [/if cost/, cost <= balance ? "There is enough money." : "Too expensive. Keep the balance.", scene(1)]);
      if (cost <= balance) {
        balance -= cost;
        steps.push([/balance -=/, "Take the cost off this card.", scene(1)]);
      }
    });
    return [...steps, [/Println/, "Print what is left.", printed(balance)] as Step];
  }, n => { const left = n <= 5 ? 5 - n : 5; return String(left >= 2 ? left - 2 : left); },
);

const embedding = lesson(
  "Van contains a Meter. Calling Add on the van uses that same meter.",
  slider("First trip", 4, 1, 10), "Add(4)", n => "Add(" + n + ")",
  n => {
    const van = (miles: number) => boxes(0, ["Van → Meter → Miles", miles]);
    return [
      [/van :=/, "The meter inside the van starts at zero.", van(0)],
      [/van\.Add/, "Send the first trip to the meter.", boxes(0, ["van.Add → Meter.Add", n]), 1],
      [/Miles \+=/, "Add the first trip to zero.", van(n)],
      [/van\.Add/, "Use the same meter for five more miles.", boxes(0, ["van.Add → Meter.Add", 5]), 2],
      [/Miles \+=/, "Add five to the earlier reading.", van(n + 5)],
      [/Println/, "Read the miles inside the van.", printed(n + 5)],
    ];
  }, n => String(n + 5),
);

const generics = lesson(
  "T is a place for a type. Each box chooses its own type.",
  slider("Number", 14, 1, 20), "Item: 14", n => "Item: " + n,
  n => [
    [/type Box/, "Item will use the type chosen for T.", boxes(0, ["Box[T]", "Item · T"])],
    [/word :=/, "Choose string for T and store text.", boxes(0, ["word · string", "Locker"])],
    [/number :=/, "Choose int for a second box. The first stays the same.", boxes(1, ["word · string", "Locker"], ["number · int", n])],
    [/Println/, "Read both items in order.", printed("Locker " + n)],
  ], n => "Locker " + n,
);

const seats = ["two", "2", "12"];
const errors = lesson(
  "Atoi tries to read a whole number. A nil error means it worked.",
  choices("Seat", seats), '"two"', n => JSON.stringify(seats[n]),
  n => {
    const result = (i: number) => boxes(i, ["seat", n ? seats[n] : 0], ["err", n ? "nil" : "invalid syntax"]);
    const steps: Step[] = [
      [/Atoi/, "Try to turn the text into a number.", result(0)],
      [/if err/, n ? "No error. Skip the warning." : "The word is not a number. Take the error path.", result(1)],
    ];
    if (n) steps.push([/Println\(seat/, "Print the seat number.", printed(seats[n])]);
    else steps.push([/Use digits/, "Print a helpful message.", printed("Use digits")],
      [/return/, "Stop before printing the seat.", printed("Use digits")]);
    return steps;
  }, n => n ? seats[n] : "Use digits",
);

const endings = ["Locked", "Closed"];
const deferred = lesson(
  "A deferred call waits until the function is about to leave.",
  choices("Last message", endings), '"Locked"', n => JSON.stringify(endings[n]),
  n => [
    [/Println\("Open/, "Print Open right away.", printed("Open")],
    [/defer fmt/, "Save this call for later.", boxes(1, ["Printed", "Open"], ["Waiting", endings[n]])],
    [/Closing early/, "Print the next line before the saved call.", boxes(0, ["Printed now", "Closing early"], ["Waiting", endings[n]])],
    [/return/, "Main is about to leave. Run the saved call first.", boxes(0, ["Waiting → run", endings[n]])],
    [/defer fmt/, "Print the saved message last.", boxes(2, ["1", "Open"], ["2", "Closing early"], ["3", endings[n]])],
  ], n => "Open\nClosing early\n" + endings[n],
);

const issues = ["jam", "no paper"];
const recovery = lesson(
  "Panic stops the job. The saved function can catch the problem and let main continue.",
  choices("Problem", issues), '"jam"', n => JSON.stringify(issues[n]),
  n => [
    [/^\s*printJob\(\)/, "Main starts a print job.", boxes(0, ["main → printJob", "running"])],
    [/defer func/, "Save a function to run as the job ends.", boxes(0, ["Recovery", "waiting"])],
    [/panic\(/, "The job stops. Run the saved function.", boxes(0, ["panic", issues[n]], ["Recovery", "running"])],
    [/if recover/, "Recover catches the problem. It gives back the reason.", boxes(0, ["recover()", issues[n]], ["panic", "caught"])],
    [/Job failed/, "Report the failed job.", printed("Job failed")],
    [/Desk ready/, "Return to main. The desk can take another job.", printed("Desk ready")],
  ], () => "Job failed\nDesk ready",
);

const mutex = lesson(
  "This is one possible order. Either worker may go first. The lock lets only one change visitors at a time.",
  slider("Visitors", 0, 0, 5), "visitors := 0", n => "visitors := " + n,
  n => {
    const state = (count: number, left: number, owner = "free") => boxes(owner === "free" ? 1 : 2,
      ["visitors", count], ["Jobs left", left], ["Lock", owner]);
    const steps: Step[] = [
      [/visitors :=/, "Start the counter.", boxes(0, ["visitors", n])],
      [/group.Add/, "Wait for two jobs to finish.", state(n, 2)],
      [/go enter/, "Start worker A.", state(n, 2), 1],
      [/go enter/, "Start worker B. Either can run first.", state(n, 2), 2],
      [/group.Wait/, "Here main waits while both workers run.", state(n, 2)],
    ];
    for (const [i, name] of ["A", "B"].entries()) {
      steps.push(
        [/defer group/, name + " saves Done for the end of its job.", state(n + i, 2 - i)],
        [/mu.Lock/, name + " takes the lock.", state(n + i, 2 - i, name)],
        [/visitors\+\+/, name + " adds one while holding the lock.", state(n + i + 1, 2 - i, name)],
        [/mu.Unlock/, name + " frees the lock.", state(n + i + 1, 2 - i)],
        [/defer group/, name + " now runs Done.", state(n + i + 1, 1 - i)],
      );
    }
    steps.push([/Println/, "Both jobs finished. Print the count.", printed(n + 2)]);
    return steps;
  }, n => String(n + 2),
);

const channels = ["delivery", "pickup"];
const select = lesson(
  "Each channel has room for one message. Only one is ready here. If both were ready, either could win.",
  choices("Send to", channels), "delivery <-", n => channels[n] + " <-",
  n => {
    const ready = boxes(n ? 0 : 1, ["pickup", n ? "Parcel 7" : "empty"], ["delivery", n ? "empty" : "Parcel 7"]);
    return [
      [/pickup :=/, "Make an empty pickup channel.", boxes(0, ["pickup", "empty"])],
      [/delivery :=/, "Make a second channel.", boxes(1, ["pickup", "empty"], ["delivery", "empty"])],
      [/<- "Parcel/, "Put the parcel in " + channels[n] + ".", ready],
      [/select \{/, "Look for a channel with a message.", ready],
      [new RegExp("<-" + channels[n]), "Take the parcel from " + channels[n] + ". Skip the other case.", boxes(2, ["pickup", "empty"], ["delivery", "empty"], ["msg", "Parcel 7"])],
      [/Println/, "Print the message from the chosen case.", printed("Parcel 7"), n ? 1 : 2],
    ];
  }, () => "Parcel 7",
);

const context = lesson(
  "Cancel closes the Done channel. A closed channel is ready to read.",
  choices("Cancel", ["Before search", "After search"]), "cancel()", n => n ? "defer cancel()" : "cancel()",
  n => {
    const state = boxes(0, ["ctx.Done()", n ? "open" : "closed"]);
    const steps: Step[] = [
      [/WithCancel/, "Create a signal that can stop the search.", boxes(0, ["ctx.Done()", "open"])],
      [/cancel\(\)/, n ? "Save cancel for when main ends." : "Cancel now. The channel closes.", state],
      [/^\s*search\(ctx/, "Give the search this signal.", state],
      [/select \{/, "Check whether the stop signal is ready.", state],
      [n ? /default:/ : /case <-ctx/, n ? "No signal yet. Take the default path." : "The channel is closed. Take the stop path.", state],
      [n ? /Searching/ : /Stopped/, "Print the search status.", printed(n ? "Searching" : "Stopped")],
    ];
    if (n) steps.push([/defer cancel/, "Main ends and cancels the search signal.", boxes(0, ["ctx.Done()", "closed"], ["Printed", "Searching"])]);
    return steps;
  }, n => n ? "Searching" : "Stopped",
);

const testing = lesson(
  "This is one possible order. Go may visit map entries in another order. A single wrong result stops the test.",
  choices("Rule", ["At least 50", "Over 50"]), "total >= 50", n => n ? "total > 50" : "total >= 50",
  n => {
    const steps: Step[] = [[/cases :=/, "Set the answers we expect.", boxes(-1, ["49", "false"], ["50", "true"], ["51", "true"])]];
    for (const total of [49, 50, 51]) {
      const want = total >= 50, got = n ? total > 50 : want;
      const values = (i: number) => boxes(i, ["total", total], ["want", String(want)], ["free(total)", String(got)]);
      steps.push([/range cases/, "Read a total and its expected answer.", boxes(0, ["total", total], ["want", String(want)])],
        [/return total/, "Apply the rule to " + total + ".", values(2)],
        [/if free/, got === want ? "The answers agree. Keep going." : "The answers differ.", values(1)]);
      if (got !== want) {
        steps.push([/Failed/, "Print the failing total.", printed("Failed 50")], [/^\s*return\s*$/, "Stop at the first failure.", printed("Failed 50")]);
        return steps;
      }
    }
    steps.push([/All passed/, "Every answer matched.", printed("All passed")]);
    return steps;
  }, n => n ? "Failed 50" : "All passed",
);

export const goLessons = {
  "lists-and-dictionaries": lists, pointers, "structs-and-interfaces": senders, methods,
  embedding, generics, errors, defer: deferred, "panic-and-recover": recovery,
  "mutex-and-waitgroup": mutex, select, context, testing,
};

