"use client";
import { useState, type ReactNode } from "react";

export default function Tabs({ items }: { items: { label: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  return <>
    <div className="glassTabs" role="group" aria-label="View">
      {items.map((t, i) => <button key={t.label} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>{t.label}</button>)}
    </div>
    {items[active].content}
  </>;
}
