export const programs = [
  {
    slug: "integrations-akademie",
    accent: "#2563eb",
    accentSoft: "#e0ecff",
    content: {
      de: {
        title: "IntegrationsAkademie",
        summary: "Deutschlernen, Orientierung und Unterstuetzung fuer Neuankommende in Berlin.",
        highlights: [
          "Sprachpraxis und Orientierung",
          "Community-Mentoring",
          "Unterstuetzung bei Alltagsthemen",
        ],
        format: "Woechentliche Treffen mit Begleitung",
        duration: "Vierteljaehrliche Zyklen",
      },
      en: {
        title: "IntegrationsAkademie",
        summary: "German learning, orientation, and support for newcomers in Berlin.",
        highlights: [
          "Language practice and orientation",
          "Community mentorship",
          "Support with everyday life topics",
        ],
        format: "Weekly sessions with guidance",
        duration: "Quarterly cycles",
      },
    },
  },
  {
    slug: "bildungswerkstatt",
    accent: "#7c3aed",
    accentSoft: "#f0e7ff",
    content: {
      de: {
        title: "BildungsWerkstatt",
        summary: "Praxisnahe Workshops fuer digitale Kompetenzen und Berufsorientierung.",
        highlights: [
          "Workshops zu digitaler Kompetenz",
          "Berufsorientierung",
          "Community-Events",
        ],
        format: "Monatliche Workshop-Reihen",
        duration: "4 bis 6 Wochen",
      },
      en: {
        title: "BildungsWerkstatt",
        summary: "Hands-on workshops for digital skills and career orientation.",
        highlights: [
          "Digital literacy workshops",
          "Career exploration",
          "Community events",
        ],
        format: "Monthly workshop tracks",
        duration: "4 to 6 weeks",
      },
    },
  },
  {
    slug: "lernraum",
    accent: "#0f766e",
    accentSoft: "#daf7f2",
    content: {
      de: {
        title: "LernRaum",
        summary: "Sicherer Lernraum mit Mentoring und individueller Begleitung.",
        highlights: [
          "Hausaufgabenhilfe",
          "Jugend-Mentoring",
          "Familienunterstuetzung",
        ],
        format: "Woechentliche offene Zeiten",
        duration: "Ganzjaehrig",
      },
      en: {
        title: "LernRaum",
        summary: "Safe learning space with mentoring and individual support.",
        highlights: [
          "Homework help",
          "Youth mentoring",
          "Family support",
        ],
        format: "Ongoing weekly availability",
        duration: "Year-round",
      },
    },
  },
  {
    slug: "coaching-youth",
    accent: "#f97316",
    accentSoft: "#ffe7d5",
    content: {
      de: {
        title: "Coaching & Jugendhilfe",
        summary: "Unterstuetzung bei Bewerbungen, Motivationsschreiben und Jugendhilfe.",
        highlights: [
          "Lebenslauf- und Bewerbungscoaching",
          "Motivationsschreiben",
          "Wege zur Jugendhilfe",
        ],
        format: "1:1 oder Kleingruppen",
        duration: "Nach Termin",
      },
      en: {
        title: "Coaching & Youth Support",
        summary: "Support for applications, motivation letters, and youth services.",
        highlights: [
          "CV and application coaching",
          "Motivation letters",
          "Youth support pathways",
        ],
        format: "1:1 or small group sessions",
        duration: "By appointment",
      },
    },
  },
];

export function getProgram(slug) {
  return programs.find((program) => program.slug === slug);
}
