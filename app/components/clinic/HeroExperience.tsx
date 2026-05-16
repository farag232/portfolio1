"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { site, WHATSAPP_LINK } from "@/app/data/site";
import { useI18n } from "./I18nProvider";

const easeLux = [0.22, 1, 0.36, 1] as const;

const floatingNotes = [
  { left: "4%", top: "22%", delay: 0, r: -12, s: 0.9 },
  { left: "88%", top: "18%", delay: 0.4, r: 10, s: 1.1 },
  { left: "12%", top: "68%", delay: 0.8, r: 8, s: 0.85 },
  { left: "78%", top: "62%", delay: 1.2, r: -6, s: 1 },
  { left: "48%", top: "8%", delay: 0.6, r: 14, s: 0.75 },
];

function NoteGlyph({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="36"
      height="44"
      viewBox="0 0 36 44"
      fill="none"
      aria-hidden
    >
      <ellipse cx="10" cy="38" rx="7" ry="5" fill="currentColor" opacity="0.85" />
      <rect x="14" y="6" width="3" height="32" rx="1" fill="currentColor" opacity="0.9" />
      <path
        d="M17 6c10-3 16 2 16 12s-6 14-14 14"
        stroke="currentColor"
        strokeWidth="2"
        opacity="0.85"
      />
    </svg>
  );
}

export function HeroExperience() {
  const reduce = useReducedMotion();
  const { dict } = useI18n();

  return (
    <>
      {!reduce &&
        floatingNotes.map((n, i) => (
          <motion.div
            key={i}
            className={`pointer-events-none absolute text-lavender/40 max-sm:opacity-70 ${i > 2 ? "hidden sm:block" : ""}`}
            style={{ left: n.left, top: n.top, scale: n.s, rotate: n.r }}
            initial={{ opacity: 0, y: 12 }}
            animate={{
              opacity: [0.25, 0.55, 0.3],
              y: [0, -18, 0],
              rotate: [n.r, n.r + 4, n.r],
            }}
            transition={{
              duration: 7 + i * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: n.delay,
            }}
          >
            <NoteGlyph />
          </motion.div>
        ))}

      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.14, delayChildren: reduce ? 0 : 0.15 } },
        }}
        className="relative grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(280px,420px)] lg:gap-16"
      >
        <div>
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.75, ease: easeLux } },
            }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium tracking-wide text-mist-muted backdrop-blur-md sm:text-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-glow shadow-[0_0_12px_2px_rgba(94,231,223,0.55)]" />
            {dict.hero.badgePrivate} {site.city}
          </motion.p>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 32 },
              visible: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.9, ease: easeLux } },
            }}
            className="font-display mt-8 max-w-4xl text-4xl font-medium leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.08]"
          >
            <span className="text-gradient-hero">{dict.hero.titleA}</span>
            <span className="mt-3 block text-mist/95">{dict.hero.titleB}</span>
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 28 },
              visible: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.85, ease: easeLux } },
            }}
            className="mt-8 max-w-2xl text-lg leading-relaxed text-mist-muted sm:text-xl sm:leading-relaxed"
          >
            {dict.hero.lead}
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.8, ease: easeLux } },
            }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <motion.a
              href="#contact"
              whileHover={reduce ? undefined : { scale: 1.03, y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              className="btn-primary-glow inline-flex items-center justify-center rounded-full px-9 py-4 text-sm font-semibold text-white"
            >
              {dict.hero.ctaBook}
            </motion.a>
            <motion.a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={reduce ? undefined : { scale: 1.02, y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              className="btn-glass inline-flex items-center justify-center rounded-full px-9 py-4 text-sm font-semibold text-mist"
            >
              {dict.hero.ctaWhatsapp}
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 30, scale: 0.96 },
            visible: { opacity: 1, y: 0, scale: 1, transition: { duration: reduce ? 0 : 0.9, ease: easeLux } },
          }}
          whileHover={reduce ? undefined : { y: -8, scale: 1.015 }}
          className="glass-panel glass-card-interactive glow-ring group relative mx-auto w-full max-w-sm overflow-hidden rounded-[2rem] p-3 sm:max-w-md sm:rounded-[2.5rem] sm:p-4 lg:mx-0"
        >
          <div className="pointer-events-none absolute -inset-12 bg-[radial-gradient(circle_at_50%_0%,rgba(94,231,223,0.18),transparent_55%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
          <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-white/5 sm:rounded-[2rem]">
            <Image
              src="/profile-new.jpg"
              alt={dict.brandName}
              fill
              priority
              sizes="(min-width: 1024px) 420px, (min-width: 640px) 448px, calc(100vw - 56px)"
              className="object-cover transition duration-700 ease-out group-hover:scale-105 group-hover:brightness-110"
            />
          </div>
        </motion.div>
      </motion.div>
    </>
  );
}
