"use client";

import { useEffect, useMemo, useState } from "react";
import { Link } from "../../i18n/navigation";
import styles from "../styles/components/carousel-slider.module.css";

const SLIDES = [
  {
    image: "/images/berlin-bg.png",
    title: "BildungsWerkstatt Hub",
    body:
      "BildungsWerkstatt Bruecke Berlin e.V. — education, workshops, coaching and integration support for women, youth and families in Berlin.",
    primaryCta: { label: "Explore Programs", href: "/programs" },
    secondaryCta: { label: "Contact", href: "/contact" },
  },
  {
    image: "/images/layout-werkstatt.png",
    title: "Learning paths that build confidence",
    body:
      "Workshops and coaching designed to strengthen language, digital skills, and community connections.",
    primaryCta: { label: "View Workshops", href: "/workshops" },
    secondaryCta: { label: "See Programs", href: "/programs" },
  },
  {
    image: "/images/python-fundamentals.png",
    title: "Support for youth and families",
    body:
      "Safe learning spaces, mentoring, and practical guidance for young people and parents.",
    primaryCta: { label: "Youth Support", href: "/youth" },
    secondaryCta: { label: "Contact", href: "/contact" },
  },
];

export default function CarouselSlider({ autoPlayMs = 6000 }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = useMemo(() => SLIDES, []);
  const total = slides.length;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, autoPlayMs);

    return () => clearInterval(timer);
  }, [autoPlayMs, total]);

  return (
    <section className={styles.carousel} aria-label="Featured highlights">
      <div className={styles.slides}>
        {slides.map((slide, index) => (
          <article
            key={slide.title}
            className={`${styles.slide} ${
              index === activeIndex ? styles.active : ""
            }`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className={styles.overlay} />
            <div className={styles.content}>
              <h2 className={styles.title}>{slide.title}</h2>
              <p className={styles.body}>{slide.body}</p>
              <div className={styles.actions}>
                <Link href={slide.primaryCta.href} className={styles.primary}>
                  {slide.primaryCta.label}
                </Link>
                <Link href={slide.secondaryCta.href} className={styles.secondary}>
                  {slide.secondaryCta.label}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.controls}>
        {slides.map((slide, index) => (
          <button
            key={`dot-${slide.title}`}
            type="button"
            className={index === activeIndex ? styles.dotActive : styles.dot}
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </section>
  );
}
