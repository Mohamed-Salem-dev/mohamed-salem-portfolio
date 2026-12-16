import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/types/content";
import { localize } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  compact?: boolean;
}

export function ProjectCard({ project, compact = false }: ProjectCardProps) {
  const locale = useLocale();
  const t = useTranslations("projects");

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-xl border border-line bg-surface",
        compact && "rounded-lg",
      )}
    >
      <div className={cn("relative aspect-[16/11] overflow-hidden bg-surface-2")}>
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
          loading="lazy"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
          />
          </div>
      </div>
      <div className="flex items-start justify-between gap-3 p-4 sm:p-5">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-fg sm:text-[0.95rem]">
            {project.name}
          </h3>
          <p className="mt-1 text-[11px] text-faint">
            {t(`categories.${project.category}`)}
          </p>
        </div>
        {project.href ? (
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent rtl:rotate-180"
            aria-hidden="true"
          />
        ) : null}
      </div>
    </article>
  );
}
