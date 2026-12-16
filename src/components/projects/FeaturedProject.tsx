import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/types/content";
import { localize } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";

interface FeaturedProjectProps {
  project: Project;
  index: number;
}

export function FeaturedProject({ project, index }: FeaturedProjectProps) {
  const locale = useLocale();
  const t = useTranslations("projects");
  const reversed = index % 2 === 1;

  return (
    <Reveal
      as="article"
      className="grid items-center gap-8 border-t border-line py-12 sm:py-16 lg:grid-cols-2 lg:gap-16 lg:py-20"
    >
      <div className={cn(reversed && "lg:order-2")}>
        <div className="group relative overflow-hidden rounded-2xl border border-line bg-surface-2">
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 z-10"
              aria-label={`${t("visitProject")}: ${project.name}`}
            />
          ) : null}

          <div
            dir="ltr"
            className="relative z-20 flex items-center gap-1.5 border-b border-line bg-surface-2/10 px-3 py-3"
          >
            <i className="h-2 w-2 rounded-full bg-fg/20" />
            <i className="h-2 w-2 rounded-full bg-fg/20" />
            <i className="h-2 w-2 rounded-full bg-accent" />

            <span className="ms-2 truncate rounded bg-line/50 px-2 py-0.5 font-mono text-[10px] text-muted">
              {project.href?.replace(/^https?:\/\//, "")}
            </span>
          </div>

          <div
            className={cn(
              " relative w-full aspect-[16/10]",
              // tall ? "aspect-[4/5]" : "aspect-[16/10]"
            )}
          >
            <Image
              src={project.image}
              alt={localize(project.imageAlt, locale)}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </div>
        </div>
      </div>

      <div className={cn(reversed && "lg:order-1")}>
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-faint tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="h-px w-10 bg-accent" aria-hidden="true" />
          <span className="editorial-label">
            {t(`categories.${project.category}`)}
          </span>
        </div>

        <h3 className="mt-6 text-[clamp(1.8rem,3.4vw,2.8rem)] font-medium tracking-[-0.04em] text-fg">
          {project.name}
        </h3>

        <p className="mt-5 max-w-lg text-[0.95rem] leading-[1.85] text-muted">
          {localize(project.description, locale)}
        </p>

        {project.technologies?.length ? (
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line px-3 py-1.5 text-[11px] text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        ) : null}

        {project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-fg link-underline hover:text-accent"
          >
            {t("viewLive")}
            <ArrowUpRight
              className="h-4 w-4 rtl:rotate-180"
              aria-hidden="true"
            />
          </a>
        ) : null}
      </div>
    </Reveal>
  );
}
