import type { ReactNode } from "react";

const nodeStyle = [
  "[&_.node]:flex [&_.node]:min-w-0 [&_.node]:flex-wrap [&_.node]:items-center [&_.node]:justify-between [&_.node]:gap-x-[14px] [&_.node]:gap-y-[6px]",
  "[&_.node]:rounded-[10px] [&_.node]:[border:1px_solid_var(--node-edge)] [&_.node]:bg-(--node-bg) [&_.node]:px-[16px] [&_.node]:py-[14px] [&_.node]:text-(--node-text) [&_.node]:[font:13px/1.55_var(--mono)]",
  "motion-safe:[&_.node]:[transition:background-color_.2s,border-color_.2s,box-shadow_.2s] [&_.node[data-on=true]]:text-(--node-active) [&_.node[data-on=true]]:bg-(--node-highlight) [&_.node[data-on=true]]:border-accent [&_.node[data-on=true]]:shadow-[inset_3px_0_var(--primary),0_4px_16px_#00d5f510]",
  "[&_.node_strong]:[font:600_14px/1.5_var(--mono)] [&_.node_strong]:text-success motion-safe:[&_.node_strong]:animate-[writeValue_.22s_ease-out] [&_.flow>.node_strong]:ml-auto [&_.flow>.node_strong]:text-right",
  "compact:[&_.node]:px-[12px] compact:[&_.node]:py-[10px] compact:[&_.node]:text-[12px] compact:[&_.node_strong]:text-[13px]",
].join(" ");

const surface = {
  stack: "rounded-[24px] [background:var(--lab-fill)] shadow-(--lab-shadow)",
  values: "valuesLab rounded-[24px] [background:var(--lab-fill)] shadow-(--lab-shadow)",
  flow: [nodeStyle, "flowLab [--inset:clamp(14px,2vw,24px)] rounded-[18px] bg-(--flow-fill) shadow-(--flow-shadow)"].join(" "),
};

export default function Lab({ children, kind }: { children: ReactNode; kind: keyof typeof surface }) {
  return <section className={["lab relative mx-auto my-[24px] overflow-hidden [border:1px_solid_var(--lab-edge)] [backdrop-filter:blur(20px)_saturate(160%)] compact:my-[16px] compact:flex compact:flex-col", surface[kind]].join(" ")}>
    {children}
  </section>;
}
