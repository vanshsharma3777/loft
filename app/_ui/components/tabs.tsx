"use client";
import { useState, type ReactNode } from "react";

export default function Tabs({ items, controls }: { controls?: ReactNode; items: { label: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  const flow = controls !== undefined;
  const button = "border-0! rounded-[999px]! bg-transparent!";
  const appearance = flow
    ? "p-[7px_13px]! compact:px-[5px]! compact:flex-1 [font:500_12px_var(--mono)]! text-muted! aria-pressed:text-accent! aria-pressed:bg-[#00d5f519]! light:aria-pressed:bg-[#d4f6fa]! aria-pressed:shadow-[inset_0_0_0_1px_#00d5f538]!"
    : "px-[16px]! py-[6px]! aria-pressed:bg-[rgb(139_124_255/.3)]! aria-pressed:shadow-[inset_0_1px_0_rgb(255_255_255/.25)]";
  const tabs = <div className={["glassTabs inline-flex gap-[4px] rounded-[999px] [border:1px_solid_var(--card-edge)]", flow ? "p-[3px] bg-(--flow-canvas) compact:flex compact:w-full" : "m-[12px] bg-white/5 p-[4px]"].join(" ")} role="group" aria-label="View">
    {items.map((t, i) => <button className={[button, appearance].join(" ")} key={t.label} type="button" aria-pressed={active === i} onClick={() => setActive(i)}>{t.label}</button>)}
  </div>;
  return <>
    {flow ? <div className="labhead">{tabs}{controls}</div> : tabs}
    {items[active].content}
  </>;
}
