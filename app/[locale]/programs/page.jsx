import { getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import styles from "../../styles/pages/programs.module.css";
import { programs } from "./data";
import ImageSlider from "../../components/ImageSlider";

export default async function ProgramsPage({ params }) {
  const t = await getTranslations("Programs");
  const { locale = "de" } = await params;

  return (
    <main className={styles.page}>
      <ImageSlider />

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>{t("eyebrow")}</p>
          <h1 className={styles.title}>{t("title")}</h1>
          <p className={styles.subtitle}>{t("subtitle")}</p>
        </div>
        <Link href="/contact" className={styles.primaryButton}>
          {t("contactCta")}
        </Link>
      </section>

      <section className={styles.grid}>
        {programs.map((program) => {
          const content = program.content?.[locale] ?? program.content?.de ?? program;
          return (
          <article
            key={program.slug}
            className={styles.card}
            style={{
              "--card-accent": program.accent,
              "--card-accent-soft": program.accentSoft,
            }}
          >
            <h2>{content.title}</h2>
            <p>{content.summary}</p>
            <Link href={`/programs/${program.slug}`} className={styles.cardLink}>
              {t("learnMore")}
            </Link>
          </article>
          );
        })}
      </section>
    </main>
  );
}
