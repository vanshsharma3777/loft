import type { Flow, Frame } from "./flows";

function field(label: string, value: string | number, active: boolean) {
  return <div className="node" data-on={active}>
    <span>{label}</span><strong key={value}>{value}</strong>
  </div>;
}

export const staticMembers: Flow = {
  input: { label: "Starting count", initial: 0, min: 0, max: 20 },
  guide: "Both tickets use one class counter. Each keeps a separate copy of the number it received.",
  lines: (lines, n) => lines.map(([s, note]) => [s.replace("count = 0", "count = " + n), note]),
  frames(n) {
    const scene = (count: number, first: string | number, second: string | number, active: number) => <>
      {field("Ticket.count", count, active === 0)}
      <div className="branches">
        {field("first.number", first, active === 1)}
        {field("second.number", second, active === 2)}
      </div>
    </>;
    return [
      { at: /static int count/, text: "The class starts with one shared counter.", scene: scene(n, "—", "—", 0) },
      { at: /Ticket first =/, text: "Create the first ticket. Its own number starts at zero.", scene: scene(n, 0, "—", 1) },
      { at: /count\+\+/, text: "Add one to the shared count.", scene: scene(n + 1, 0, "—", 0) },
      { at: /number = count/, text: "Copy the count into the first ticket.", scene: scene(n + 1, n + 1, "—", 1) },
      { at: /Ticket second =/, text: "Create another ticket. It has its own number.", scene: scene(n + 1, n + 1, 0, 2) },
      { at: /count\+\+/, text: "Increase the same counter. The first number stays put.", scene: scene(n + 2, n + 1, 0, 0) },
      { at: /number = count/, text: "Copy the new count into the second ticket.", scene: scene(n + 2, n + 1, n + 2, 2) },
      { at: /println/, text: "Print the second number, " + (n + 2) + ".", scene: scene(n + 2, n + 1, n + 2, 2), output: String(n + 2) },
    ];
  },
};

export const polymorphism: Flow = {
  input: { label: "Courier fee", initial: 8, min: 1, max: 20 },
  guide: "Both orders call the same checkout method. Watch which object receives the request for a fee.",
  lines: (lines, n) => lines.map(([s, note]) => [s.replace("return 8", "return " + n), note]),
  frames(n, lang) {
    const python = lang === "python";
    const steps: Frame[] = [];
    const scene = (type: string, value: string, stage: number) => <>
      {field("checkout", type, stage === 0)}
      {field("option.fee()", type + ".fee()", stage === 1)}
      {field("Returned fee", value, stage === 2)}
    </>;
    for (const type of ["Pickup", "Courier"]) {
      const fee = type === "Pickup" ? 0 : n;
      steps.push(
        { at: new RegExp((python ? "checkout\\(" : "new ") + type), text: "Pass a " + type + " object to checkout.", scene: scene(type, "—", 0) },
        { at: /option\.fee/, text: "Look up fee on the " + type + " object.", scene: scene(type, "—", 1) },
        { at: new RegExp(python ? "^\\s*return " + fee + "$" : "@Override int fee.*return " + fee + ";"), text: type + " returns " + fee + ".", scene: scene(type, String(fee), 2) },
      );
    }
    steps.push({ at: /print(?:ln)?\(/, text: "Add the two fees and print " + n + ".", output: String(n),
      scene: <>{field("Pickup", 0, false)}{field("Courier", n, false)}{field("Total", n, true)}</> });
    return steps;
  },
};

export const threads: Flow = {
  guide: "This is one possible order. If the worker finishes first, join returns right away. Either way, Saved appears before Done.",
  frames() {
    const scene = (main: string, worker: string, output: string) => <>
      <div className="branches">
        {field("Main", main, main !== "Waiting")}
        {field("Worker", worker, worker === "Running")}
      </div>
      {field("Output", output, output !== "—")}
    </>;
    return [
      { at: /(?:new |worker = )Thread\(/, text: "Prepare the worker. It has no output yet.", scene: scene("Running", "Ready", "—") },
      { at: /worker.start/, text: "Start the worker. Both threads can now run.", scene: scene("Running", "Running", "—") },
      { at: /worker.join/, text: "In this run, the main thread reaches join first. It waits.", scene: scene("Waiting", "Running", "—") },
      { at: /print(?:ln)?\("Saved"/, text: "The worker prints Saved.", scene: scene("Waiting", "Running", "Saved") },
      { at: /worker.join/, text: "The worker has finished. The wait ends.", scene: scene("Running", "Finished", "Saved") },
      { at: /print(?:ln)?\("Done"/, text: "The main thread can now print Done.", scene: scene("Finished", "Finished", "Saved → Done"), output: "Saved\nDone" },
    ];
  },
};
