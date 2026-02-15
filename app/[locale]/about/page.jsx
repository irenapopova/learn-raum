import { getTranslations } from "next-intl/server";
import ImageSlider from "../../components/ImageSlider";
import Sidebar from "../../components/Sidebar";
import styles from "../../styles/pages/about.module.css";

export default async function AboutPage() {
  const t = await getTranslations("About");
  const missionList = t.raw("missionList");
  const supportList = t.raw("supportList");

  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <ImageSlider />
      </div>
      <div className={styles.layout}>
        <div className={styles.content}>
          <h1 className={styles.title}>{t("title")}</h1>
          <p className={styles.body}>{t("introOne")}</p>
          <p className={styles.body}>{t("introTwo")}</p>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t("missionTitle")}</h2>
            <p className={styles.body}>{t("missionBody")}</p>
            <ul className={styles.list}>
              {missionList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t("supportTitle")}</h2>
            <ul className={styles.list}>
              {supportList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t("approachTitle")}</h2>
            <p className={styles.body}>{t("approachBodyOne")}</p>
            <p className={styles.body}>{t("approachBodyTwo")}</p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t("visionTitle")}</h2>
            <p className={styles.body}>{t("visionBody")}</p>
          </section>
        </div>
        <Sidebar />
      </div>
    </main>
  );
}
