import type { Dictionary, Locale } from "./types";
import { ar } from "./ar";
import { en } from "./en";
import { he } from "./he";
import { ru } from "./ru";

export const STORAGE_KEY = "music-therapy-locale";

export const locales: Locale[] = ["he", "ar", "en", "ru"];

export const defaultLocale: Locale = "he";

export function isRtl(locale: Locale): boolean {
  return locale === "he" || locale === "ar";
}

export function getDictionary(locale: Locale): Dictionary {
  switch (locale) {
    case "ar":
      return ar;
    case "en":
      return en;
    case "ru":
      return ru;
    default:
      return he;
  }
}

export function parseLocale(value: string | null): Locale | null {
  if (value === "he" || value === "ar" || value === "en" || value === "ru") return value;
  return null;
}
