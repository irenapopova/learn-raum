import { getTranslations } from "next-intl/server";
import ImageSlider from "../../components/ImageSlider";
import OffersCard from "../../components/OffersCard";
import styles from "../../styles/pages/foerderantrag.module.css";

export default async function FoerderantragPage() {
  const t = await getTranslations("Home");
  const offers = t.raw("offersItems");

  return (
    <main className={styles.page}>
      <ImageSlider />
      <h1 className={styles.title}>
        Förderantrag – BildungsWerkstatt Hub Berlin-Spandau
      </h1>
      <div className={styles.hero}>
        <div className={styles.heroImageWrap}>
          <img
            src="/images/bildung.png"
            alt="BildungsWerkstatt Hub"
            className={styles.heroImage}
          />
        </div>
        <div className={styles.heroText}>
          <p className={styles.body}>
            BildungsWerkstatt Hub ist eine inklusive Integrations- und
            Bildungsinitiative, die auf aktuelle soziale Herausforderungen im
            Berliner Bezirk Spandau reagiert. Das Projekt verbindet Sprachförderung,
            Empowerment, Jugendunterstützung und niedrigschwellige Bildungsangebote
            für Frauen, Jugendliche und internationale Familien.
          </p>
        </div>
      </div>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Ziel des Projekts</h2>
        <p className={styles.body}>
          Ziel ist der Aufbau eines sicheren Community-Lernortes, der Menschen
          mit Migrationsgeschichte sowie junge Frauen mit gesundheitlichen oder
          sozialen Herausforderungen stärkt und ihnen Zugang zu Bildung,
          Orientierung und gesellschaftlicher Teilhabe ermöglicht.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Kernangebote</h2>
        <ul className={styles.list}>
          <li>SprachWerkstatt – Deutschpraxis &amp; Sprachcafé</li>
          <li>IntegrationsAkademie – Bewerbung &amp; Orientierung</li>
          <li>BildungsWerkstatt – Workshops &amp; digitale Kompetenzen</li>
          <li>LernRaum Jugend – Mentoring &amp; sichere Lernräume</li>
          <li>FrauenWerkstatt – Empowerment &amp; inklusive Angebote</li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Gesellschaftlicher Mehrwert</h2>
        <p className={styles.body}>
          Das Projekt trägt zur Prävention sozialer Isolation bei, stärkt
          Selbstständigkeit und schafft Brücken zwischen Community,
          Bildungssystem und Jugendhilfe im Bezirk Spandau.
        </p>
      </section>

      <p className={styles.note}>
        Dieses Projektkonzept befindet sich im Aufbau und ist offen für
        Kooperationen mit Jugendamt, Bildungspartnern und sozialen Trägern.
      </p>

      <OffersCard
        title={t("offersTitle")}
        subtitle={t("offersSubtitle")}
        items={offers}
      />
    </main>
  );
}
