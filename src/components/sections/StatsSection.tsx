import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/animations/Reveal";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";

export function StatsSection() {
  const t = useTranslations();

  return (
    <section
      aria-label={t("stats.heading")}
      className="border-y border-line bg-surface py-16 sm:py-20"
    >
      <Container>
        <Reveal>
          <p className="editorial-label">{t("stats.label")}</p>
          <h2 className="mt-4 max-w-xl text-xl font-medium tracking-[-0.02em] text-fg sm:text-2xl">
            {t("stats.heading")}
          </h2>
        </Reveal>

        <StaggerContainer className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4 lg:gap-x-10">
          {(t.raw("stats.items") as { value: string; label: string }[]).map(
            (item, index) => (
              <StaggerItem key={index}>
                <div className="relative border-s border-line ps-5 sm:ps-6">
                  <span
                    className="absolute -start-[3px] top-0 h-[5px] w-[5px] rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <p className="text-[clamp(2.4rem,5vw,4rem)] font-medium leading-none tracking-[-0.055em] text-fg tabular-nums">
                    {item.value}
                  </p>
                  <p className="mt-4 max-w-[16rem] text-[0.8rem] leading-relaxed text-muted">
                    {item.label}
                  </p>
                </div>
              </StaggerItem>
            ),
          )}
        </StaggerContainer>

        <p className="mt-12 text-[11px] text-faint">{t("stats.note")}</p>
      </Container>
    </section>
  );
}
