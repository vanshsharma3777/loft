"use client";

import { useState } from "react";
import type { Lines } from "./api";
import Code from "./code";

export default function Decision({ lines }: { lines: Lines }) {
  const [total, setTotal] = useState(50);
  const free = total >= 50;
  const output = free ? "Free" : "Paid";
  const example: Lines = lines.map(([line, note]) => [
    line.replace(/(?<!>)= 50/, "= " + total),
    note,
  ]);
  const active = lines.findIndex(([line]) => line.includes(output));

  return (
    <>
      <h2>Which path runs?</h2>
      <p>Move the bill from $49 to $50, then to $51. Watch which line prints a word.</p>
      <div className="split">
        <div className="min-w-0 text-center [&_input]:[display:block] [&_input]:w-full! [&_input]:max-w-none [&_input]:m-[12px_auto_24px]!">
          <label>
            Bill amount · ${total}
            <input type="range" min="40" max="60" value={total}
              onChange={event => setTotal(Number(event.target.value))} />
          </label>
          <div className="p-[14px] [border:1px_solid_var(--primary)]">Is ${total} at least $50?</div>
          <div className="grid grid-cols-[1fr_1fr] gap-[12px] pt-[32px] [&_div]:relative [&_div]:[border:1px_solid_currentColor] [&_div]:p-[12px] [&_div]:leading-[1.7] [&_div]:before:absolute [&_div]:before:left-1/2 [&_div]:before:top-[-33px] [&_div]:before:h-[32px] [&_div]:before:[border-left:2px_dashed_currentColor] motion-safe:[&_div]:[transition:background-color_160ms,color_160ms] [&_[data-taken=true]]:bg-accent [&_[data-taken=true]]:text-(--on-accent) [&_[data-taken=true]]:font-bold [&_[data-taken=true]]:border-accent [&_[data-taken=true]]:before:[border-left:4px_solid_var(--primary)]">
            <div data-taken={free}>Yes · if<br />Free</div>
            <div data-taken={!free}>No · else<br />Paid</div>
          </div>
          <p role="status">
            ${total} is {total === 50 ? "exactly" : free ? "above" : "below"} $50.
            The program prints <b>{output}</b>.
          </p>
        </div>
        <Code lines={example} active={active} />
      </div>
    </>
  );
}

