import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/animations/Reveal";

export function AboutSection() {
  const t = useTranslations();

  return (
    <section
      id="about"
      data-section="about"
      className="scroll-mt-24 bg-bg py-24 sm:py-32 relative"
    >
     
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <Reveal>
              <p className="editorial-label flex items-center gap-3">
                <span className="h-px w-8 bg-accent" aria-hidden="true" />
                {t("about.label")}
              </p>
              <h2 className="mt-7 text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.12] tracking-[-0.04em] text-fg">
                {t("about.heading")}
              </h2>
              <div className="mt-8 h-px w-24 bg-accent" aria-hidden="true" />
            </Reveal>
          </div>

          <div>
            <Reveal>
              <p className="text-[clamp(1.25rem,2.2vw,1.85rem)] font-medium leading-[1.5] tracking-[-0.02em] text-fg">
                {t("about.lead")}
              </p>
            </Reveal>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 sm:gap-x-10">
              {(t.raw("about.paragraphs") as string[]).map((paragraph, index) => (
                <Reveal key={index} delay={index * 0.07}>
                  <p className="text-[0.95rem] leading-[1.85] text-muted">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.16}>
              <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
                {(t.raw("about.facts") as { value: string; label: string }[]).map(
                  (fact, index) => (
                    <div key={index} className="bg-bg p-6">
                      <p className="text-2xl font-semibold tracking-[-0.03em] text-accent">
                        {fact.value}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-muted">
                        {fact.label}
                      </p>
                    </div>
                  ),
                )}
              </div>
            </Reveal>

            <Reveal delay={0.22}>
              <a
                href="#experience"
                className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-fg link-underline hover:text-accent"
              >
                {t("experience.heading")}
                <ArrowUpRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
