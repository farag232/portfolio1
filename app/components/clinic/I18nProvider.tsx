"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  defaultLocale,
  getDictionary,
  isRtl,
  parseLocale,
  STORAGE_KEY,
} from "@/app/i18n";
import type { Dictionary } from "@/app/i18n/types";
import type { Locale } from "@/app/i18n/types";

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  dict: Dictionary;
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);

  useEffect(() => {
    const stored = parseLocale(localStorage.getItem(STORAGE_KEY));
    if (!stored || stored === defaultLocale) return;
    const id = requestAnimationFrame(() => {
      setLocaleState(stored);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    localStorage.setItem(STORAGE_KEY, next);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale === "he" ? "he" : locale === "ar" ? "ar" : locale === "ru" ? "ru" : "en";
    root.dir = isRtl(locale) ? "rtl" : "ltr";
    root.setAttribute("data-locale", locale);
  }, [locale]);

  const dict = useMemo(() => getDictionary(locale), [locale]);
  const value = useMemo(() => ({ locale, setLocale, dict }), [locale, setLocale, dict]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return ctx;
}
