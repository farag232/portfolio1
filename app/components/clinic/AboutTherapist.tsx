"use client";

import { site } from "@/app/data/site";
import { SectionReveal } from "./SectionReveal";
import { useI18n } from "./I18nProvider";

export function AboutTherapist() {
  const { dict } = useI18n();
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
            <div className="glass-panel glass-card-interactive glow-ring relative overflow-hidden rounded-[1.75rem] sm:rounded-[2rem]">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-pink-glow/10 via-transparent to-cyan-glow/10" />
              <div className="relative aspect-[4/5] w-full">
                <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
                  <p className="text-sm font-medium leading-relaxed text-mist-muted">
                    {dict.about.imageCaption}
                    <span className="mt-3 block text-xs text-mist-muted/70">{dict.about.imageNote}</span>
                  </p>
                </div>
              </div>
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
