import type { ReactNode } from "react";
import type { Flow, Frame } from "./flows";

export type Value = string | number;
export type Row = [label: string, value: Value];
export type Step = [line: RegExp, text: string, scene: ReactNode, occurrence?: number];

export function boxes(active: number, ...rows: Row[]) {
  return <div className="traceRows">{rows.map(([label, value], i) =>
    <div key={label} className="node" data-on={i === active}>
      <span>{label}</span><strong key={value}>{value}</strong>
    </div>)}</div>;
}

export function positions(items: Value[], active = -1) {
  return <div className="traceSlots">{items.map((item, i) =>
    <div key={i} className="node" data-on={i === active}>
      <span>[{i}]</span><strong key={item}>{item}</strong>
    </div>)}</div>;
}

export function slider(label: string, initial: number, min: number, max: number) {
  return { label, initial, min, max };
}

export function choices(label: string, names: string[], initial = 0) {
  return { label, initial, options: names.map((_, i) => i), names };
}

export function lesson(
  guide: string, input: NonNullable<Flow["input"]>, find: string,
  replace: (n: number) => string, steps: (n: number) => Step[], output: (n: number) => string,
): Flow {
  return {
    guide, input,
    lines: (lines, n) => lines.map(([code, note]) => [code.replace(find, replace(n)), note]),
    frames: n => steps(n).map(([at, text, scene, occurrence], i, all): Frame =>
      ({ at, text, scene, occurrence, output: i === all.length - 1 ? output(n) : undefined })),
  };
}
