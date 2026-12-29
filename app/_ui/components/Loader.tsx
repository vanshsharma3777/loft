const sizes = {
  inline: "inline-flex items-center gap-[8px] opacity-0 animate-[loaderAppear_0s_.2s_forwards]",
  panel: "my-[24px]",
  page: "my-[18vh]",
};

function Stack({ inline }: { inline: boolean }) {
  const piece = inline
    ? "h-[4px]! w-[18px]! rounded-[4px] [background:linear-gradient(90deg,var(--title-from),var(--title-to))]! motion-safe:animate-[loaderRise_1.2s_ease-in-out_infinite]"
    : "absolute inset-x-0 h-[2em]! w-full! rounded-none [clip-path:polygon(50%_0,100%_42%,100%_58%,50%_100%,0_58%,0_42%)] before:absolute before:inset-0 before:[clip-path:polygon(50%_0,100%_42%,50%_84%,0_42%)] motion-safe:animate-[loaderLift_1.8s_ease-in-out_infinite]";
  const layers = inline
    ? ["", "[animation-delay:.2s]!", "[animation-delay:.4s]!"]
    : [
        "bottom-0 [background:var(--stack-base)]! before:[background:var(--stack-base-top)]",
        "bottom-[.78em] [background:var(--stack-middle)]! before:[background:var(--stack-middle-top)] [animation-delay:-.16s]!",
        "bottom-[1.56em] [background:var(--stack-cap)]! before:[background:var(--stack-cap-top)] [animation-delay:-.32s]!",
      ];
  return <span aria-hidden="true" className={inline ? "flex flex-col-reverse gap-[4px]" : "relative h-[4em] w-[3.5em]"}>
    {layers.map(layer => <i key={layer} className={[piece, layer].join(" ")} />)}
  </span>;
}

// Stays invisible for 200 ms (in CSS), so quick waits never flicker.
export default function Loader({ label = "Loading…", size = "panel" }: { label?: string; size?: "page" | "panel" | "inline" }) {
  const inline = size === "inline";
  const block = "mx-auto flex w-fit flex-col items-center gap-[18px] opacity-0 animate-[loaderAppear_.18s_ease-out_.2s_forwards] motion-reduce:[animation-duration:0s]!";
  return <span className={inline ? sizes.inline : [block, sizes[size], size === "page" ? "text-[18px]" : "text-[13px]"].join(" ")} role="status">
    <Stack inline={inline} />
    <span className={inline ? "text-[13px]" : "text-center [font:500_13px/1.5_var(--mono),monospace] text-(--loader-label)"}>{label}</span>
  </span>;
}
