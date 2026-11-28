import { fr } from "./fr";
import { en } from "./en";

/**
 * i18n foundation.
 * - French is the default and only published locale.
 * - English dictionary is a DRAFT (validated: false) — not exposed in routes
 *   until JadLabs validates the translation. See README › Internationalisation.
 * - `dir` is resolved per locale so an RTL locale (e.g. "ar") can be added
 *   by registering a dictionary with dir: "rtl".
 */
export const locales = ["fr", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";
export const publishedLocales: Locale[] = ["fr"];

export type Dictionary = typeof fr;

const dictionaries: Record<Locale, { dir: "ltr" | "rtl"; validated: boolean; dict: Dictionary }> = {
  fr: { dir: "ltr", validated: true, dict: fr },
  en: { dir: "ltr", validated: false, dict: en },
};

export function getDictionary(locale: Locale = defaultLocale): Dictionary {
  return dictionaries[locale].dict;
}
export function getDir(locale: Locale = defaultLocale) {
  return dictionaries[locale].dir;
}

/** Shortcut for the default locale used across server components. */
export const t = getDictionary(defaultLocale);
