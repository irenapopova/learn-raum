import styles from "../styles/components/ImageSlider.module.css";

const slides = [
  {
    src: "/images/berlin-bg.png",
    title: "BildungsWerkstatt HUB Berlin",
    subtitle: "Empowerment, learning, and community support in Berlin.",
  },
];

export default function ImageSlider() {
  return (
    <section className={styles.slider} aria-label="Highlights">
      {slides.map((slide, index) => (
        <div
          key={slide.src}
          className={styles.slide}
          style={{ backgroundImage: `url(${slide.src})` }}
          role="img"
          aria-label={slide.title}
        >
          <div className={styles.overlay} />
          <div className={styles.content}>
            <p className={styles.eyebrow}>Berlin</p>
            <h2 className={styles.title}>
              BildungsWerkstatt <span className={styles.hub}>HUB</span> Berlin
            </h2>
            <p className={styles.subtitle}>{slide.subtitle}</p>
            <div className={styles.dots} aria-hidden="true">
              {slides.map((_, dotIndex) => (
                <span
                  key={`dot-${dotIndex}`}
                  className={dotIndex === index ? styles.dotActive : styles.dot}
                />
              ))}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
