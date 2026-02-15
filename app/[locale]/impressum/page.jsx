import styles from "../../styles/pages/legal.module.css";

export default function ImpressumPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Rechtliches</p>
        <h1 className={styles.title}>Impressum</h1>
        <p className={styles.lead}>
          Bitte tragen Sie hier Ihr Impressum ein. Sie koennen die Inhalte spaeter
          ergaenzen.
        </p>
      </header>

      <section className={styles.card}>
        <p>
          Angaben gemaess § 5 TMG, vertretungsberechtigte Personen, Kontakt, Register
          und weitere rechtlich erforderliche Informationen koennen hier
          ergaenzt werden.
        </p>
      </section>
    </main>
  );
}
