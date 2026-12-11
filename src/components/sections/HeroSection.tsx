import { useTranslations } from "next-intl";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import { profile } from "@/content/projects";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { Reveal } from "@/components/animations/Reveal";

export function HeroSection() {
  const t = useTranslations();

  return (
    <section
      id="home"
      data-section="home"
      className="relative isolate min-h-[100svh] overflow-hidden bg-[#080a09] text-white"
    >
      {/* <div className="hero-canvas absolute inset-0" aria-hidden="true" /> */}

      <Image
        src="/images/portrait/Ms-lig.jpg"
        alt=""
        fill
        priority
        sizes="10000vw"
        className="absolute inset-0 h-full rtl:rotate-y-180 w-[60%] object-cover lg:object-[0%_43%] object-[73%]"
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/20 rtl:bg-gradient-to-l"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/5"
        aria-hidden="true"
      />

      <Container className="relative z-10 flex min-h-[100svh] flex-col justify-center pb-12 pt-32 sm:pt-36">
        <div className="max-w-3xl">
          <Reveal>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-medium tracking-[0.08em] text-white/80 backdrop-blur-sm">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              {t("hero.availability")}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="editorial-label mt-9 text-white/50">
              {t("hero.eyebrow")} — {t("hero.location")}
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <h1 className="mt-5 text-[clamp(2.9rem,5.2vw,6.4rem)] font-medium leading-[0.98] tracking-[-0.055em] sm:leading-[1.02]">
              <span className="block">{t("hero.nameFirst")}</span>
              <span className="block text-white">
                {t("hero.nameLast")}
                <span className="text-accent">.</span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm sm:text-base">
              <span className="font-medium text-accent">{t("hero.role")}</span>
              <span className="hidden h-4 w-px bg-white/20 sm:block" aria-hidden="true" />
              <span className="font-mono text-[0.78rem] tracking-wide text-white/60 sm:text-sm">
                {t("hero.technologies")}
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.26}>
            <p className="mt-6 max-w-xl text-[1.02rem] leading-[1.75] text-white/75 sm:text-lg">
              {t("hero.intro")}
            </p>
          </Reveal>

          <Reveal delay={0.32}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <a href="#projects">
                  {t("hero.viewProjects")}
                  <ArrowUpRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/25 bg-black/10 text-white backdrop-blur-sm hover:border-accent hover:text-accent">
                <a href={profile.cv} download>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  {t("hero.downloadCv")}
                </a>
              </Button>
              <Button asChild size="lg" variant="ghost" className="text-white/75 hover:bg-white/10 hover:text-white">
                <a href="#contact">{t("hero.contactMe")}</a>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.38}>
            <SocialLinks className="mt-10 [&_a]:border-white/15 [&_a]:bg-black/10 [&_a]:text-white/65 [&_a:hover]:border-accent [&_a:hover]:text-accent" />
          </Reveal>
        </div>

        <div className="mt-14 flex items-center justify-between border-t border-white/12 pt-6 text-[11px] uppercase tracking-[0.18em] text-white/45">
          <a href="#about" className="inline-flex items-center gap-2 hover:text-accent">
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            {t("hero.scroll")}
          </a>
          <span className="hidden sm:inline">{profile.technologies}</span>
        </div>
      </Container>
      
    </section>
  );
}
