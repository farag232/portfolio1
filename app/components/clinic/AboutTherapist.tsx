"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/app/data/site";
import { SectionReveal } from "./SectionReveal";
import { useI18n } from "./I18nProvider";

export function AboutTherapist() {
  const { dict } = useI18n();
  const reduce = useReducedMotion();
  const p1 = dict.about.p1.replace("{{name}}", site.therapistName).replace("{{city}}", site.city);

  return (
    <section id="about" className="scroll-mt-24 px-4 py-20 text-start sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <p className="text-sm font-medium tracking-wide text-lavender">{dict.about.kicker}</p>
          <h2 className="font-display mt-5 max-w-4xl text-3xl font-medium leading-tight tracking-tight text-mist sm:text-4xl lg:text-5xl">
            {dict.about.h2}
          </h2>
        </SectionReveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start">
          <SectionReveal className="lg:col-span-5" delay={0.08}>
            <div className="glass-panel glass-card-interactive glow-ring group relative overflow-hidden rounded-[1.75rem] p-3 sm:rounded-[2rem] sm:p-4">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-pink-glow/10 via-transparent to-cyan-glow/10" />
              <div className="pointer-events-none absolute -inset-10 bg-[radial-gradient(circle_at_50%_10%,rgba(240,168,216,0.2),transparent_52%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
              <motion.div
                className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.35rem] bg-white/5 sm:rounded-[1.75rem]"
                animate={reduce ? undefined : { y: [0, -8, 0] }}
                transition={reduce ? undefined : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image
                  src="/therapy-session.png"
                  alt={dict.about.imageCaption}
                  fill
                  sizes="(min-width: 1024px) 420px, (min-width: 640px) 480px, calc(100vw - 56px)"
                  className="object-cover object-center transition duration-700 ease-out group-hover:scale-105 group-hover:brightness-110"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/28 via-transparent to-white/8" />
              </motion.div>
            </div>
          </SectionReveal>

          <SectionReveal className="lg:col-span-7" delay={0.14}>
            <div className="space-y-6 text-lg leading-relaxed text-mist-muted">
              <p className="text-mist">{p1}</p>
              <p>{dict.about.p2}</p>
              <p>{dict.about.p3}</p>
            </div>

            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {dict.about.bullets.map((item) => (
                <li
                  key={item}
                  className="glass-panel glass-card-interactive flex items-start gap-3 rounded-2xl px-4 py-3.5 text-sm text-mist/95"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyan-glow shadow-[0_0_12px_rgba(94,231,223,0.55)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
