"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useI18n } from "./I18nProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function ClinicNavbar() {
  const { dict } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = useMemo(
    () => [
      { href: "#about", label: dict.nav.about },
      { href: "#benefits", label: dict.nav.benefits },
      { href: "#services", label: dict.nav.services },
      { href: "#testimonials", label: dict.nav.testimonials },
      { href: "#faq", label: dict.nav.faq },
      { href: "#contact", label: dict.nav.contact },
    ],
    [dict.nav],
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-deep/75 shadow-[0_8px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl"
          : "border-b border-transparent bg-deep/20 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#top" className="font-display min-w-0 text-base font-medium tracking-tight text-mist sm:text-lg">
          <span className="block truncate bg-gradient-to-l from-lavender to-cyan-glow bg-clip-text text-transparent">
            {dict.brandName}
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative rounded-full px-3 py-2 text-sm font-medium text-mist-muted transition hover:text-mist"
              >
                {l.label}
                <span className="absolute inset-x-3 -bottom-0.5 h-px scale-x-0 bg-gradient-to-r from-lavender to-cyan-glow transition group-hover:scale-x-100" />
              </a>
            </li>
          ))}
          <li className="ms-2 flex items-center gap-2">
            <LanguageSwitcher id="site-language-desktop" />
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="btn-primary-glow inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold text-white"
            >
              {dict.nav.book}
            </motion.a>
          </li>
        </ul>

        <div className="flex items-center lg:hidden">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-mist backdrop-blur-md"
            aria-expanded={open}
            aria-label={dict.a11y.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      <div
        className={`border-t border-white/10 bg-deep/95 backdrop-blur-xl lg:hidden ${
          open ? "max-h-[min(72vh,30rem)] opacity-100" : "max-h-0 overflow-hidden opacity-0"
        } transition-all duration-300`}
      >
        <div className="border-b border-white/10 px-4 py-3">
          <LanguageSwitcher className="w-full" selectClassName="w-full" id="site-language-mobile" />
        </div>
        <ul className="flex max-h-[min(64vh,26rem)] flex-col gap-0.5 overflow-y-auto px-4 py-3">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="block rounded-xl px-3 py-3 text-sm font-medium text-mist hover:bg-white/5"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-1">
            <a
              href="#contact"
              className="block rounded-xl bg-gradient-to-l from-purple-soft to-cyan-glow px-3 py-3 text-center text-sm font-semibold text-midnight"
              onClick={() => setOpen(false)}
            >
              {dict.nav.book}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
