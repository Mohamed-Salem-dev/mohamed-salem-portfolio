import { useLocale, useTranslations } from "next-intl";
import { additionalExperiences, experiences } from "@/content/experience";
import { localize } from "@/lib/i18n";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { ExperienceItem } from "@/components/experience/ExperienceItem";

export function ExperienceSection() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <section
      id="experience"
      data-section="experience"
      className="scroll-mt-24 bg-bg py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          label={t("experience.label")}
          heading={t("experience.heading")}
          intro={t("experience.intro")}
        />

        <div className="mt-16">
          {experiences.map((entry) => (
            <ExperienceItem key={entry.id} entry={entry} locale={locale} />
          ))}
        </div>

        <Reveal>
          <div className="mt-16 border-t border-line pt-10">
            <p className="editorial-label">{t("experience.additionalHeading")}</p>
            <ul className="mt-6 grid gap-x-12 gap-y-5 sm:grid-cols-2">
              {additionalExperiences.map((entry) => (
                <li
                  key={entry.id}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line pb-4"
                >
                  <span className="text-sm font-medium text-fg">
                    {localize(entry.role, locale)}
                  </span>
                  <span className="text-sm text-muted">{entry.company}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
