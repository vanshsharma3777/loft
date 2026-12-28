"use client";
import ContactMenu from "./components/ContactMenu";
import Loader from "./components/Loader";
import { Account } from "./account";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode, useTransition } from "react";
import { languages, names, Missing, type Lang } from "./api";
import Visitors from "./visitors";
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
  const [switchError, setSwitchError] = useState(false);
  const languageControl = useRef<HTMLSelectElement>(null);
  const restoreFocus = useRef(false);
  useEffect(() => {
    if (switching || !restoreFocus.current) return;
    restoreFocus.current = false;
    if (document.activeElement === document.body) {
      languageControl.current?.focus({ preventScroll: true });
    }
  }, [switching]);
  const path = usePathname(),
    lang = useLang(),
    router = useRouter();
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
            <ContactMenu key={path} />
          </div>
          <div className="navActions">
            <div className="switch">
              {switching && <Loader size="inline" label="Switching…" />}
              <select
                ref={languageControl}
                disabled={switching}
                aria-label="Language"
                onBlur={() => setSwitchError(false)}
                value={lang}
                onChange={(e) => {
                  if (switching) return;
                  const next = e.target.value;
                  restoreFocus.current = document.activeElement === e.currentTarget;
                  setSwitchError(false);
                  startSwitch(async () => {
                    try {
                      const response = await fetch("/api/preference", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ language: next }),
                        signal: AbortSignal.timeout(10000),
                      });
                      if (!response.ok) throw new Error("Preference not saved");
                    } catch {
                      setSwitchError(true);
                      return;
                    }
                    startSwitch(() => {
                      const query = new URLSearchParams({ lang: next });
                      if (path.startsWith("/compare/")) {
                        const other = new URLSearchParams(location.search).get("with");
                        if (other) query.set("with", other === next ? lang : other);
                      }
                      router.push(path + "?" + query + location.hash, { scroll: false });
                      router.refresh();
                    });
                  });
                }}
              >
                {languages.map((l) => (
                  <option key={l} value={l}>
                    {names[l]}
                  </option>
                ))}
              </select>
              {switchError && <span role="alert">Couldn’t switch languages. Please try again.</span>}
            </div>
            <Account />
          </div>
        </nav>
      </header>
      <main>{children}</main>
      <footer style={{ display: "flex", justifyContent: "center", width: "100%" }}>
        <Visitors />
      </footer>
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
  revision,
  fallback,
  load,
  children,
}: {
  revision?: number;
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
  }, [load, attempt, revision]);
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
