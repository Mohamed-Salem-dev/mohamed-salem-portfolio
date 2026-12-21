import { useLocale, useTranslations } from "next-intl";
import { ArrowUp, MapPin } from "lucide-react";
import { profile } from "@/content/projects";
import { navItems, socialLinks } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import Image from "next/image";

export function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface">
      <Container className="py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_auto]">
          <div>
            <a
              href="#home"
              className="inline-flex flex-col items-start gap-2 text-2xl font-semibold tracking-[-0.04em] text-fg"
            >
              <span className="relative block h-40 w-56 shrink-0">
                <Image
                  src="/logo/MS.webp"
                  alt="Mohamed Salem"
                  fill
                  priority
                  // sizes="12px"
                  className="object-contain object-left"
                />
              </span>
              <span>{locale === "ar" ? profile.nameAr : profile.name}</span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              {t("footer.tagline")}
            </p>
            <p className="mt-5 inline-flex items-center gap-2 text-xs text-faint">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {t("footer.location")}
            </p>
          </div>

          <div>
            <p className="editorial-label">{t("footer.navigation")}</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="link-underline text-sm text-muted hover:text-accent"
                  >
                    {t(item.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="editorial-label">{t("footer.social")}</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-1">
              {socialLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-sm text-muted hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-end justify-start lg:justify-end">
            <a
              href="#home"
              aria-label={t("footer.backToTop")}
              className="group inline-flex h-14 w-14 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <ArrowUp
                className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1 rtl:rotate-180"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>{t("footer.copyright", { year })}</p>
          <a
            href={`mailto:${profile.email}`}
            className="link-underline hover:text-accent"
          >
            {profile.email}
          </a>
        </div>
      </Container>
    </footer>
  );
}
