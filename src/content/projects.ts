import type { Project } from "../types";

/**
 * Draft project cards — spec.md section 4.1 ("publish only after owner verification").
 *
 * TODO(owner): review each description and confirm the disclosed scope is safe
 * to publish. Set `enabled: false` (or remove the entry) for any card that
 * should not appear. Do not add confidential client or implementation details.
 */
export const projects: Project[] = [
  {
    id: "invoice-automation",
    enabled: true,
    title: { en: "Invoice Automation Platform", ru: "Платформа автоматизации счетов" },
    summary: {
      en: "Development of application functionality for invoice-related workflows, including backend services and asynchronous processing.",
      ru: "Разработка функциональности для автоматизации процессов обработки счетов, включая backend-сервисы и асинхронную обработку задач.",
    },
    technologies: ["Node.js", "Express", "JavaScript", "MySQL", "Sequelize", "RabbitMQ", "Docker"],
  },
  {
    id: "trading-interface",
    enabled: true,
    title: { en: "Trading Interface", ru: "Торговый интерфейс" },
    summary: {
      en: "Frontend development for a web-based trading application, focused on interactive user workflows and data-driven interfaces.",
      ru: "Разработка frontend-части веб-приложения для работы с торговыми сценариями и интерактивными данными.",
    },
    technologies: ["React", "Next.js"],
  },
  {
    id: "ai-crm",
    enabled: true,
    title: { en: "AI-powered CRM Features", ru: "AI-функциональность для CRM" },
    summary: {
      en: "Development of CRM functionality involving AI-related interactions and communication interfaces.",
      ru: "Разработка функциональности CRM, связанной с AI-взаимодействиями и интерфейсами коммуникации.",
    },
    technologies: ["Node.js", "React", "APIs"],
  },
  {
    id: "admin-gaming-platforms",
    enabled: true,
    title: { en: "Administration & Gaming Platforms", ru: "Административные и игровые платформы" },
    summary: {
      en: "Development and maintenance of backend services and administration/client interfaces for a gaming platform.",
      ru: "Разработка и поддержка backend-сервисов, административных интерфейсов и клиентских приложений.",
    },
    technologies: ["Node.js", "Express", "MongoDB", "Redis", "Angular", "Svelte"],
  },
];
