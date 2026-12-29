"use client";

export default function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#f8f9ff" : "#09090b");
    try {
      localStorage.setItem("loft.theme", theme);
    } catch {
      // The current tab can still switch themes when storage is disabled.
    }
  }

  return (
    <button type="button" onClick={toggle}
      className="grid size-[40px] shrink-0 place-items-center rounded-[14px]! border-solid border-glass! bg-[image:var(--toggle-fill)]! bg-transparent! p-0! text-accent! shadow-[var(--toggle-shadow)] backdrop-blur-[18px] hover:border-accent! motion-safe:transition-colors compact:size-[36px] compact:rounded-[12px]!">
      <span className="sr-only light:hidden">Switch to light mode</span>
      <span className="sr-only hidden light:block">Switch to dark mode</span>
      <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <g className="light:hidden">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </g>
        <path className="hidden light:block" d="M21 13a9 9 0 0 1-10-10 9 9 0 1 0 10 10Z" />
      </svg>
    </button>
  );
}
