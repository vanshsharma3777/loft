"use client";

import { createPortal } from "react-dom";
import { createContext, useContext, useState, useRef, type ReactNode } from "react";

const expandControl = "flex items-center gap-[6px] text-accent! bg-[#00d5f50a]! hover:bg-[#00d5f51c]! [border:1px_solid_#00d5f544]! rounded-[9px]! px-[11px]! py-[6px]! [font:13px/1.5_var(--mono)]! compact:min-h-[40px]";

const ActionSlot = createContext<HTMLDivElement | null>(null);

export function ChapterRow({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  const [slot, setSlot] = useState<HTMLDivElement | null>(null);
  return <>
    <div className="chapterRow mb-[16px] flex items-center justify-between gap-[10px] [&>div]:flex-none [&_h2]:m-0! [@media(max-width:480px)]:[&_h2]:text-[26px]! [@media(max-width:480px)]:[&_h2]:gap-[8px]!">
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
      <button type="button" className={[expandControl, "expandButton [.expandable>&]:m-[0_0_8px_auto] [@media(max-width:480px)]:in-[.chapterRow]:px-[8px]!"].join(" ")} ref={trigger} onClick={expand}
        aria-label={"Expand " + title} aria-haspopup="dialog">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5" />
        </svg>
        Expand
      </button>
  );
  return (
    <div className={editor ? "expandable min-w-0 editPanel" : "expandable min-w-0"}>
      {showButton && (slot ? createPortal(action, slot) : action)}
      <div ref={panel} className="[&_.code]:cursor-zoom-in [&_.code_.line]:cursor-zoom-in!" onClick={event => {
        if (!(event.target instanceof Element) || !event.target.closest(".code, textarea")) return;
        if (event.target instanceof HTMLTextAreaElement && event.target.selectionStart !== event.target.selectionEnd) return;
        if (!window.getSelection()?.isCollapsed) return;
        expand();
      }}>{children}</div>
      <dialog ref={dialog} className="largeCode m-auto h-[94dvh] max-h-none w-[min(96vw,1500px)] max-w-none overscroll-contain rounded-[16px] [border:1px_solid_var(--divider)] bg-(--expand-fill) p-[0_24px_20px] text-(--expand-text) backdrop:bg-(--expand-veil) backdrop:backdrop-blur-[8px] open:flex open:flex-col compact:h-dvh compact:w-screen compact:rounded-none compact:border-0 compact:p-[0_12px_24px]" aria-label={title} onClose={() => {
        if (dialog.current && panel.current) transfer(dialog.current, panel.current);
        trigger.current?.focus({ preventScroll: true });
      }}>
        <div className="largeBar sticky top-0 z-2 flex flex-none items-center justify-between gap-[10px] bg-(--expand-fill) py-[16px] [font:15px_var(--mono)] compact:text-[13px]">
          <strong>{title}</strong>
          <button className={[expandControl, "flex-none"].join(" ")} type="button" onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        {large}
      </dialog>
    </div>
  );
}
