export interface Profile {
  name: string;
  title: string;
  location: string;
  summary: string;
  email?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  cvUrl: string;
  photoUrl?: string;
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
  /** Public link — only set when the URL is supplied by the owner and safe to share. */
  url?: string;
  /** When false, the project card is not rendered. */
  enabled: boolean;
}
