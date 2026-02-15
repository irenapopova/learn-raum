import { getTranslations } from "next-intl/server";
import ImageSlider from "../../components/ImageSlider";
import Sidebar from "../../components/Sidebar";
import styles from "../../styles/pages/mission.module.css";

export default async function MissionPage() {
  const t = await getTranslations("MissionPage");

  return (
    <section className={styles.page}>
      <div className={styles.hero}>
        <ImageSlider />
      </div>
      <div className={styles.layout}>
        <div className={styles.content}>
          <h2 className={styles.title}>{t("title")}</h2>
          <div className={styles.panel}>
            <p className={styles.body}>{t("bodyOne")}</p>
          </div>
          <div className={styles.panel}>
            <p className={styles.body}>{t("bodyTwo")}</p>
          </div>
          <div className={styles.panel}>
            <p className={styles.highlight}>{t("highlight")}</p>
          </div>
        </div>
        <Sidebar />
      </div>
    </section>
  );
}
