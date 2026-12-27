"use client";

import { createPortal } from "react-dom";
import { createContext, useContext, useState, useRef, type ReactNode } from "react";

const ActionSlot = createContext<HTMLDivElement | null>(null);

export function ChapterRow({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const [slot, setSlot] = useState<HTMLDivElement | null>(null);
  return <>
    <div className="chapterRow">
      {heading}
      <div ref={setSlot} />
    </div>
    <ActionSlot.Provider value={slot}>{children}</ActionSlot.Provider>
  </>;
}

export default function Expand({ title, children, large, showButton = true, editor = false }: {
  title: string;
  children: ReactNode;
  large: ReactNode;
  editor?: boolean;
  showButton?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  function transfer(from: HTMLElement, to: HTMLElement) {
    const source = from.querySelector("textarea, .code");
    const target = to.querySelector("textarea, .code");
    if (!source || !target) return;
    if (source instanceof HTMLTextAreaElement && target instanceof HTMLTextAreaElement) {
      target.focus({ preventScroll: true });
      target.setSelectionRange(source.selectionStart, source.selectionEnd);
    }
    target.scrollTop = source.scrollTop;
    target.scrollLeft = source.scrollLeft;
  }

  function expand() {
    const modal = dialog.current;
    if (!modal || !panel.current || modal.open) return;
    modal.showModal();
    transfer(panel.current, modal);
  }

  const slot = useContext(ActionSlot);
  const action = (
      <button type="button" className="expandButton" ref={trigger} onClick={expand}
        aria-label={"Expand " + title} aria-haspopup="dialog">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5" />
        </svg>
        Expand
      </button>
  );
  return (
    <div className={editor ? "expandable editPanel" : "expandable"}>
      {showButton && (slot ? createPortal(action, slot) : action)}
      <div ref={panel} className="inlineCode" onClick={event => {
        if (!(event.target instanceof Element) || !event.target.closest(".code, textarea")) return;
        if (event.target instanceof HTMLTextAreaElement && event.target.selectionStart !== event.target.selectionEnd) return;
        if (!window.getSelection()?.isCollapsed) return;
        expand();
      }}>{children}</div>
      <dialog ref={dialog} className="largeCode" aria-label={title} onClose={() => {
        if (dialog.current && panel.current) transfer(dialog.current, panel.current);
        trigger.current?.focus({ preventScroll: true });
      }}>
        <div className="largeBar">
          <strong>{title}</strong>
          <button type="button" onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        {large}
      </dialog>
    </div>
  );
}
