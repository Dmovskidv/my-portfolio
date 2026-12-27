import type { ExperienceEntry } from "../types";

/**
 * IT experience only — spec.md section 3.5.
 * TODO(owner): replace the draft description with the verified role
 * description, responsibilities and achievements from the final CV.
 */
export const experience: ExperienceEntry[] = [
  {
    company: "Scand",
    position: { en: "Full Stack Developer", ru: "Full Stack Developer" },
    period: { en: "2018 — 2026", ru: "2018 — 2026" },
    description: {
      en: "Worked on web application development across frontend and backend, using JavaScript ecosystem technologies.",
      ru: "Разработка веб-приложений на frontend и backend с использованием технологий JavaScript-экосистемы.",
    },
  },
];
