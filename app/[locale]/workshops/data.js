export const workshops = [
  {
    slug: "digital-basics",
    accent: "#2563eb",
    accentSoft: "#e0ecff",
    layout: "standard",
    content: {
      de: {
        title: "Digitale Grundlagen",
        level: "Einsteiger",
        summary: "Lerne digitale Grundlagen in einer ruhigen, unterstuetzenden Umgebung.",
        focus: [
          "E-Mail und Online-Kommunikation",
          "Dateispeicher und Smartphone-Grundlagen",
          "Online-Sicherheit und Selbstvertrauen",
        ],
        format: "Kleingruppen, 2x pro Woche",
        duration: "4 Wochen",
      },
      en: {
        title: "Digital Basics",
        level: "Beginner",
        summary: "Learn everyday digital skills in a calm, supportive setting.",
        focus: [
          "Email and online communication",
          "File storage and phone basics",
          "Online safety and confidence",
        ],
        format: "Small group sessions, 2x per week",
        duration: "4 weeks",
      },
    },
  },
  {
    slug: "career-lab",
    accent: "#1d4ed8",
    accentSoft: "#dbe6ff",
    layout: "standard",
    content: {
      de: {
        title: "Karriere-Lab",
        level: "Fortgeschritten",
        summary: "Baue Bewerbungsfaehigkeiten mit begleitetem Feedback aus.",
        focus: [
          "Lebenslauf und Motivationsschreiben",
          "Interview-Training",
          "Strategie fuer die Jobsuche",
        ],
        format: "Workshop + 1:1 Coaching-Impulse",
        duration: "6 Wochen",
      },
      en: {
        title: "Career Lab",
        level: "Intermediate",
        summary: "Build job application skills with coached feedback.",
        focus: [
          "CVs and motivation letters",
          "Interview practice",
          "Job search strategy",
        ],
        format: "Workshop + 1:1 coaching touchpoints",
        duration: "6 weeks",
      },
    },
  },
  {
    slug: "creative-media",
    accent: "#7c3aed",
    accentSoft: "#f0e7ff",
    layout: "spotlight",
    content: {
      de: {
        title: "Kreative Medien",
        level: "Alle Levels",
        summary: "Erstelle Geschichten und Medienprojekte und uebe dabei Sprache.",
        focus: [
          "Fotografie und Audio-Storytelling",
          "Teamarbeit und Zusammenarbeit",
          "Praesentationssicherheit",
        ],
        format: "Projektbasiert mit Mentorinnen und Mentoren",
        duration: "5 Wochen",
      },
      en: {
        title: "Creative Media",
        level: "All levels",
        summary: "Create stories and media projects while practicing language.",
        focus: [
          "Photography and audio storytelling",
          "Team collaboration",
          "Presentation confidence",
        ],
        format: "Project-based with mentor support",
        duration: "5 weeks",
      },
    },
  },
  {
    slug: "community-projects",
    accent: "#0f766e",
    accentSoft: "#daf7f2",
    layout: "standard",
    content: {
      de: {
        title: "Community-Projekte",
        level: "Gemeinsam",
        summary: "Nimm an von Freiwilligen geleiteten Projekten mit lokalen Partnern teil.",
        focus: [
          "Teamarbeit und Planung",
          "Lokales Networking",
          "Veranstaltungen mit Publikum",
        ],
        format: "Flexibler Zeitplan mit Community-Events",
        duration: "Laufend",
      },
      en: {
        title: "Community Projects",
        level: "Collaborative",
        summary: "Join volunteer-led projects with local partners.",
        focus: [
          "Teamwork and planning",
          "Local networking",
          "Public-facing events",
        ],
        format: "Flexible schedule with community events",
        duration: "Ongoing",
      },
    },
  },
];

export function getWorkshop(slug) {
  return workshops.find((workshop) => workshop.slug === slug);
}
