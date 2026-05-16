"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { site, WHATSAPP_LINK } from "@/app/data/site";
import { useI18n } from "./I18nProvider";

type BottomNavItem = {
  href: string;
  label: string;
  icon: ReactNode;
  external?: boolean;
  primary?: boolean;
};

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 32 32" fill="currentColor" aria-hidden>
      <path d="M16.04 3C9.47 3 4.14 8.33 4.14 14.9c0 2.47.72 4.8 1.97 6.77L3 29l7.55-2.98a11.8 11.8 0 0 0 5.49 1.38h.01C22.62 27.4 28 22.07 28 15.5 27.99 8.93 22.61 3 16.04 3Zm0 21.4c-2.1 0-4.07-.58-5.75-1.6l-.41-.25-4.73 1.86 1.8-4.6-.27-.43a9.35 9.35 0 0 1-1.45-5.02c0-5.18 4.22-9.4 9.41-9.4 5.18 0 9.4 4.22 9.4 9.4 0 5.19-4.22 9.41-9.4 9.41Z" />
      <path d="M12.7 11.35c-.18-.4-.37-.41-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.25-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.73 4.2 3.78 2.08.82 2.5.66 2.95.62.45-.04 1.45-.59 1.66-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28-.25-.12-1.45-.72-1.67-.8-.22-.1-.38-.14-.54.14-.16.3-.62.8-.76.9-.14.12-.3.14-.56.04-.25-.1-1.06-.39-2.02-1.24-.75-.66-1.25-1.48-1.4-1.73-.14-.25-.01-.39.1-.52.11-.11.25-.3.37-.45.12-.15.17-.26.25-.43.08-.18.04-.34-.02-.48-.06-.14-.54-1.3-.74-1.78Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.11 5.18 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.72c.13.96.35 1.89.66 2.78a2 2 0 0 1-.45 2.11L9.03 10.9a16 16 0 0 0 4.07 4.07l1.29-1.28a2 2 0 0 1 2.11-.45c.89.31 1.82.53 2.78.66A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M8 2v4M16 2v4M3 10h18" />
      <rect x="3" y="4" width="18" height="18" rx="3" />
      <path d="M8 15h.01M12 15h.01M16 15h.01" />
    </svg>
  );
}

export function StickyBottomNav() {
  const { dict } = useI18n();
  const reduce = useReducedMotion();

  const items: BottomNavItem[] = [
    {
      href: WHATSAPP_LINK,
      label: dict.bottomNav.whatsapp,
      icon: <WhatsAppIcon />,
      external: true,
    },
    {
      href: site.phoneHref,
      label: dict.bottomNav.call,
      icon: <PhoneIcon />,
    },
    {
      href: "#contact-form",
      label: dict.bottomNav.book,
      icon: <CalendarIcon />,
      primary: true,
    },
  ];

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-[70] px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 sm:px-5"
      aria-label={dict.nav.contact}
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-midnight via-midnight/80 to-transparent" />
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 28, scale: 0.98 }}
        animate={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
        className="glass-panel glow-ring relative mx-auto grid max-w-3xl grid-cols-3 gap-2 rounded-[1.35rem] p-2 shadow-[0_16px_70px_-28px_rgba(0,0,0,0.9)] sm:rounded-[1.75rem] sm:p-2.5"
      >
        {items.map((item) => (
          <motion.a
            key={item.href}
            href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            whileHover={reduce ? undefined : { y: -3, scale: 1.02 }}
            whileTap={reduce ? undefined : { scale: 0.97 }}
            className={`group relative flex min-h-14 items-center justify-center gap-2 overflow-hidden rounded-2xl px-2 py-3 text-center text-xs font-semibold transition sm:min-h-16 sm:px-4 sm:text-sm ${
              item.primary
                ? "bg-gradient-to-l from-purple-soft via-lavender to-cyan-glow text-midnight shadow-[0_0_30px_-8px_rgba(94,231,223,0.75)]"
                : "border border-white/10 bg-white/[0.06] text-mist hover:border-cyan-glow/35 hover:bg-white/[0.1]"
            }`}
          >
            <span
              className={`absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 ${
                item.primary
                  ? "bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.55),transparent_58%)]"
                  : "bg-[radial-gradient(circle_at_50%_0%,rgba(94,231,223,0.16),transparent_60%)]"
              }`}
              aria-hidden
            />
            <span className="relative inline-flex shrink-0 items-center justify-center">{item.icon}</span>
            <span className="relative leading-tight max-[380px]:sr-only">{item.label}</span>
          </motion.a>
        ))}
      </motion.div>
    </nav>
  );
}
