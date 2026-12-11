"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LocaleSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("nav");

  function switchTo(nextLocale: string) {
    if (nextLocale === locale) return;
    const hash = typeof window === "undefined" ? "" : window.location.hash;
    router.replace(`${pathname}${hash}`, { locale: nextLocale as "en" | "ar" });
  }

  return (
    <div
      className={cn(
        "inline-flex h-11 items-center rounded-full border border-line p-1",
        className,
      )}
      role="group"
      aria-label={t("switchLanguage")}
    >
      {routing.locales.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => switchTo(option)}
          aria-pressed={locale === option}
          className={cn(
            "h-full rounded-full px-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors",
            locale === option
              ? "bg-accent text-accent-contrast"
              : "text-muted hover:text-fg",
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
