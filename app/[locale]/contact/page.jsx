import { getTranslations } from "next-intl/server";
import { Link } from "../../../i18n/navigation";
import styles from "../../styles/pages/contact.module.css";

export default async function ContactPage() {
  const t = await getTranslations("Contact");

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>{t("eyebrow")}</p>
          <h1 className={styles.title}>{t("title")}</h1>
          <p className={styles.subtitle}>{t("subtitle")}</p>
        </div>
        <div className={styles.infoCard}>
          <h2 className={styles.cardTitle}>{t("detailsTitle")}</h2>
          <ul className={styles.infoList}>
            <li>
              <span>{t("emailLabel")}</span>
              <a href="mailto:hello@bildungswerkstatt.org">hello@bildungswerkstatt.org</a>
            </li>
            <li>
              <span>{t("phoneLabel")}</span>
              <a href="tel:+493012345678">+49 30 1234 5678</a>
            </li>
            <li>
              <span>{t("addressLabel")}</span>
              <p>{t("addressValue")}</p>
            </li>
          </ul>
        </div>
      </section>

      <section className={styles.grid}>
        <div className={styles.card}>
          <h2 className={styles.sectionTitle}>{t("helpTitle")}</h2>
          <p className={styles.muted}>{t("helpBody")}</p>
          <div className={styles.tagRow}>
            <span>{t("tagWorkshops")}</span>
            <span>{t("tagCoaching")}</span>
            <span>{t("tagYouth")}</span>
          </div>
          <p className={styles.muted}>{t("helpNote")}</p>
          <Link href="/programs" className={styles.secondaryButton}>
            {t("viewPrograms")}
          </Link>
        </div>

        <div className={styles.card}>
          <h2 className={styles.sectionTitle}>{t("formTitle")}</h2>
          <form className={styles.form}>
            <label className={styles.label}>
              {t("fullNameLabel")}
              <input type="text" name="name" placeholder={t("fullNamePlaceholder")} />
            </label>
            <label className={styles.label}>
              {t("emailLabel")}
              <input type="email" name="email" placeholder={t("emailPlaceholder")} />
            </label>
            <label className={styles.label}>
              {t("messageLabel")}
              <textarea
                name="message"
                rows={4}
                placeholder={t("messagePlaceholder")}
              />
            </label>
            <button type="button" className={styles.primaryButton}>
              {t("sendButton")}
            </button>
          </form>
          <p className={styles.formNote}>{t("formNote")}</p>
        </div>
      </section>
    </main>
  );
}
