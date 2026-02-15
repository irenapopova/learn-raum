import styles from "../styles/components/intro-cards.module.css";

const CARDS = [
  {
    title: "IntegrationsAkademie",
    body:
      "German learning, orientation, and support for newcomers in Berlin.",
    accent: "#1e3a8a",
    accentSoft: "#dbe6ff",
    iconSrc: "/images/integration.svg",
  },
  {
    title: "BildungsWerkstatt",
    body:
      "Hands-on workshops: digital skills, career orientation, community events and empowerment.",
    accent: "#f97316",
    accentSoft: "#ffe7d5",
    iconSrc: "/images/bildung-icon.png",
  },
  {
    title: "LernRaum",
    body:
      "Safe learning space with mentoring, homework help, and individual support for children and youth.",
    accent: "#16a34a",
    accentSoft: "#dcfce7",
    iconSrc: "/images/lern-raum.png",
  },
];

export default function IntroCards() {
  return (
    <section className={styles.wrapper} aria-label="Programs overview">
      <div className={styles.grid}>
        {CARDS.map((card) => (
          <article key={card.title} className={styles.card}>
            <div
              className={styles.icon}
              style={{
                background: card.accentSoft,
                color: card.accent,
              }}
            >
              <img
                src={card.iconSrc}
                alt=""
                className={styles.iconImage}
              />
            </div>
            <h3 className={styles.title}>{card.title}</h3>
            <p className={styles.body}>{card.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
