"use client";

import { useEffect, useRef, useState } from "react";
import ContactLinks from "./ContactLinks";

export default function ContactMenu() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (root.current?.contains(document.activeElement)) trigger.current?.focus();
      setOpen(false);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return <div ref={root} className="relative"
    onPointerEnter={e => { if (e.pointerType === "mouse") setOpen(true); }}
    onPointerLeave={e => {
      if (e.pointerType === "mouse" && !root.current?.querySelector("a:focus-visible")) setOpen(false);
    }}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
    <button className="flex min-h-[40px] items-center gap-[6px] border-0! bg-none! bg-transparent! p-0! text-inherit! shadow-none! [font:inherit]! aria-expanded:text-accent! [&>svg]:text-accent aria-expanded:[&>svg]:[transform:rotate(180deg)] motion-safe:[&>svg]:[transition:transform_.2s]" type="button" ref={trigger} aria-expanded={open} aria-controls="contact-links"
      onClick={() => setOpen(value => !value)}>
      Contact <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
        <path d="m2 4 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </button>
    <div id="contact-links" className="absolute top-full right-0 z-5 w-[178px] pt-[8px]" hidden={!open}
      onClick={e => { if ((e.target as Element).closest("a")) setOpen(false); }}>
      <ContactLinks menu />
    </div>
  </div>;
}
