export type Locale = "en" | "ar";

export type LocalizedText = Record<Locale, string>;

export interface CompanyLink {
  label: string;
  href: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  companyHref?: string;
  role: LocalizedText;
  location: LocalizedText;
  period: LocalizedText;
  bullets: LocalizedText[];
  current?: boolean;
}

export interface AdditionalExperienceEntry {
  id: string;
  role: LocalizedText;
  company: string;
}

export type SkillGroupId =
  | "core"
  | "frameworks"
  | "architecture"
  | "api"
  | "tools"
  | "ai";

export interface SkillGroupData {
  id: SkillGroupId;
  items: string[];
}

export type ProjectCategory =
  | "ai"
  | "ecommerce"
  | "government"
  | "corporate"
  | "experiment";

export interface Project {
  id: string;
  name: string;
  image: string;
  imageAlt: LocalizedText;
  category: ProjectCategory;
  description: LocalizedText;
  technologies?: string[];
  href?: string;
  featured?: boolean;
}

export interface EducationEntry {
  id: string;
  school: string;
  degree: LocalizedText;
  period: LocalizedText;
  description: LocalizedText;
}

export interface LanguageEntry {
  id: string;
  name: LocalizedText;
  nativeName: string;
  proficiency: LocalizedText;
  level: number;
}
