import { Link } from "../../i18n/navigation";
import Logo from "./Logo";
import styles from "../styles/components/footer.module.css";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-[color:var(--layout-shell-border)] bg-[color:var(--layout-shell-bg)] text-[color:var(--layout-shell-fg)]">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-8 text-sm text-[color:var(--layout-shell-fg-muted)]">
        <div className={styles.footerTop}>
          <div>
            <p className={styles.footerTitle}>
              BildungsWerkstatt <span>Hub</span>
            </p>
            <div className={styles.footerLogoWrap}>
              <img
                src="/images/bildung.png"
                alt="BildungsWerkstatt Hub"
                className={styles.footerLogo}
              />
            </div>
          </div>
          <div className={styles.footerLinks}>
            <div>
              <p className={styles.footerHeading}>Kontakt</p>
              <div className={styles.contactList}>
                <p>Adresse: Berlin, Deutschland</p>
                <p>E-Mail: hello@bildungswerkstatt.org</p>
                <p>Tel: +49 30 1234 5678</p>
              </div>
              <div className={styles.socialRow}>
                <a href="https://www.instagram.com" aria-label="Instagram">
                  Instagram
                </a>
                <a href="https://www.facebook.com" aria-label="Facebook">
                  Facebook
                </a>
                <a href="https://www.linkedin.com" aria-label="LinkedIn">
                  LinkedIn
                </a>
              </div>
            </div>
            <div className={styles.linksColumn}>
              <p className={styles.footerHeading}>Links</p>
              <div className={styles.linkColumn}>
                <Link href="/about">Über uns</Link>
                <Link href="/contact">Kontakt</Link>
                <Link href="/faq">FAQ</Link>
                <Link href="/gallery">Gallery</Link>
                <Link href="/donate">Spenden</Link>
              </div>
            </div>
            <div>
              <p className={styles.footerHeading}>Angebote</p>
              <div className={styles.linkColumn}>
                <Link href="/programs">Programme</Link>
                <Link href="/coaching">Coaching</Link>
                <Link href="/youth">Jugend</Link>
                <Link href="/workshops">Workshops</Link>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p className={styles.footerCopy}>
            © {new Date().getFullYear()} BildungsWerkstatt Hub
          </p>
          <div className={styles.bottomLinks}>
            <Link href="/impressum">Impressum</Link>
            <Link href="/datenschutz">Datenschutz</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
