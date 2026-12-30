import HomeSection from "./HomeSection";

const features = [
  {
    title: "See what your code does.",
    description: "Watch variables change, functions execute and memory move. Follow every step at your own pace.",
    icon: "M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5",
    art: <div className="featureStack mt-auto grid min-h-[144px] gap-[6px] px-[10%] py-[8px] [background:radial-gradient(circle,var(--feature-dot)_1px,transparent_1px)_center/15px_15px] [font:13px/1.45_var(--mono),monospace] [@media(max-width:640px)]:px-[4%]" aria-hidden="true">
      {[1, 2, 3].map(n => <div key={n} className="flex items-center justify-between rounded-[6px] bg-(--feature-wait) px-[14px] py-[5px] text-(--feature-wait-text) first:bg-accent first:font-bold first:text-(--feature-active)"><span>fact({n})</span><span>{n === 1 ? "returns 1" : "waiting"}</span></div>)}
    </div>,
  },
  {
    title: "One concept. Four languages.",
    description: "Compare Python, Go, Java, C++ and Rust side by side. Understand how different languages solve the same problem.",
    icon: "M4 3h16v18H4z M12 3v18 M4 9h16",
    art: <div className="mt-auto grid min-h-[144px] rounded-[12px] bg-(--feature-code) px-[16px] py-[6px] [font:13px/1.45_var(--mono),monospace] [@media(max-width:640px)]:px-[10px] [@media(max-width:640px)]:text-[12px]" aria-hidden="true">
      {Object.entries({Python: "price = 40", Go: "price := 40", Java: "int price = 40;", Rust: "let price = 40;"}).map(([lang, code]) =>
        <div key={lang} className="flex items-center not-first:[border-top:1px_solid_var(--edge)]"><span className="min-w-[8ch] text-(--feature-accent)">{lang}</span><code className="[font:inherit]!">{code}</code></div>)}
    </div>,
  },
  {
    title: "Think before you run.",
    description: "Predict the output before executing the code. Discover where your understanding needs work.",
    icon: "M21 11a9 9 0 1 0-16 6l-1 5 6-2a9 9 0 0 0 11-9z M9 8a3 3 0 1 1 4 3q-1 .5-1 2 M12 16v.1",
  },
  {
    title: "Learn by experimenting.",
    description: "Change the code, run it and see what happens. No local setup required.",
    icon: "M7 7l-5 5 5 5 M17 7l5 5-5 5 M14 3l-4 18",
  },
  {
    title: "Make mistakes. Fix them.",
    description: "Work through broken programs, understand errors and build confidence debugging your own code.",
    icon: "M14 3a6 6 0 0 0-5 8L3 17a3 3 0 1 0 4 4l6-6a6 6 0 0 0 8-7l-4 4-5-5 4-4z",
  },
  {
    title: "Know how far you’ve come.",
    description: "Track completed lessons, verified exercises, learning streaks and topics ready for review.",
    icon: "M3 20h18 M5 16v-4 M12 16V8 M19 16V4",
    art: <div className="relative flex w-[min(100%,320px)] justify-between [font:13px/1.45_var(--mono),monospace] before:absolute before:inset-[50%_0_auto] before:h-[2px] before:[background:linear-gradient(to_right,var(--green),var(--primary)_65%,var(--path-edge)_65%)] [&_span]:relative [&_span]:grid [&_span]:size-[38px] [&_span]:place-items-center [&_span]:rounded-[50%] [&_span]:bg-success [&_span]:text-[19px] [&_span]:text-(--path-text) [&_span:nth-child(3)]:bg-accent [&_span:nth-child(3)]:shadow-[0_0_20px_#00d5f538] [&_span:last-child]:bg-(--path-end) [&_span:last-child]:[border:2px_solid_var(--path-edge)]" aria-hidden="true">
      <span>✓</span><span>✓</span><span>→</span><span />
    </div>,
  },
];

export default function WhyLoft() {
  return (
    <HomeSection aria-labelledby="why-loft">
      <small>Why Loft</small>
      <h2 id="why-loft">Why Loft is different.</h2>
      <p className="m-[0_0_32px]! max-w-[60ch]! text-(--feature-intro)!">Reading code is easy. Understanding what happens when it runs is where learning begins.</p>
      <div className="grid grid-cols-6 gap-[16px] [background:radial-gradient(ellipse_at_50%_42%,rgb(139_124_255/.1),transparent_68%)] [@media(max-width:640px)]:grid-cols-[1fr] [@media(max-width:640px)]:gap-[12px]">
        {features.map(feature => (
          <article key={feature.title} className="feature flex flex-col gap-[24px] rounded-[22px] [border:1px_solid_var(--feature-edge)] [background:var(--feature-fill)] p-[clamp(20px,2.4vw,34px)] shadow-(--feature-shadow) backdrop-blur-[14px] motion-safe:[transition:transform_.25s_ease,border-color_.25s_ease] motion-safe:hover:[transform:translateY(-4px)] motion-safe:hover:border-(--feature-accent) [@media(width>900px)]:col-span-2 [@media(width>900px)]:nth-[-n+2]:col-span-3 [@media(width>900px)]:last:col-span-full [@media(width>900px)]:last:flex-row [@media(width>900px)]:last:items-center [@media(width>900px)]:last:justify-between [@media(640px<width<=900px)]:col-span-3">
            <div>
              <svg className="[display:block] text-(--feature-accent)" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={feature.icon} />
              </svg>
              <h3 className="m-[18px_0_10px]! text-balance [font:700_clamp(22px,2vw,29px)/1.14_var(--display),serif]!">{feature.title}</h3>
              <p className="m-0! max-w-[57ch]! text-[15px]! text-(--feature-copy)!">{feature.description}</p>
            </div>
            {feature.art}
          </article>
        ))}
      </div>
    </HomeSection>
  );
}
