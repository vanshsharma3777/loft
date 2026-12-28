"use client";
import Loader from "./components/Loader";
import { Account } from "./account";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState, type ReactNode, useTransition } from "react";
import { languages, names, Missing, type Lang } from "./api";
export const PreferredLang = createContext<Lang>("python");
export function useLang() {
  const saved = useContext(PreferredLang);
  const lang = useSearchParams().get("lang") as Lang;
  return languages.includes(lang) ? lang : saved;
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
  const [switching, startSwitch] = useTransition();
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
            <Image src="/loft-icon.png" alt="" width={30} height={34} unoptimized />
            loft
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
          <div className="navActions">
            <label className="switch">
              {switching && <Loader size="inline" label="Switching…" />}
              <select
                disabled={switching}
                aria-label="Language"
                value={lang}
                onChange={(e) => {
                  const next = e.target.value;
                  startSwitch(async () => {
                  await fetch("/api/preference", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ language: next }),
                  }).catch(() => {});
                  router.push(path + "?lang=" + next + location.hash, { scroll: false });
                  router.refresh();
                  });
                }}
              >
                {languages.map((l) => (
                  <option key={l} value={l}>
                    {names[l]}
                  </option>
                ))}
              </select>
            </label>
            <Account />
          </div>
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
  fallback,
  load,
  children,
}: {
  fallback?: ReactNode;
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
  if (!state) return fallback ?? <Loader />;
  if ("error" in state)
    return state.error instanceof Missing ? (
      <Lost />
    ) : (
      <div role="alert">
        {fallback}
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
