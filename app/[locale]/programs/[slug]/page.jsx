import { getTranslations } from "next-intl/server";
import { Link } from "../../../../i18n/navigation";
import { notFound } from "next/navigation";
import styles from "../../../styles/pages/detail.module.css";
import { getProgram, programs } from "../data";

export function generateStaticParams() {
  return programs.map((program) => ({ slug: program.slug }));
}

export default async function ProgramDetailPage({ params }) {
  const t = await getTranslations("ProgramDetail");
  const { slug, locale = "de" } = await params;
  const program = getProgram(slug);

  if (!program) {
    notFound();
  }

  const content = program.content?.[locale] ?? program.content?.de ?? program;

  return (
    <main
      className={styles.page}
      style={{
        "--accent": program.accent,
        "--accent-soft": program.accentSoft,
      }}
    >
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.breadcrumb}>{t("breadcrumb")}</p>
          <h1 className={styles.title}>{content.title}</h1>
          <p className={styles.subtitle}>{content.summary}</p>
          <div className={styles.actions}>
            <Link href="/contact" className={styles.primaryButton}>
              {t("askButton")}
            </Link>
            <Link href="/programs" className={styles.secondaryButton}>
              {t("backButton")}
            </Link>
          </div>
        </div>
        <div className={styles.meta}>
          <h2>{t("formatLabel")}</h2>
          <p>{content.format}</p>
          <p>{content.duration}</p>
        </div>
      </section>

      <section className={styles.grid}>
        <div className={styles.card}>
          <h2>{t("highlightsTitle")}</h2>
          <ul className={styles.list}>
            {content.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className={styles.card}>
          <h2>{t("howToJoinTitle")}</h2>
          <p>{t("howToJoinBody")}</p>
        </div>
      </section>
    </main>
  );
}
