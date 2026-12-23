import { en } from "./dictionaries/en";
import { es } from "./dictionaries/es";

/**
 * Two languages: English at "/" and Spanish at "/es/".
 *
 * Fixed wording (headings, buttons, messages) lives in ./dictionaries.
 * Content the owner edits (services, gallery, reviews) lives in ./site.ts,
 * where each text can hold both languages side by side.
 */
export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = { en, es };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Where each language's home page lives. */
export const localeHome: Record<Locale, string> = { en: "/", es: "/es/" };

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "es" : "en";
}

/** A piece of content: one string for both languages, or one per language. */
export type Text = string | Record<Locale, string>;

export function tr(text: Text, locale: Locale): string {
  return typeof text === "string" ? text : text[locale];
}

/** Fill the {placeholders} in a dictionary string. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}
