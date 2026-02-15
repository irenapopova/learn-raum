import ImageSlider from "../../components/ImageSlider";
import styles from "../../styles/pages/team.module.css";

const TEAM = [
  {
    name: "Team Lead",
    role: "Projektleitung & Koordination",
    bio: "Verbindet Community-Aufbau, Bildungskonzepte und Partnerschaften in Berlin-Spandau.",
    image: "/images/bildung.png",
  },
  {
    name: "Program Coordinator",
    role: "Workshops & Lernwege",
    bio: "Gestaltet praxisnahe Lernformate und begleitet Teilnehmende bei ihren Zielen.",
    image: "/images/coaching.png",
  },
  {
    name: "Youth Mentor",
    role: "LernRaum Jugend",
    bio: "Sichere Lernräume, Mentoring und verlässliche Begleitung für junge Menschen.",
    image: "/images/jugend-mentoring.png",
  },
];

export default function TeamPage() {
  return (
    <main className={styles.page}>
      <ImageSlider />
      <header className={styles.header}>
        <h1 className={styles.title}>Unser Team</h1>
        <p className={styles.subtitle}>
          Ein engagiertes Team, das Bildung, Integration und Empowerment in
          Berlin-Spandau gestaltet.
        </p>
      </header>

      <section className={styles.grid}>
        {TEAM.map((member) => (
          <article key={member.name} className={styles.card}>
            <div className={styles.photoWrap}>
              <img
                src={member.image}
                alt={member.name}
                className={styles.photo}
              />
            </div>
            <h3 className={styles.name}>{member.name}</h3>
            <p className={styles.role}>{member.role}</p>
            <p className={styles.bio}>{member.bio}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
