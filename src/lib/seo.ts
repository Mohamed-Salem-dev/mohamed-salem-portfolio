import { education } from "@/content/education";
import { experiences } from "@/content/experience";
import { featuredProjects, profile } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import type { Locale } from "@/types/content";
import {
  SITE_URL,
  sameAsLinks,
  personJobTitle,
  personLegalName,
  personName,
} from "./site";

type SeoPageInput = {
  locale: Locale;
  title: string;
  description: string;
};

const personId = `${SITE_URL}/#person`;
const websiteId = `${SITE_URL}/#website`;
const ogImageUrl = `${SITE_URL}/images/og/mohamed-salem-og.jpg`;

const isArabic = (locale: Locale) => locale === "ar";

/**
 * Builds one connected Schema.org @graph for the localized portfolio page.
 * All values come from the same content files used by the visible UI.
 */
export function createSeoGraph({
  locale,
  title,
  description,
}: SeoPageInput): Record<string, unknown> {
  const canonical = `${SITE_URL}/${locale}`;
  const pageId = `${canonical}#webpage`;
  const breadcrumbId = `${canonical}#breadcrumb`;

  const knowsAbout = [
    ...new Set([
      ...skillGroups.flatMap((group) => group.items),
      ...experiences.map((entry) => entry.role[locale]),
    ]),
  ];

  const homepageLabel = isArabic(locale) ? "الرئيسية" : "Home";
  const selectedWorkLabel = isArabic(locale) ? "أعمال مختارة" : "Selected work";

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: personName,
        alternateName: [personLegalName, "محمد سالم الصادق"],
        jobTitle: personJobTitle,
        description,
        url: canonical,
        image: `${SITE_URL}/images/portrait/mohamed-salem.webp`,
        email: `mailto:${profile.email}`,
        sameAs: [...sameAsLinks],
        knowsAbout,
        workLocation: {
          "@type": "Place",
          name: isArabic(locale) ? "القاهرة، مصر" : "Cairo, Egypt",
        },
        hasOccupation: {
          "@type": "Occupation",
          name: personJobTitle,
          skills: knowsAbout.join(", "),
          occupationLocation: {
            "@type": "AdministrativeArea",
            name: isArabic(locale) ? "القاهرة، مصر" : "Cairo, Egypt",
          },
        },
        alumniOf: education.map((entry) => ({
          "@type": "EducationalOrganization",
          name: entry.school,
        })),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: SITE_URL,
        name: personName,
        alternateName: personLegalName,
        inLanguage: ["en", "ar"],
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": pageId,
        url: canonical,
        name: title,
        description,
        inLanguage: locale,
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: { "@id": personId },
        breadcrumb: { "@id": breadcrumbId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: ogImageUrl,
          width: 1200,
          height: 630,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: homepageLabel,
            item: canonical,
          },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${canonical}#projects`,
        name: selectedWorkLabel,
        itemListElement: featuredProjects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "CreativeWork",
            "@id": `${SITE_URL}/#project-${project.id}`,
            name: project.name,
            description: project.description[locale],
            image: `${SITE_URL}${project.image}`,
            url: project.href ?? `${canonical}#projects`,
            creator: { "@id": personId },
            isPartOf: { "@id": pageId },
          },
        })),
      },
    ],
  };
}
