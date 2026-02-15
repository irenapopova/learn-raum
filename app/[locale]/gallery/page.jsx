"use client";

import { useEffect, useMemo, useState } from "react";
import ImageSlider from "../../components/ImageSlider";
import styles from "../../styles/pages/gallery.module.css";

const GALLERY_ITEMS = [
  { src: "/images/skill-workshops.png", alt: "Skill Workshops", category: "Workshops" },
  { src: "/images/layout-werkstatt.png", alt: "Workshop Session", category: "Workshops" },
  { src: "/images/coaching.png", alt: "Coaching", category: "Coaching" },
  { src: "/images/jugend-mentoring.png", alt: "Jugend Mentoring", category: "Jugend" },
  { src: "/images/bildung-hub.png", alt: "BildungsWerkstatt Hub", category: "Events" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("Alle");
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(GALLERY_ITEMS.map((item) => item.category)));
    return ["Alle", ...unique];
  }, []);

  const filteredItems = useMemo(() => {
    if (activeCategory === "Alle") {
      return GALLERY_ITEMS;
    }
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    }

    if (selectedImage) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => document.removeEventListener("keydown", handleEscape);
  }, [selectedImage]);

  return (
    <main className={styles.page}>
      <ImageSlider />

      <header className={styles.header}>
        <h1 className={styles.title}>Gallery</h1>
        <p className={styles.subtitle}>
          Einblicke in unsere Programme, Workshops und Community-Aktivitaeten.
        </p>
      </header>

      <div className={styles.categoryRow}>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`${styles.categoryBtn} ${
              category === activeCategory ? styles.categoryActive : ""
            }`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <section className={styles.grid}>
        {filteredItems.map((image) => (
          <button
            key={image.src}
            type="button"
            className={styles.card}
            onClick={() => setSelectedImage(image)}
          >
            <img src={image.src} alt={image.alt} className={styles.image} />
          </button>
        ))}
      </section>

      {selectedImage ? (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className={styles.lightboxContent}
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className={styles.lightboxImage}
            />
            <button
              type="button"
              className={styles.lightboxClose}
              onClick={() => setSelectedImage(null)}
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
    </main>
  );
}
