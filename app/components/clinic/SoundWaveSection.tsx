"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useI18n } from "./I18nProvider";
import { SectionReveal } from "./SectionReveal";

const bars = [12, 22, 16, 32, 20, 38, 24, 30, 18, 34, 14, 28, 20, 36, 16, 26];

export function SoundWaveSection() {
  const reduce = useReducedMotion();
  const { dict } = useI18n();

  return (
    <div className="relative border-y border-white/10 bg-white/[0.03] py-10 backdrop-blur-sm sm:py-12">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-purple-500/10 via-transparent to-cyan-400/10" />
      <SectionReveal className="relative mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 text-center sm:px-6" variant="scale">
        <p className="text-xs font-medium tracking-[0.2em] text-mist-muted sm:text-sm">{dict.wave.tagline}</p>
        <div className="relative flex h-14 items-end justify-center gap-1 sm:h-16 sm:gap-1.5" aria-hidden>
          <div className="absolute inset-x-[-20%] top-1/2 h-px bg-gradient-to-r from-transparent via-cyan-glow/25 to-transparent" />
          {bars.map((h, i) =>
            reduce ? (
              <div
                key={i}
                className="w-1 rounded-full bg-gradient-to-t from-lavender/40 to-cyan-glow/50 sm:w-1.5"
                style={{ height: `${h}px` }}
              />
            ) : (
              <motion.div
                key={i}
                className="w-1 rounded-full bg-gradient-to-t from-lavender/50 to-cyan-glow/70 shadow-[0_0_16px_rgba(94,231,223,0.25)] sm:w-1.5"
                style={{ height: `${h}px`, transformOrigin: "bottom" }}
                animate={{ scaleY: [0.35, 1, 0.45, 0.9, 0.35] }}
                transition={{
                  duration: 1.6 + (i % 5) * 0.12,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.06,
                }}
              />
            ),
          )}
        </div>
        <p className="max-w-xl text-sm leading-relaxed text-mist-muted">{dict.wave.caption}</p>
      </SectionReveal>
    </div>
  );
}
