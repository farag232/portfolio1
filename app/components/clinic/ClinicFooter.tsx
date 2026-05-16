"use client";

import { site } from "@/app/data/site";
import { useI18n } from "./I18nProvider";

export function ClinicFooter() {
  const { dict } = useI18n();
  const tagline = dict.footer.tagline.replace("{{name}}", site.therapistName).replace("{{city}}", site.city);

  return (
    <footer className="border-t border-white/10 bg-gradient-to-b from-deep/80 to-midnight px-4 py-16 text-start sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-xl font-medium tracking-tight text-mist">{dict.brandName}</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-mist-muted">{tagline}</p>
        </div>
        <div className="text-sm text-mist-muted">
          <p className="font-semibold text-lavender">{dict.footer.contactHeading}</p>
          <p className="mt-2">{site.phoneDisplay}</p>
          <p className="mt-1">{site.emailDisplay}</p>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-6xl border-t border-white/10 pt-8 text-xs leading-relaxed text-mist-muted/85">
        <p>{dict.footer.legal}</p>
        <p className="mt-4 text-mist-muted/70">
          © {new Date().getFullYear()} {dict.brandName}. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
