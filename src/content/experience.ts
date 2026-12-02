export type Experience = {
  role: string;
  company: string;
  companyUrl?: string;
  start: string;
  end: string | null; // null = "Now"
  product: string;
  highlights: { tag: string; text: string }[];
  also?: string;
};

export const experience: Experience[] = [
  {
    role: "Full-stack developer",
    company: "Top Tech Giants",
    companyUrl: "https://www.toptechgiants.com/",
    start: "2025",
    end: null,
    product: "Chat application — web, iOS and Android",
    highlights: [
      {
        tag: "Migration",
        text: "Migrated a plain HTML and Python web client to React (Vite) and React Native.",
      },
      {
        tag: "Encryption",
        text: "Researched and helped make the chat fully end-to-end encrypted using MLS.",
      },
      {
        tag: "Security",
        text: "Strengthened authentication with production-grade validation; improved features through QA and code audits.",
      },
      {
        tag: "Quality",
        text: "Added unit and integration tests for critical services and documented the project.",
      },
    ],
    also: "QA, code review and improvements across PHP, Drupal and WordPress projects.",
  },
];
