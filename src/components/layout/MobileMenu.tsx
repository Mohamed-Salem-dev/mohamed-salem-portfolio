"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { useTranslations } from "next-intl";
import { Download, Menu, X } from "lucide-react";
import { profile } from "@/content/projects";
import { navItems, socialLinks } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { ThemeToggle } from "./ThemeToggle";

export function MobileMenu({ light = false }: { light?: boolean }) {
  const t = useTranslations();

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label={t("nav.openMenu")}
          className={cn(
            "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden",
            light
              ? "border-white/20 text-white hover:border-accent hover:text-accent"
              : "border-line text-fg hover:border-accent hover:text-accent",
          )}
        >
          <Menu className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden="true" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm" />
        <Dialog.Content
          className={cn(
            "fixed inset-x-3 top-3 z-[61] max-h-[calc(100vh-1.5rem)] overflow-y-auto rounded-[1.75rem] border border-line bg-surface p-6 text-fg shadow-2xl transition-all duration-300 sm:inset-x-auto sm:right-4 sm:w-[420px] sm:p-8",
            "data-[state=open]:translate-y-0 data-[state=open]:opacity-100",
            "data-[state=closed]:-translate-y-2 data-[state=closed]:opacity-0",
          )}
        >
          <div className="flex items-center justify-between gap-4">
            <Dialog.Title className="text-lg font-semibold tracking-tight">
              {t("nav.brandShort")}
              <span className="text-accent">.</span>
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label={t("nav.closeMenu")}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted hover:text-accent"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          <Dialog.Description className="sr-only">
            {t("nav.openMenu")}
          </Dialog.Description>

          <nav aria-label={t("nav.openMenu")} className="mt-8">
            <ul className="flex flex-col">
              {navItems.map((item, index) => (
                <li key={item.id} className="border-b border-line">
                  <Dialog.Close asChild>
                    <a
                      href={`#${item.id}`}
                      className="group flex items-center justify-between gap-4 py-3.5 text-[1.05rem] font-medium transition-colors hover:text-accent"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[10px] text-faint">
                          0{index + 1}
                        </span>
                        {t(item.labelKey)}
                      </span>
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-accent opacity-0 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </a>
                  </Dialog.Close>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <LocaleSwitcher />
            <ThemeToggle />
            <Button asChild size="sm" className="ms-auto">
              <a href={profile.cv} download>
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                {t("nav.downloadCv")}
              </a>
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2 border-t border-line pt-6">
            {socialLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-xs text-muted hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
