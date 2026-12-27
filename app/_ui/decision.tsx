"use client";

import { useState } from "react";
import type { Lines } from "./api";
import Code from "./code";
import styles from "./decision.module.css";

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
        <div className={styles.diagram}>
          <label>
            Bill amount · ${total}
            <input type="range" min="40" max="60" value={total}
              onChange={event => setTotal(Number(event.target.value))} />
          </label>
          <div className={styles.test}>Is ${total} at least $50?</div>
          <div className={styles.paths}>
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

