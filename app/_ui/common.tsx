"use client";
import { Account } from "./account";
import Link from "next/link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { languages, names, Missing, type Lang } from "./api";
export function useLang() {
  const lang = useSearchParams().get("lang") as Lang;
  return languages.includes(lang) ? lang : "python";
}
export function Jump({
  to,
  children,
  className,
}: {
  to: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link className={className} href={to.split("#")[0] + "?lang=" + useLang() + (to.includes("#") ? "#" + to.split("#")[1] : "")}>
      {children}
    </Link>
  );
}
export function Shell({ children }: { children: ReactNode }) {
  const path = usePathname(),
    lang = useLang(),
    router = useRouter();
  const topic =
    path.match(/^\/(?:learn|compare)\/([\w-]+)/)?.[1] || "recursion";
  return (
    <div data-lang={lang}>
      <header>
        <nav>
          <Jump to="/" className="brand">
            <svg width="34" height="34" viewBox="0 0 32 32" aria-hidden>
              {[0, 1, 2, 3].map((i) => (
                <path
                  key={i}
                  fill="var(--primary)"
                  fillOpacity={0.55 + i * 0.15}
                  transform={"translate(0 " + (18 - i * 6) + ")"}
                  d="M1 7 16 0 31 7 16 14Z"
                  stroke="black"
                />
              ))}
            </svg>
            LearnStack
          </Jump>
          <div className="links">
            {Object.entries({
              Home: "/",
              Learn: "/learn",
              Compare: "/compare/" + topic,
              Progress: "/progress",
            }).map(([name, url]) => (
              <Jump
                key={name}
                to={url}
                className={
                  path.split("/")[1] === url.split("/")[1] ? "active" : ""
                }
              >
                {name}
              </Jump>
            ))}
          </div>
          <label className="switch">
            <select
              aria-label="Language"
              value={lang}
              onChange={(e) =>
                router.push(path + "?lang=" + e.target.value + location.hash, { scroll: false })
              }
            >
              {languages.map((l) => (
                <option key={l} value={l}>
                  {names[l]}
                </option>
              ))}
            </select>
          </label>
          <Account/>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
}
export function Lost() {
  return (
    <>
      <small>404</small>
      <h1>Page not found.</h1>
      <p>This lesson or shared link may no longer exist.</p>
      <Jump to="/learn" className="primary">
        Browse topics →
      </Jump>
    </>
  );
}
export function Load<T>({
  load,
  children,
}: {
  load: () => Promise<T>;
  children: (data: T) => ReactNode;
}) {
  const [state, set] = useState<{ data: T } | { error: unknown }>();
  const [attempt, retry] = useState(0);
  useEffect(() => {
    let active = true;
    Promise.resolve()
      .then(load)
      .then(
        (data) => {
          if (active) set({ data });
        },
        (error) => {
          if (active) set({ error });
        },
      );
    return () => {
      active = false;
    };
  }, [load, attempt]);
  if (!state) return <p className="loadingData" role="status">Loading…</p>;
  if ("error" in state)
    return state.error instanceof Missing ? (
      <Lost />
    ) : (
      <div role="alert">
        <p>Could not load this section. {String(state.error)}</p>
        <button
          onClick={() => {
            set(undefined);
            retry(attempt + 1);
          }}
        >
          Retry
        </button>
      </div>
    );
  return state.data ? children(state.data) : <p>No data available.</p>;
}
