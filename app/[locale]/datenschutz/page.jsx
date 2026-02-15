import styles from "../../styles/pages/legal.module.css";

export default function DatenschutzPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Rechtliches</p>
        <h1 className={styles.title}>Datenschutz</h1>
        <p className={styles.lead}>
          Bitte tragen Sie hier Ihre Datenschutzerklaerung ein. Sie koennen die
          Inhalte spaeter ergaenzen.
        </p>
      </header>

      <section className={styles.card}>
        <p>
          Informationen zu Datenerhebung, Speicherung, Verarbeitung sowie Ihren
          Rechten koennen hier strukturiert ergaenzt werden.
        </p>
      </section>
    </main>
  );
}
