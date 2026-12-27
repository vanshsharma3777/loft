import type { Flow, Frame } from "./flows";

export const functions: Flow = {
  input: { label: "First number", min: 0, max: 99, initial: 10 },
  guide: "Follow the first call to add. A call frame is a temporary place for the names and values used by the function.",
  lines: (lines, n) => lines.map(([code, note]) => [code.replace("add(10, 20)", `add(${n}, 20)`), note]),
  frames(n, lang) {
    const sum = n + 20;
    const stored = lang === "python" || lang === "go";
    const call = new RegExp(`add\\(${n}, 20\\)`);
    const output = lang === "python" ? String(sum) : `Sum: ${sum}`;
    const scene = (stage: number) => {
      const open = stage === 1 || stage === 2;
      return <div className="callDiagram">
        <div className="traceBox">
          <small>Caller</small>
          <b>{stage < 3 ? `add(${n}, 20)` : stored ? `result = ${sum}` : `add returned ${sum}`}</b>
        </div>
        <div className="transfer" key={stage}>
          {stage === 0 && <span>Arguments · {n}, 20</span>}
          {stage === 1 && <span className="inbound">↓ {n}, 20</span>}
          {stage === 2 && <span>{n} + 20 = {sum}</span>}
          {stage === 3 && <span className="outbound">↑ {sum}</span>}
          {stage === 4 && <span>Output</span>}
        </div>
        {open ? <div className="traceBox openFrame">
          <small>add · Call frame</small>
          <div><b>a = {n}</b><b>b = 20</b></div>
        </div> : <div className="traceBox">
          {stage === 4 ? <strong>{output}</strong> : stage === 0 ? "Ready to call" : "Frame closed"}
        </div>}
      </div>;
    };
    return [
      { at: call, text: `Call add with ${n} and 20. These inputs are called arguments.`, scene: scene(0) },
      { at: /(?:def|func|fn|static int) add\(/, text: `Open a call frame. The names a and b now hold ${n} and 20.`, scene: scene(1) },
      { at: /a \+ b/, text: `Add ${n} and 20 to get ${sum}.`, scene: scene(2) },
      { at: call, text: `Close the frame. ${stored ? "Save " + sum + " in result." : "Pass " + sum + " back to the print instruction."}`, scene: scene(3) },
      { at: stored ? /[Pp]rint.*result/ : call, text: `Print “${output}”.`, scene: scene(4), output },
    ];
  },
};

export function cases(kind: "switch" | "match"): Flow {
  const status = kind === "match";
  const name = status ? "status" : "day";
  const choices = status ? [200, 404, 500, 418] : [1, 2, 3, 4];
  const outputs = status
    ? ["Request successful", "Resource not found", "Internal server error", "Unknown status code"]
    : ["Monday", "Tuesday", "Wednesday", "Invalid day"];
  return {
    input: { label: status ? "Status" : "Day", initial: status ? 404 : 3, options: choices },
    guide: status
      ? "Follow the first match in the example. The underscore catches any other status. Try 418."
      : "Check the day against each case. Try 4 to see what default does when no number matches.",
    lines: (lines, n) => lines.map(([code, note]) => [
      code.replace(status ? /status = 404/ : /day (:=|=) 3/, s => s.replace(/\d+$/, String(n))), note,
    ]),
    frames(n, lang) {
      const hit = choices.indexOf(n);
      const output = outputs[hit];
      const labels = [...choices.slice(0, 3).map(String), status ? "_" : "default"];
      const scene = (current = -1, printed = false) => <div className="caseDiagram">
        <div className="caseInput">{name} = <b>{n}</b></div>
        <div className="caseList">
          {current >= 0 && <b className="caseProbe" style={{ top: current * 25 + "%" }}>{n} →</b>}
          {labels.map((label, i) => {
            const state = i < current ? "miss" : i === current ? i === hit ? "hit" : "miss" : "idle";
            return <div key={label} className="caseRow" data-state={state}>
              <b>{label}</b>
              <span>{state === "hit" ? "✓ Match" : state === "miss" ? "No" : printed ? "Skipped" : "—"}</span>
            </div>;
          })}
        </div>
        <div className="caseOutput">{printed ? <strong>{output}</strong> : "No output yet"}</div>
      </div>;
      const steps: Frame[] = [
        { at: new RegExp(name + " :?= " + n), text: `Store ${n} in ${name}.`, scene: scene() },
        { at: status ? /match status/ : /switch \(?day/, text: `Look for a case that matches ${n}.`, scene: scene() },
      ];
      for (let i = 0; i <= hit; i++) {
        const label = labels[i];
        const at = lang === "rust" ? new RegExp("^\\s*" + label + " =>")
          : new RegExp("^\\s*" + (label === "default" ? label : "case " + label) + ":");
        const text = i === 3 ? `No number matched. Use ${label}.`
          : i === hit ? `${label} matches. Run this case only.` : `${n} is not ${label}. Skip this case.`;
        steps.push({ at, text, scene: scene(i) });
      }
      steps.push({ at: new RegExp('"' + output + '"'), text: `Print “${output}”.`, scene: scene(hit, true), output });
      if (lang === "java" && hit < 3) {
        steps.push({ at: /break;/, occurrence: hit + 1, text: "Leave the switch. No other case runs.", scene: scene(hit, true), output });
      }
      return steps;
    },
  };
}
