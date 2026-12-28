import styles from "./WhyLoft.module.css";

const features = [
  {
    title: "See what your code does.",
    description: "Watch variables change, functions execute and memory move. Follow every step at your own pace.",
    icon: "M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5",
    art: <div className={styles.stack} aria-hidden="true">
      {[1, 2, 3].map(n => <div key={n}><span>fact({n})</span><span>{n === 1 ? "returns 1" : "waiting"}</span></div>)}
    </div>,
  },
  {
    title: "One concept. Four languages.",
    description: "Compare Python, Go, Java and Rust side by side. Understand how different languages solve the same problem.",
    icon: "M4 3h16v18H4z M12 3v18 M4 9h16",
    art: <div className={styles.code} aria-hidden="true">
      {Object.entries({Python: "price = 40", Go: "price := 40", Java: "int price = 40;", Rust: "let price = 40;"}).map(([lang, code]) =>
        <div key={lang}><span>{lang}</span><code>{code}</code></div>)}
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
    art: <div className={styles.path} aria-hidden="true">
      <span>✓</span><span>✓</span><span>→</span><span />
    </div>,
  },
];

export default function WhyLoft() {
  return (
    <section className="band" aria-labelledby="why-loft">
      <small>Why Loft</small>
      <h2 id="why-loft">Why Loft is different.</h2>
      <p className={styles.intro}>Reading code is easy. Understanding what happens when it runs is where learning begins.</p>
      <div className={styles.grid}>
        {features.map(feature => (
          <article key={feature.title} className={styles.card}>
            <div>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={feature.icon} />
              </svg>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
            {feature.art}
          </article>
        ))}
      </div>
    </section>
  );
}
