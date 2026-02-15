import { getTranslations } from "next-intl/server";
import { Link } from "../../../../i18n/navigation";
import { notFound } from "next/navigation";
import styles from "../../../styles/pages/detail.module.css";
import { getWorkshop, workshops } from "../data";

export function generateStaticParams() {
  return workshops.map((workshop) => ({ slug: workshop.slug }));
}

export default async function WorkshopDetailPage({ params }) {
  const t = await getTranslations("WorkshopDetail");
  const { slug, locale = "de" } = await params;
  const workshop = getWorkshop(slug);

  if (!workshop) {
    notFound();
  }

  const content = workshop.content?.[locale] ?? workshop.content?.de ?? workshop;

  const heroClassName =
    workshop.layout === "spotlight"
      ? `${styles.hero} ${styles.spotlight}`
      : styles.hero;

  return (
    <main
      className={styles.page}
      style={{
        "--accent": workshop.accent,
        "--accent-soft": workshop.accentSoft,
      }}
    >
      <section className={heroClassName}>
        <div className={styles.heroContent}>
          <p className={styles.breadcrumb}>{t("breadcrumb")}</p>
          <h1 className={styles.title}>{content.title}</h1>
          <p className={styles.subtitle}>{content.summary}</p>
          <div className={styles.badges}>
            <span className={styles.badge}>{content.level}</span>
            <span className={styles.badge}>{content.duration}</span>
          </div>
          <div className={styles.actions}>
            <Link href="/contact" className={styles.primaryButton}>
              {t("askButton")}
            </Link>
            <Link href="/workshops" className={styles.secondaryButton}>
              {t("backButton")}
            </Link>
          </div>
        </div>
        <div className={styles.meta}>
          <h2>{t("formatLabel")}</h2>
          <p>{content.format}</p>
        </div>
      </section>

      <section className={styles.grid}>
        <div className={styles.card}>
          <h2>{t("learnTitle")}</h2>
          <ul className={styles.list}>
            {content.focus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className={styles.card}>
          <h2>{t("audienceTitle")}</h2>
          <p>{t("audienceBody")}</p>
        </div>
      </section>
    </main>
  );
}
