import styles from "./Loader.module.css";

// Stays invisible for 200 ms (in CSS), so quick waits never flicker.
export default function Loader({ label = "Loading…", size = "panel" }: { label?: string; size?: "page" | "panel" | "inline" }) {
  return <span className={`${styles.loader} ${styles[size]}`} role="status">
    <span className={styles.stack} aria-hidden="true"><i /><i /><i /></span>
    <span className={styles.label}>{label}</span>
  </span>;
}
