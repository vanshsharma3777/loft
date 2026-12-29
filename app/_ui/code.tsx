import Scroll from "./scroll";
import type { Lines } from "./api";
export default function Code({
  lines,
  active,
  choose,
  changed = [],
}: {
  lines: Lines;
  active?: number;
  changed?: number[];
  choose?: (i: number) => void;
}) {
  return (
    <Scroll className="code" label="Code">
      {lines.map(([line], i) => {
        const content = (
          <>
            <em>{i + 1}</em>
            <code>
              {line
                .split(
                  /(\b(?:def|if|else|let|return|func|fn|int|class|public|static|import|package|void)\b|\b\d+\b|\bfact\b)/g,
                )
                .map((s, j) =>
                  j % 2 ? (
                    <span
                      key={j}
                      className={
                        s === "fact"
                          ? "text-success"
                          : /^\d/.test(s)
                            ? "text-[color:var(--yellow)]"
                            : "text-accent"
                      }
                    >
                      {s}
                    </span>
                  ) : (
                    s
                  ),
                )}
            </code>
          </>
        );
        const className = active === i || changed.includes(i) ? "line selected" : "line";
        return choose && lines[i][1] ? (
          <button
            key={i}
            className={className}
            aria-pressed={active === i}
            onClick={() => choose(i)}
          >
            {content}
          </button>
        ) : (
          <div key={i} className={className}>
            {content}
          </div>
        );
      })}
    </Scroll>
  );
}
