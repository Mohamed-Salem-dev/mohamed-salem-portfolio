"use client";

import { useTranslations } from "next-intl";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/layout/ThemeProvider";

export function ThemeToggle({ className }: { className?: string }) {
  const t = useTranslations("nav");
  const { setTheme, resolvedTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label={t("toggleTheme")}
      title={t("toggleTheme")}
      className={
        className ??
        "inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-accent hover:text-accent"
      }
    >
      <Moon
        className="block h-[18px] w-[18px] dark:hidden"
        strokeWidth={1.7}
        aria-hidden="true"
      />
      <Sun
        className="hidden h-[18px] w-[18px] dark:block"
        strokeWidth={1.7}
        aria-hidden="true"
      />
    </button>
  );
}
