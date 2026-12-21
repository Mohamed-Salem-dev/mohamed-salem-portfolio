"use client";

import { useTranslations } from "next-intl";
import { Download } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/content/projects";
import { navItems } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MobileMenu } from "./MobileMenu";
import { ThemeToggle } from "./ThemeToggle";
import Image from "next/image";
import { useLocale } from "next-intl";

export function Navbar() {
  const t = useTranslations();
  const locale = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0, 0.2, 0.6] },
    );

    document.querySelectorAll("[data-section]").forEach((section) => {
      observer.observe(section);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const overHero = !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[padding] duration-500",
        scrolled ? "pt-2" : "pt-4 sm:pt-6",
      )}
    >
      <Container>
        <nav
          aria-label={t("nav.primary")}
          className={cn(
            "flex h-16 items-center justify-between gap-3 rounded-full border px-3 backdrop-blur-xl transition-all duration-500 sm:px-4",
            scrolled
              ? "border-line bg-surface/90 shadow-[0_10px_40px_-24px_rgba(0,0,0,0.55)]"
              : "border-white/10 bg-black/10",
          )}
        >
          <a
            href="#home"
            className={cn(
              "flex shrink-0 items-center gap-2.5 rounded-full ps-2 font-semibold tracking-[-0.02em] transition-colors",
              // overHero ? "text-white" : "text-fg",
            )}
          >
            {/* <span className="text-base">
              {t("nav.brandShort")}
              <span className="text-accent">.</span>
            </span>
            <span className="hidden text-sm font-medium sm:inline">
              Mohamed Salem
            </span> */}



  <Image
    src="/logo/MS-navbar-icon.png"
    alt="Mohamed Salem"
    width={44}
    height={44}
    priority
    sizes="44px"
    className="h-14 w-14 shrink-0 object-contain"
  />








<span
  className={cn(
    "hidden sm:inline-block",
    locale === "ar"
      ? "font-[family-name:var(--font-readex)] text-sm sm:text-base md:text-lg font-semibold tracking-[0.01em]"
      : "font-[family-name:var(--font-cinzel)] text-sm sm:text-base md:text-lg font-semibold uppercase tracking-[0.06em]",
    "bg-clip-text",
  )}
  style={{
    backgroundImage: scrolled
    ? "linear-gradient(180deg, #171A17 0%, #326F93 25%, #326F93 50%, #638EAF 75%, #171A17 100%)"
      : "linear-gradient(180deg, #FFFFFF 0%, #DCEFFA 22%, #A8C9DF 48%, #638EAF 72%, #326F93 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  }}
>
  {locale === "ar" ? "محمد سالم" : "MOHAMED SALEM"}
</span>




     

          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative rounded-full px-3 py-2 text-[13px] font-medium transition-colors",
                      overHero
                        ? isActive
                          ? "text-accent"
                          : "text-white/70 hover:text-white"
                        : isActive
                          ? "text-accent"
                          : "text-muted hover:text-fg",
                    )}
                  >
                    {t(item.labelKey)}
                    {isActive ? (
                      <span
                        className="absolute inset-x-3 -bottom-0.5 h-px bg-accent"
                        aria-hidden="true"
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <LocaleSwitcher className="" />
            {/* <LocaleSwitcher className="hidden sm:inline-flex" /> */}
            <ThemeToggle />
            <Button
              asChild
              size="sm"
              className="hidden h-10 md:inline-flex"
            >
              <a href={profile.cv} download>
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                {t("nav.downloadCv")}
              </a>
            </Button>
            <MobileMenu light={overHero} />
          </div>
        </nav>
      </Container>
    </header>
  );
}
