import type { ReactNode } from "react";

const surface = {
  stack: "rounded-[24px] [background:var(--lab-fill)] shadow-(--lab-shadow)",
  values: "valuesLab rounded-[24px] [background:var(--lab-fill)] shadow-(--lab-shadow)",
  flow: "flowLab [--inset:clamp(14px,2vw,24px)] rounded-[18px] bg-(--flow-fill) shadow-(--flow-shadow)",
};

export default function Lab({ children, kind }: { children: ReactNode; kind: keyof typeof surface }) {
  return <section className={["lab relative mx-auto my-[24px] overflow-hidden [border:1px_solid_var(--lab-edge)] [backdrop-filter:blur(20px)_saturate(160%)] compact:my-[16px] compact:flex compact:flex-col", surface[kind]].join(" ")}>
    {children}
  </section>;
}
