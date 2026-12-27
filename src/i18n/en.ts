/**
 * English website copy — spec.md section 4.1 (approved initial draft).
 */
export const en = {
  nav: {
    about: "About",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
    downloadCv: "Download CV",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
  },
  hero: {
    eyebrow: "HELLO, I'M",
    title: "Versatile Full Stack Developer",
    description:
      "I build modern web applications across the frontend and backend, working with JavaScript, TypeScript, React, and Node.js.",
    location: "Based in Minsk, Belarus",
    techLine: "React · Next.js · Node.js · TypeScript",
    primary: "Download CV",
    secondary: "Get in touch",
  },
  about: {
    label: "ABOUT ME",
    heading: "Turning ideas into reliable web applications.",
    paragraphs: [
      "I'm a Full Stack Developer with almost 7 years of experience in IT. I work across the frontend and backend, building and maintaining web applications with modern JavaScript and TypeScript technologies.",
      "My experience includes developing user-facing interfaces, backend services, APIs, and integrations. I enjoy understanding how the different parts of an application work together and choosing practical solutions that keep software maintainable and reliable.",
      "I value clean code, thoughtful architecture, collaboration, and continuous learning.",
    ],
  },
  skills: {
    label: "TECHNICAL SKILLS",
    heading: "Technologies I work with.",
    intro: "A selection of technologies and tools from my professional development experience.",
  },
  experience: {
    label: "EXPERIENCE",
    heading: "Professional experience.",
    intro: "My professional experience is focused on designing, developing, and maintaining web applications.",
    present: "Present",
  },
  projects: {
    label: "SELECTED WORK",
    heading: "A closer look at my work.",
    intro:
      "Examples of application domains and engineering challenges I've worked with. Project descriptions and technologies will be published only where they can be shared publicly.",
    stackLabel: "Technologies",
  },
  contact: {
    label: "CONTACT",
    heading: "Let's get in touch.",
    body: "Have a project, an opportunity, or just want to connect? Feel free to reach out.",
    emailLabel: "Send me an email",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    noLinksNote: "Contact details will appear here once published.",
  },
  footer: {
    text: "Designed and built by Dmitriy Dymovskiy.",
    backToTop: "Back to top",
    role: "Versatile Full Stack Developer",
    linkedin: "Dmitriy Dymovskiy on LinkedIn",
    github: "Dmitriy Dymovskiy on GitHub",
  },
};

export type Translation = typeof en;
