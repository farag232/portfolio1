"use client";

import { locales } from "@/app/i18n";
import type { Locale } from "@/app/i18n/types";
import { useI18n } from "./I18nProvider";

type LanguageSwitcherProps = {
  className?: string;
  selectClassName?: string;
  id?: string;
};

export function LanguageSwitcher({ className = "", selectClassName = "", id = "site-language" }: LanguageSwitcherProps) {
  const { locale, setLocale, dict } = useI18n();

  return (
    <div className={className}>
      <label className="sr-only" htmlFor={id}>
        {dict.a11y.languageSelect}
      </label>
      <select
        id={id}
        value={locale}
        aria-label={dict.a11y.languageSelect}
        onChange={(e) => setLocale(e.target.value as Locale)}
        className={`cursor-pointer rounded-full border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-mist backdrop-blur-md outline-none transition hover:border-white/25 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-lavender/50 sm:text-sm ${selectClassName}`}
      >
        {locales.map((code) => (
          <option key={code} value={code} className="bg-deep text-mist">
            {dict.lang[code]}
          </option>
        ))}
      </select>
    </div>
  );
}
