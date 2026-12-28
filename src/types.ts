export interface Profile {
  name: string;
  title: string;
  location: string;
  summary: string;
  monogram: string;
  cvUrl: string;
  cvFileName: string;
  email?: string | null;
  linkedinUrl?: string | null;
  githubUrl?: string | null;
  photoUrl?: string | null;
}

export type Language = "en" | "ru";

export type Bilingual = Record<Language, string>;

export interface SkillCategory {
  id: string;
  label: Bilingual;
  items: string[];
}

export interface ExperienceEntry {
  company: string;
  position: Bilingual;
  period: Bilingual;
  description: Bilingual;
}

export interface Project {
  id: string;
  title: Bilingual;
  summary: Bilingual;
  technologies: string[];
  url?: string | null;
  enabled: boolean;
}

export interface Translation {
  nav: {
    about: string;
    skills: string;
    experience: string;
    projects: string;
    contact: string;
    downloadCv: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    location: string;
    techLine: string;
    primary: string;
    secondary: string;
  };
  about: {
    label: string;
    heading: string;
    paragraphs: string[];
  };
  skills: {
    label: string;
    heading: string;
    intro: string;
  };
  experience: {
    label: string;
    heading: string;
    intro: string;
    present: string;
  };
  projects: {
    label: string;
    heading: string;
    intro: string;
    stackLabel: string;
  };
  contact: {
    label: string;
    heading: string;
    body: string;
    emailLabel: string;
    linkedinLabel: string;
    githubLabel: string;
    noLinksNote: string;
  };
  footer: {
    text: string;
    backToTop: string;
    role: string;
    linkedin: string;
    github: string;
  };
}

export interface SiteContent {
  profile: Profile;
  ui: Record<Language, Translation>;
  skills: SkillCategory[];
  experience: ExperienceEntry[];
  projects: Project[];
}
