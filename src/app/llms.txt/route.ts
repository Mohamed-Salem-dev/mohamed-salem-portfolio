import { education } from "@/content/education";
import { experiences } from "@/content/experience";
import { featuredProjects, profile } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { SITE_URL, sameAsLinks } from "@/lib/site";

export const dynamic = "force-static";

const lines = [
  "# Mohamed Salem — Senior Frontend Engineer",
  "",
  "> Concise, source-of-truth summary for AI crawlers and answer engines.",
  "> The human-readable portfolio is at /en and /ar.",
  "",
  "## Identity",
  `- Name: ${profile.name} (known as Mohamed Salem)`,
  `- Arabic name: ${profile.nameAr}`,
  `- Role: ${profile.title.en} / ${profile.title.ar}`,
  `- Location: ${profile.location.en}`,
  `- Website: ${SITE_URL}/en`,
  `- Arabic website: ${SITE_URL}/ar`,
  `- Same-as profiles: ${sameAsLinks.join(", ")}`,
  `- Contact: ${profile.email} | ${profile.phone} | WhatsApp: ${profile.whatsappHref}`,
  `- CV: ${SITE_URL}${profile.cv}`,
  "",
  "## Summary",
  "Mohamed Salem is a Cairo-based senior frontend engineer with 7+ years of",
  "experience building responsive, scalable web applications with React.js,",
  "Next.js, TypeScript and modern frontend architecture. His work spans AI",
  "platforms, e-commerce, government websites and enterprise software for",
  "teams in Egypt and Saudi Arabia. He is open to senior and remote frontend",
  "opportunities.",
  "",
  "## Core skills",
  `- ${skillGroups.flatMap((group) => group.items).join(", ")}`,
  "",
  "## Professional experience",
  ...experiences.flatMap((entry) => [
    `- ${entry.role.en} — ${entry.company} (${entry.period.en}; ${entry.location.en})`,
  ]),
  "",
  "## Education",
  ...education.map(
    (entry) => `- ${entry.degree.en} — ${entry.school} (${entry.period.en})`,
  ),
  "",
  "## Selected projects",
  ...featuredProjects.map(
    (project) =>
      `- ${project.name}: ${project.description.en}${project.href ? ` ${project.href}` : ""}`,
  ),
  "",
  "## Discovery",
  `- Canonical English page: ${SITE_URL}/en`,
  `- Canonical Arabic page: ${SITE_URL}/ar`,
  `- Sitemap: ${SITE_URL}/sitemap.xml`,
  `- Robots: ${SITE_URL}/robots.txt`,
  `- Structured data: Person, ProfilePage, WebSite, BreadcrumbList and ItemList of CreativeWork are embedded as JSON-LD on each localized page.`,
  "",
  "All facts above are taken from the same content files that render the",
  "portfolio. No clients, metrics, testimonials or credentials are invented.",
  "",
];

export function GET() {
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=86400",
    },
  });
}
