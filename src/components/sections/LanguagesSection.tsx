import { useLocale, useTranslations } from "next-intl";
import { languages } from "@/content/education";
import { localize } from "@/lib/i18n";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";

export function LanguagesSection() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <section
      id="languages"
      data-section="languages"
      className="scroll-mt-24 bg-bg py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          label={t("languages.label")}
          heading={t("languages.heading")}
          intro={t("languages.intro")}
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {languages.map((language, index) => (
            <Reveal key={language.id} delay={index * 0.08} className="bg-bg p-8 sm:p-10">
              <p className="editorial-label">{localize(language.name, locale)}</p>
              <p
                className="mt-5 text-[clamp(2.2rem,4.5vw,3.6rem)] font-medium leading-tight tracking-[-0.04em] text-fg"
                lang={language.id}
              >
                {language.nativeName}
              </p>
              <div className="mt-8 h-px w-16 bg-accent" aria-hidden="true" />
              <p className="mt-5 text-sm leading-relaxed text-muted">
                {localize(language.proficiency, locale)}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
