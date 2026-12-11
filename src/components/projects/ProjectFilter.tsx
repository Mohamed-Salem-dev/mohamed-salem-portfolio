"use client";

import { useTranslations } from "next-intl";
import type { ProjectCategory } from "@/types/content";
import { cn } from "@/lib/utils";

export type ProjectFilterValue = "all" | ProjectCategory;

const options: ProjectFilterValue[] = [
  "all",
  "ecommerce",
  "government",
  "corporate",
];

interface ProjectFilterProps {
  value: ProjectFilterValue;
  onChange: (value: ProjectFilterValue) => void;
}

export function ProjectFilter({ value, onChange }: ProjectFilterProps) {
  const t = useTranslations("projects");

  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t("filterLabel")}>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          aria-pressed={value === option}
          className={cn(
            "rounded-full border px-4 py-2 text-xs font-medium transition-colors",
            value === option
              ? "border-accent bg-accent text-accent-contrast"
              : "border-line text-muted hover:border-accent hover:text-accent",
          )}
        >
          {option === "all" ? t("filterAll") : t(`categories.${option}`)}
        </button>
      ))}
    </div>
  );
}
