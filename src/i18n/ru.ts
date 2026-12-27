import type { Translation } from "./en";

/**
 * Russian website copy — spec.md section 4.2 (approved initial draft).
 * Technology, company and product names are intentionally not translated.
 */
export const ru: Translation = {
  nav: {
    about: "Обо мне",
    skills: "Навыки",
    experience: "Опыт",
    projects: "Проекты",
    contact: "Контакты",
    downloadCv: "Скачать CV",
    openMenu: "Открыть меню навигации",
    closeMenu: "Закрыть меню навигации",
  },
  hero: {
    eyebrow: "ПРИВЕТ, Я",
    title: "Универсальный Full Stack Developer",
    description:
      "Разрабатываю современные веб-приложения на стороне frontend и backend, используя JavaScript, TypeScript, React и Node.js.",
    location: "Минск, Беларусь",
    techLine: "React · Next.js · Node.js · TypeScript",
    primary: "Скачать CV",
    secondary: "Связаться со мной",
  },
  about: {
    label: "ОБО МНЕ",
    heading: "Превращаю идеи в надёжные веб-приложения.",
    paragraphs: [
      "Я Full Stack Developer с опытом работы в IT почти 7 лет. Работаю как с frontend, так и с backend, разрабатываю и поддерживаю веб-приложения с использованием современных технологий JavaScript и TypeScript.",
      "Мой опыт включает разработку пользовательских интерфейсов, backend-сервисов, API и интеграций. Мне интересно понимать, как взаимодействуют разные части приложения, и находить практичные решения, которые делают программное обеспечение надёжным и удобным для дальнейшей поддержки.",
      "В своей работе я ценю чистый код, продуманную архитектуру, командное взаимодействие и постоянное развитие.",
    ],
  },
  skills: {
    label: "ТЕХНИЧЕСКИЕ НАВЫКИ",
    heading: "Технологии, с которыми я работаю.",
    intro: "Основные технологии и инструменты из моего профессионального опыта разработки.",
  },
  experience: {
    label: "ОПЫТ",
    heading: "Профессиональный опыт.",
    intro: "Мой профессиональный опыт связан с разработкой, развитием и поддержкой веб-приложений.",
    present: "Настоящее время",
  },
  projects: {
    label: "ИЗБРАННЫЕ РАБОТЫ",
    heading: "Примеры моей работы.",
    intro:
      "Примеры направлений разработки и технических задач, с которыми я работал. Подробности проектов публикуются только в том объёме, который можно раскрывать публично.",
    stackLabel: "Технологии",
  },
  contact: {
    label: "КОНТАКТЫ",
    heading: "Давайте познакомимся.",
    body: "Если у вас есть интересный проект, предложение о сотрудничестве или вы просто хотите связаться со мной — буду рад общению.",
    emailLabel: "Написать мне",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    noLinksNote: "Контактные данные появятся здесь после публикации.",
  },
  footer: {
    text: "Разработано Дмитрием Дымовским.",
    backToTop: "Наверх",
    role: "Универсальный Full Stack Developer",
    linkedin: "Дмитрий Дымовский в LinkedIn",
    github: "Дмитрий Дымовский на GitHub",
  },
};
