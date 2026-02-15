import { getTranslations } from "next-intl/server";
import { Link } from "../../i18n/navigation";
import OffersCard from "../components/OffersCard";
import Sidebar from "../components/Sidebar";
import CarouselSlider from "../components/CarouselSlider";
import IntroCards from "../components/IntroCards";
import Logo from "../components/Logo";
import styles from "../styles/pages/index.module.css";

export default async function HomePage() {
  const t = await getTranslations("Home");
  const offers = t.raw("offersItems");

  return (
    <main className={`${styles.page} mx-auto max-w-6xl px-6 pb-10 pt-0`}>
      <CarouselSlider />
      <IntroCards />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          {/* Hero */}
          <section
            className={`${styles.hero} rounded-2xl border border-[color:var(--layout-border)] bg-[color:var(--layout-surface)] p-8 shadow-[var(--layout-shadow)]`}
          >
            <div className="mb-6 inline-block origin-left scale-[1.6]">
              <Logo size={120} />
            </div>
            <h1 className="text-4xl font-bold tracking-tight">
              {t("heroTitle")}
            </h1>
            <p className="mt-4 text-lg text-[color:var(--layout-fg-muted)]">
              {t("heroSubtitle")}
            </p>

            <div className={`${styles.heroActions} mt-6`}>
              <Link
                href="/programs"
                className="rounded-xl bg-[color:var(--layout-accent)] px-4 py-2 text-[color:var(--layout-accent-contrast)]"
              >
                {t("heroPrimaryCta")}
              </Link>
              <Link
                href="/contact"
                className="rounded-xl border border-[color:var(--layout-border)] px-4 py-2 text-[color:var(--layout-fg)]"
              >
                {t("heroSecondaryCta")}
              </Link>
            </div>
          </section>

          {/* Coaching + youth */}
          <section className="mt-10 rounded-2xl border border-[color:var(--layout-border)] bg-[color:var(--layout-surface)] p-8">
            <h2 className="text-2xl font-bold">{t("coachingTitle")}</h2>
            <p className="mt-3 text-[color:var(--layout-fg-muted)]">
              {t("coachingBody")}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/coaching"
                className="rounded-xl border border-[color:var(--layout-border)] px-4 py-2 text-[color:var(--layout-fg)]"
              >
                {t("coachingCta")}
              </Link>
              <Link
                href="/youth"
                className="rounded-xl border border-[color:var(--layout-border)] px-4 py-2 text-[color:var(--layout-fg)]"
              >
                {t("youthCta")}
              </Link>
              <Link
                href="/workshops"
                className="rounded-xl border border-[color:var(--layout-border)] px-4 py-2 text-[color:var(--layout-fg)]"
              >
                {t("workshopsCta")}
              </Link>
            </div>
          </section>

          <section className={`${styles.imageGrid} mt-10 md:grid-cols-2`}>
            <div className="imageGridCard imageGridPulse overflow-hidden rounded-2xl border border-[color:var(--layout-border)] bg-[color:var(--layout-surface)]">
              <img
                src="/images/bildung-hub.png"
                alt="BildungsWerkstatt Hub"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="imageGridCard overflow-hidden rounded-2xl border border-[color:var(--layout-border)] bg-[color:var(--layout-surface)]">
              <img
                src="/images/coaching.png"
                alt="Coaching"
                className="h-full w-full object-cover"
              />
            </div>
          </section>

        </div>

        <Sidebar />
      </div>

      <OffersCard
        title={t("offersTitle")}
        subtitle={t("offersSubtitle")}
        items={offers}
      />
    </main>
  );
}
