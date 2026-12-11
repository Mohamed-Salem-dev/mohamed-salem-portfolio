import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import type { ExperienceEntry } from "@/types/content";
import { localize } from "@/lib/i18n";
import { Reveal } from "@/components/animations/Reveal";

interface ExperienceItemProps {
  entry: ExperienceEntry;
  locale: string;
}

export function ExperienceItem({ entry, locale }: ExperienceItemProps) {
  const t = useTranslations("experience");

  return (
    <Reveal as="article" className="grid gap-7 border-t border-line py-10 sm:py-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      <div>
        <div className="flex items-center gap-2.5">
          <span
            className={`h-1.5 w-1.5 rounded-full ${entry.current ? "bg-accent" : "bg-faint"}`}
            aria-hidden="true"
          />
          <p className="text-xs font-medium tracking-[0.04em] text-muted tabular-nums">
            {localize(entry.period, locale)}
          </p>
        </div>

        <h3 className="mt-5 text-[clamp(1.5rem,2.6vw,2.1rem)] font-medium tracking-[-0.035em] text-fg">
          {entry.companyHref ? (
            <a
              href={entry.companyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 hover:text-accent"
            >
              {entry.company}
              <ArrowUpRight
                className="h-4 w-4 text-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:rotate-180"
                aria-hidden="true"
              />
            </a>
          ) : (
            entry.company
          )}
        </h3>
        <p className="mt-2 text-sm text-muted">{localize(entry.location, locale)}</p>
      </div>

      <div>
        <p className="text-base font-medium text-accent sm:text-lg">
          {localize(entry.role, locale)}
        </p>
        <p className="editorial-label mt-8">{t("responsibilities")}</p>
        <ul className="mt-4 space-y-3.5">
          {entry.bullets.map((bullet, index) => (
            <li key={index} className="flex gap-3.5 text-[0.9rem] leading-[1.75] text-muted">
              <span
                className="mt-[0.65rem] h-1 w-1 shrink-0 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{localize(bullet, locale)}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
