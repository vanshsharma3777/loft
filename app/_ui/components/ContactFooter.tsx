import ContactLinks from "./ContactLinks";
import styles from "./ContactFooter.module.css";

export default function ContactFooter() {
  return (
    <footer id="contact" className={styles.footer}>
      <ContactLinks />
      <div className={styles.credit}>
        <span>© {new Date().getFullYear()} loft</span>
        <span>Built with ❤️ by <strong>Vansh</strong></span>
      </div>
    </footer>
  );
}
