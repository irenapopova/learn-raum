import { Link } from "../../i18n/navigation";
import styles from "../styles/components/sidebar.module.css";

export default function Sidebar() {
  return (
    <aside className={styles.sidebar} aria-label="Quick links">
      <div className={styles.logoWrap}>
        <img
          src="/images/bildung.png"
          alt="BildungsWerkstatt Hub"
          className={styles.logoImage}
        />
      </div>
      <div className={styles.section}>
        <p className={styles.sectionTitle}>Explore</p>
        <div className={styles.linkList}>
          <Link href="/programs">Programs</Link>
          <Link href="/workshops">Workshops</Link>
          <Link href="/contact">Contact</Link>
        </div>
      </div>

      <div className={styles.section}>
        <p className={styles.sectionTitle}>Get involved</p>
        <div className={styles.linkList}>
          <Link href="/volunteer">Volunteer</Link>
          <Link href="/donate">Donate</Link>
          <Link href="/partner">Partner with us</Link>
        </div>
      </div>

      <div className={styles.section}>
        <p className={styles.sectionTitle}>Resources</p>
        <div className={styles.linkList}>
          <Link href="/news">News</Link>
          <Link href="/events">Events</Link>
          <Link href="/faq">FAQ</Link>
        </div>
      </div>
    </aside>
  );
}
