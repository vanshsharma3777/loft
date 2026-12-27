"use client";

import { useEffect, useRef, type ReactNode } from "react";

// The native scroll area keeps arrow keys, touch and text selection working.
export function useEdges<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    function update() {
      if (!node) return;
      const { scrollTop: y, scrollLeft: x, clientWidth: w, clientHeight: h } = node;
      const edges = [
        y > 1 && "top", x > 1 && "left",
        node.scrollHeight - y > h + 1 && "bottom",
        node.scrollWidth - x > w + 1 && "right",
      ].filter(Boolean).join(" ");
      if (node.dataset.edges !== edges) node.dataset.edges = edges;
    }
    const size = new ResizeObserver(update);
    size.observe(node);
    const changes = new MutationObserver(update);
    changes.observe(node, { childList: true, subtree: true, characterData: true });
    node.addEventListener("scroll", update, { passive: true });
    node.addEventListener("input", update);
    node.addEventListener("toggle", update, true);
    document.fonts.ready.then(update);
    update();
    return () => {
      size.disconnect();
      changes.disconnect();
      node.removeEventListener("scroll", update);
      node.removeEventListener("input", update);
      node.removeEventListener("toggle", update, true);
    };
  });
  return ref;
}

export default function Scroll({ children, label, className }: {
  children: ReactNode; label: string; className: string;
}) {
  const ref = useEdges<HTMLDivElement>();
  return <div ref={ref} tabIndex={0} role="region" aria-label={label}
    className={"scrollArea " + className}>{children}</div>;
}
