import { useTranslations } from "next-intl";
import Image from "next/image";
import { clients } from "@/content/clients";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/utils";

export function ClientsSection() {
  const t = useTranslations("clients");

  return (
    <section
      id="clients"
      data-section="clients"
      className="scroll-mt-24 border-t border-line bg-bg py-24 sm:py-32"
    >
      <Container>
        <Reveal>
          <SectionHeading
            label={t("label")}
            heading={t("heading")}
            intro={t("intro")}
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {clients.map((client) => (
              <div
                key={client.id}
                className="group flex min-h-[112px] items-center justify-center rounded-2xl border border-line bg-surface/70 px-5 py-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-surface"
              >
                <div className={cn("relative h-12 w-full", client.wide ? "max-w-[150px]" : "max-w-[120px]")}>
                  <Image
                    src={client.logo}
                    alt={client.name}
                    fill
                    sizes="(max-width: 640px) 40vw, (max-width: 1024px) 25vw, 150px"
                    className="object-contain grayscale opacity-70 transition duration-300 group-hover:grayscale-0 group-hover:opacity-100 dark:brightness-110 dark:contrast-90 dark:group-hover:brightness-125"
                  />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
