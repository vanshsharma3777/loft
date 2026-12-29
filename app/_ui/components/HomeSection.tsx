import type { ComponentProps } from "react";

export default function HomeSection(props: Omit<ComponentProps<"section">, "className">) {
  return <section {...props} className="band [border-top:1px_solid_var(--edge)] py-[56px] compact:py-[34px] [&_h2]:mt-[14px]!" />;
}
