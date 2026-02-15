import { getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import styles from "../../styles/pages/workshops.module.css";
import { workshops } from "./data";
import Sidebar from "../../components/Sidebar";
import ImageSlider from "../../components/ImageSlider";

export default async function WorkshopsPage({ params }) {
  const t = await getTranslations("Workshops");
  const { locale = "de" } = await params;

  return (
    <main className={styles.page}>
      <ImageSlider />

      <div className={styles.layout}>
        <div>
          <section className={styles.hero}>
            <div className={styles.heroText}>
              <p className={styles.eyebrow}>{t("eyebrow")}</p>
              <h1 className={styles.title}>{t("title")}</h1>
              <p className={styles.subtitle}>{t("subtitle")}</p>
              <div className={styles.heroActions}>
                <Link href="/contact" className={styles.primaryButton}>
                  {t("requestInfo")}
                </Link>
                <Link href="/programs" className={styles.secondaryButton}>
                  {t("viewPrograms")}
                </Link>
              </div>
            </div>
            <div className={styles.heroCard}>
              <h2 className={styles.cardTitle}>{t("focusTitle")}</h2>
              <ul className={styles.focusList}>
                {t.raw("focusItems").map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className={styles.grid}>
            {workshops.map((workshop) => {
              const content =
                workshop.content?.[locale] ?? workshop.content?.de ?? workshop;
              return (
                <article
                  key={workshop.slug}
                  className={styles.card}
                  style={{
                    "--card-accent": workshop.accent,
                    "--card-accent-soft": workshop.accentSoft,
                  }}
                >
                  <div className={styles.cardHeader}>
                    <h3>{content.title}</h3>
                    <span>{content.level}</span>
                  </div>
                  <p>{content.summary}</p>
                  <Link
                    href={`/workshops/${workshop.slug}`}
                    className={styles.cardLink}
                  >
                    {t("viewDetails")}
                  </Link>
                </article>
              );
            })}
          </section>

          <section className={styles.schedule}>
            <div>
              <h2 className={styles.sectionTitle}>{t("howToJoinTitle")}</h2>
              <p className={styles.muted}>{t("howToJoinBody")}</p>
            </div>
            <div className={styles.steps}>
              <div>
                <span>{t("stepOneLabel")}</span>
                <p>{t("stepOneBody")}</p>
              </div>
              <div>
                <span>{t("stepTwoLabel")}</span>
                <p>{t("stepTwoBody")}</p>
              </div>
              <div>
                <span>{t("stepThreeLabel")}</span>
                <p>{t("stepThreeBody")}</p>
              </div>
            </div>
          </section>
        </div>

        <Sidebar />
      </div>
    </main>
  );
}
