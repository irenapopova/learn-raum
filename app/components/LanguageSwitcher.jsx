"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { usePathname, useRouter } from "../../i18n/navigation";
import styles from "../styles/components/language-switcher.module.css";

const locales = [
  { code: "de", label: "🇩🇪 DE" },
  { code: "en", label: "🇬🇧 EN" },
];

export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const params = useParams();
  const currentLocale = params?.locale ?? "de";
  const router = useRouter();
  const pathname = usePathname();
  const containerRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleEscape(event) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className={styles.switcher} ref={containerRef}>
      <button
        type="button"
        className={styles.trigger}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
      >
        {locales.find((locale) => locale.code === currentLocale)?.label}
        <span className={styles.chevron} aria-hidden="true">▾</span>
      </button>

      {open ? (
        <div className={styles.menu} role="menu">
          {locales.map((locale) => (
            <button
              key={locale.code}
              type="button"
              role="menuitem"
              className={`${styles.option} ${
                locale.code === currentLocale ? styles.active : ""
              }`}
              onClick={() => {
                setOpen(false);
                router.replace(pathname, { locale: locale.code });
              }}
            >
              {locale.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
