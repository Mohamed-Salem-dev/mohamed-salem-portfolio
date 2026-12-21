import { profile } from "@/content/projects";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "http://localhost:3000";

export const PREVIOUS_PORTFOLIO_URL =
  "https://mohamed-salem-dev.github.io/MohamedSalem/";

export const personName = "Mohamed Salem";
/** Legal/full name used as a structured-data alternate name and in the footer. */
export const personLegalName = profile.name;
export const personJobTitle = "Senior Frontend Engineer";

export const sameAsLinks = [
  profile.linkedin,
  profile.github,
  PREVIOUS_PORTFOLIO_URL,
] as const;

export const navItems = [
  { id: "home", labelKey: "nav.home" },
  { id: "about", labelKey: "nav.about" },
  { id: "experience", labelKey: "nav.experience" },
  { id: "skills", labelKey: "nav.skills" },
  { id: "projects", labelKey: "nav.projects" },
  { id: "clients", labelKey: "nav.clients" },
  { id: "education", labelKey: "nav.education" },
  { id: "contact", labelKey: "nav.contact" },
] as const;

export const socialLinks = [
  { id: "linkedin", label: "LinkedIn", href: profile.linkedin },
  { id: "github", label: "GitHub", href: profile.github },
  { id: "whatsapp", label: "WhatsApp", href: profile.whatsappHref },
  { id: "email", label: "Email", href: `mailto:${profile.email}` },
] as const;
