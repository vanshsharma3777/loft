import { names, type Lang } from "@/lib/content";
import { deep } from "@/lib/comparisons/deep";
import styles from "./DeepCompare.module.css";

// The chosen language comes first, so the others are read against it.
export default function DeepCompare({ topic, lang }: { topic: string; lang: Lang }) {
  const data = deep[topic];
  if (!data) return null;
  const list = (Object.keys(data.languages) as Lang[]).sort((a, b) => Number(b === lang) - Number(a === lang));
  return <section className={styles.root} aria-label="Comparison in depth">
    <h2>The same idea, explained</h2>
    <p>{data.idea}</p>
    <p className={styles.question}>Ask yourself: {data.question}</p>
    <div className={styles.grid}>
      {list.map(l => {
        const [how, watch, line] = data.languages[l]!;
        return <article key={l} className={styles.card} data-current={l === lang}>
          <h3>{names[l]}{l === lang && <small> your language</small>}</h3>
          <pre><code>{line}</code></pre>
          <h4>How it works</h4>
          <p>{how}</p>
          <h4>Watch out</h4>
          <p>{watch}</p>
        </article>;
      })}
    </div>
  </section>;
}
