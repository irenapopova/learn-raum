import { Link } from "../../i18n/navigation";
import styles from "../styles/components/offers-card.module.css";

export default function OffersCard({ title, subtitle, items }) {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
      </div>
      <div className={styles.grid}>
        {items.map((item) => (
          <article key={item.title} className={styles.card}>
            <div
              className={styles.image}
              style={{ backgroundImage: `url(${item.image ?? ""})` }}
              aria-hidden="true"
            />
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={styles.cardBody}>{item.body}</p>
            <Link
              href={item.href ?? "/programs"}
              className={styles.cardLink}
            >
              Mehr erfahren
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
