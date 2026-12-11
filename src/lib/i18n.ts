import type { Locale, LocalizedText } from "@/types/content";

export function localize(text: LocalizedText, locale: Locale | string): string {
  return locale === "ar" ? text.ar : text.en;
}
