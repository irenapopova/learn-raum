import { getTranslations } from "next-intl/server";
import ImageSlider from "../../components/ImageSlider";
import OffersCard from "../../components/OffersCard";
import Sidebar from "../../components/Sidebar";
import styles from "../../styles/pages/jugend.module.css";

export default async function JugendPage() {
  const t = await getTranslations("Youth");
  const home = await getTranslations("Home");
  const offers = home.raw("offersItems");

  return (
    <main className={styles.page}>
      <ImageSlider />

      <div className={styles.layout}>
        <div className={styles.content}>
          <header className={styles.header}>
            <h1 className={styles.title}>{t("title")}</h1>
            <p className={styles.subtitle}>{t("subtitle")}</p>
          </header>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t("focusTitle")}</h2>
            <ul className={styles.list}>
              {t.raw("focusItems").map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{t("supportTitle")}</h2>
            <p className={styles.body}>{t("supportBody")}</p>
          </section>
        </div>
        <Sidebar />
      </div>

      <OffersCard
        title={home("offersTitle")}
        subtitle={home("offersSubtitle")}
        items={offers}
      />
    </main>
  );
}
