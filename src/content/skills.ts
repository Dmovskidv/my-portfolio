import type { SkillCategory } from "../types";

/**
 * Draft skill categories — spec.md section 4.1.
 * TODO(owner): verify every item against the final CV before publishing.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    label: { en: "Frontend", ru: "Frontend" },
    items: ["React", "Next.js", "Angular", "Svelte"],
  },
  {
    id: "backend",
    label: { en: "Backend", ru: "Backend" },
    items: ["Node.js", "Express.js", "NestJS"],
  },
  {
    id: "languages",
    label: { en: "Programming Languages", ru: "Языки программирования" },
    items: ["JavaScript", "TypeScript"],
  },
  {
    id: "databases",
    label: { en: "Databases", ru: "Базы данных" },
    items: ["MongoDB", "PostgreSQL", "MySQL"],
  },
  {
    id: "caching-messaging",
    label: { en: "Caching & Messaging", ru: "Кэширование и обмен сообщениями" },
    items: ["Redis", "RabbitMQ"],
  },
  {
    id: "tools",
    label: { en: "Tools & Practices", ru: "Инструменты и практики" },
    items: ["Git", "Docker", "REST APIs", "WebSockets", "Socket.IO"],
  },
];
