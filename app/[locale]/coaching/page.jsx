import { getTranslations } from "next-intl/server";
import ImageSlider from "../../components/ImageSlider";
import OffersCard from "../../components/OffersCard";
import styles from "../../styles/pages/coaching.module.css";

export default async function CoachingPage() {
  const t = await getTranslations("Coaching");
  const home = await getTranslations("Home");
  const offers = home.raw("offersItems");
  const extraSections = t.raw("extraSections");

  return (
    <main className={styles.page}>
      <ImageSlider />

      <header className={styles.header}>
        <h1 className={styles.title}>{t("title")}</h1>
        <p className={styles.subtitle}>{t("subtitle")}</p>
      </header>

      <section className={styles.introBox}>
        <div className={styles.introImageWrap}>
          <img
            src="/images/bildung.png"
            alt="BildungsWerkstatt Hub"
            className={styles.introImage}
          />
        </div>
        <div className={styles.introText}>
          <h2 className={styles.sectionTitle}>{t("supportTitle")}</h2>
          <p className={styles.body}>{t("supportBody")}</p>
        </div>
      </section>

      {extraSections.map((section, index) =>
        index % 2 === 0 ? (
          <section key={section.title} className={styles.introBoxReverse}>
            <div className={styles.introTextAccent}>
              <h2 className={styles.sectionTitle}>{section.title}</h2>
              <p className={styles.body}>{section.body}</p>
            </div>
            <div className={styles.introImageWrap}>
              <img
                src="/images/bildung.png"
                alt="BildungsWerkstatt Hub"
                className={styles.introImage}
              />
            </div>
          </section>
        ) : (
          <section key={section.title} className={styles.introBox}>
            <div className={styles.introImageWrap}>
              <img
                src="/images/bildung.png"
                alt="BildungsWerkstatt Hub"
                className={styles.introImage}
              />
            </div>
            <div className={styles.introTextAccent}>
              <h2 className={styles.sectionTitle}>{section.title}</h2>
              <p className={styles.body}>{section.body}</p>
            </div>
          </section>
        )
      )}

      <section className={styles.introBox}>
        <div className={styles.introImageWrap}>
          <img
            src="/images/bildung.png"
            alt="BildungsWerkstatt Hub"
            className={styles.introImage}
          />
        </div>
        <div className={styles.introTextAccent}>
          <h2 className={styles.sectionTitle}>{t("contactTitle")}</h2>
          <p className={styles.body}>{t("contactBody")}</p>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>{t("focusTitle")}</h2>
        <ul className={styles.list}>
          {t.raw("focusItems").map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <OffersCard
        title={home("offersTitle")}
        subtitle={home("offersSubtitle")}
        items={offers}
      />
    </main>
  );
}
