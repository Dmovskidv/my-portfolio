import contentJson from "./content.json";
import type { SiteContent } from "../types";

export const siteContent: SiteContent = contentJson;

export const profile = siteContent.profile;
export const skillCategories = siteContent.skills;
export const experience = siteContent.experience;
export const projects = siteContent.projects;
