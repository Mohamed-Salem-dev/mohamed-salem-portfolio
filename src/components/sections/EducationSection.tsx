import { useLocale, useTranslations } from "next-intl";
import { education } from "@/content/education";
import { localize } from "@/lib/i18n";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";

export function EducationSection() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <section
      id="education"
      data-section="education"
      className="scroll-mt-24 bg-surface py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          label={t("education.label")}
          heading={t("education.heading")}
          intro={t("education.intro")}
        />

        <div className="mt-16 border-t border-line">
          {education.map((entry, index) => (
            <Reveal
              key={entry.id}
              as="article"
              delay={index * 0.08}
              className="grid gap-6 border-b border-line py-10 sm:py-12 lg:grid-cols-[0.6fr_1.4fr] lg:gap-16"
            >
              <div>
                <p className="font-mono text-xs text-faint tabular-nums">
                  {localize(entry.period, locale)}
                </p>
                <p className="mt-4 text-lg font-medium tracking-[-0.02em] text-fg">
                  {entry.school}
                </p>
              </div>
              <div>
                <h3 className="text-xl font-medium leading-snug tracking-[-0.025em] text-fg sm:text-2xl">
                  {localize(entry.degree, locale)}
                </h3>
                <p className="mt-4 max-w-2xl text-[0.92rem] leading-[1.85] text-muted">
                  {localize(entry.description, locale)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
