import type { Flow } from "./flows";

function field(name: string, value: string | number, active: boolean) {
  return <div className="node" data-on={active}>
    <span>{name}</span><strong key={value}>{value}</strong>
  </div>;
}

export const generators: Flow = {
  input: { label: "First token", min: 1, max: 50, initial: 10 },
  guide: "Each next request resumes the same generator. Watch it keep the number while the caller receives a token.",
  lines: (lines, n) => lines.map(([s, note]) => [s.replace("tokens(10)", "tokens(" + n + ")"), note]),
  frames(n) {
    const scene = (state: string, number: number | null, output: string) => <>
      {field("Generator", state, state === "Running")}
      {field("Saved number", number ?? "—", number !== null)}
      {field("Tokens printed", output, state === "Paused")}
    </>;
    return [
      { at: /queue = tokens/, text: "Create a generator. It has not started yet.", scene: scene("Ready", null, "—") },
      { at: /next\(queue\)/, text: "Ask for a token. Start the generator.", scene: scene("Running", null, "—") },
      { at: /number = start/, text: "Copy " + n + " into number.", scene: scene("Running", n, "—") },
      { at: /yield number/, text: "Send " + n + " back to print. Pause here.", scene: scene("Paused", n, String(n)) },
      { at: /next\(queue\)/, occurrence: 2, text: "Ask again. The generator remembers " + n + ".", scene: scene("Running", n, String(n)) },
      { at: /number \+= 1/, text: "Continue after the first yield. Add one.", scene: scene("Running", n + 1, String(n)) },
      { at: /yield number/, occurrence: 2, text: "Send " + (n + 1) + " back to print and pause again.",
        scene: scene("Paused", n + 1, n + ", " + (n + 1)), output: n + "\n" + (n + 1) },
    ];
  },
};

export const decorators: Flow = {
  input: { label: "Items", min: 0, max: 20, initial: 3 },
  guide: "The decorator sets up a wrapper once. Follow a call into the original price function and back out through the wrapper.",
  lines: (lines, n) => lines.map(([s, note]) => [s.replace("price(3)", "price(" + n + ")"), note]),
  frames(n) {
    const amount = n * 4;
    const output = "Total: " + amount;
    const scene = (stage: number) => <>
      {field("Caller", stage === 5 ? output : stage < 2 ? "Setup" : "price(" + n + ")", stage === 5)}
      {field("Wrapper", stage < 2 ? "Ready" : stage < 4 ? "count = " + n : output, [1, 2, 4].includes(stage))}
      {field("Original price", stage < 3 ? "—" : n + " × 4 = " + amount, stage === 3)}
    </>;
    return [
      { at: /@labelled/, text: "Give the original price function to labelled.", scene: scene(0) },
      { at: /return wrapper/, text: "Save the wrapper under the name price.", scene: scene(1) },
      { at: /print\(price/, text: "Call the wrapper with " + n + " items.", scene: scene(2) },
      { at: /amount = function/, text: "Pass the count into the original function.", scene: scene(2) },
      { at: /return count/, text: "Multiply by 4. Send " + amount + " back to the wrapper.", scene: scene(3) },
      { at: /return f"/, text: "Add the label to the amount.", scene: scene(4) },
      { at: /print\(price/, text: "Print the text returned by the wrapper.", scene: scene(5), output },
    ];
  },
};

