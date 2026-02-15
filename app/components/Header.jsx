"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "../../i18n/navigation";
import Burger from "./Burger";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";
import styles from "../styles/components/header.module.css";

export default function Header() {
  const t = useTranslations("Nav");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b border-[color:var(--layout-shell-border)] bg-[color:var(--layout-shell-bg)] text-[color:var(--layout-shell-fg)]">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-0 py-4">
        <div className="-ml-2 origin-left scale-[1.15]">
          <Logo size={80} />
        </div>
        <div className="flex items-center gap-4 md:gap-6">
          <nav className="hidden items-center gap-6 text-sm text-[color:var(--layout-shell-fg-muted)] md:flex">
            <Link
              href="/"
              className="hover:text-[color:var(--layout-shell-fg)]"
            >
              {t("home")}
            </Link>
            <div className={styles.dropdown}>
              <button type="button" className={styles.dropdownTrigger}>
                {t("about")}
              </button>
              <div className={styles.dropdownMenu}>
                <Link href="/about">{t("about")}</Link>
                <Link href="/mission">{t("mission")}</Link>
                <Link href="/foerderantrag">Foerderantrag</Link>
                <Link href="/gallery">Gallery</Link>
                <Link href="/team">Team</Link>
              </div>
            </div>
            <Link
              href="/programs"
              className="hover:text-[color:var(--layout-shell-fg)]"
            >
              {t("programs")}
            </Link>
            <Link
              href="/workshops"
              className="hover:text-[color:var(--layout-shell-fg)]"
            >
              {t("workshops")}
            </Link>
            <Link
              href="/coaching"
              className="hover:text-[color:var(--layout-shell-fg)]"
            >
              {t("coaching")}
            </Link>
            <Link
              href="/jugend"
              className="hover:text-[color:var(--layout-shell-fg)]"
            >
              {t("youth")}
            </Link>
            <Link
              href="/contact"
              className="hover:text-[color:var(--layout-shell-fg)]"
            >
              {t("contact")}
            </Link>
          </nav>
          <LanguageSwitcher />
          <div className="md:hidden">
            <Burger
              isOpen={menuOpen}
              onToggle={() => setMenuOpen((prev) => !prev)}
              label="Navigation umschalten"
              controlsId="mobile-nav"
            />
          </div>
        </div>
      </div>
      <div
        id="mobile-nav"
        className={`border-t border-[color:var(--layout-shell-border)] md:hidden ${
          menuOpen ? "block" : "hidden"
        }`}
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-4 text-sm text-[color:var(--layout-shell-fg-muted)]">
          <Link
            href="/"
            className="hover:text-[color:var(--layout-shell-fg)]"
            onClick={() => setMenuOpen(false)}
          >
            {t("home")}
          </Link>
          <Link
            href="/about"
            className="hover:text-[color:var(--layout-shell-fg)]"
            onClick={() => setMenuOpen(false)}
          >
            {t("about")}
          </Link>
          <Link
            href="/mission"
            className="hover:text-[color:var(--layout-shell-fg)]"
            onClick={() => setMenuOpen(false)}
          >
            {t("mission")}
          </Link>
          <Link
            href="/foerderantrag"
            className="hover:text-[color:var(--layout-shell-fg)]"
            onClick={() => setMenuOpen(false)}
          >
            Foerderantrag
          </Link>
          <Link
            href="/team"
            className="hover:text-[color:var(--layout-shell-fg)]"
            onClick={() => setMenuOpen(false)}
          >
            Team
          </Link>
          <Link
            href="/programs"
            className="hover:text-[color:var(--layout-shell-fg)]"
            onClick={() => setMenuOpen(false)}
          >
            {t("programs")}
          </Link>
          <Link
            href="/workshops"
            className="hover:text-[color:var(--layout-shell-fg)]"
            onClick={() => setMenuOpen(false)}
          >
            {t("workshops")}
          </Link>
          <Link
            href="/coaching"
            className="hover:text-[color:var(--layout-shell-fg)]"
            onClick={() => setMenuOpen(false)}
          >
            {t("coaching")}
          </Link>
          <Link
            href="/jugend"
            className="hover:text-[color:var(--layout-shell-fg)]"
            onClick={() => setMenuOpen(false)}
          >
            {t("youth")}
          </Link>
          <Link
            href="/contact"
            className="hover:text-[color:var(--layout-shell-fg)]"
            onClick={() => setMenuOpen(false)}
          >
            {t("contact")}
          </Link>
        </div>
      </div>
    </header>
  );
}
