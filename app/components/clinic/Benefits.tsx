"use client";

import { SectionReveal } from "./SectionReveal";
import { useI18n } from "./I18nProvider";

export function Benefits() {
  const { dict } = useI18n();

  return (
    <section
      id="benefits"
      className="scroll-mt-24 border-y border-white/10 bg-white/[0.02] px-4 py-20 text-start sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <p className="text-sm font-medium tracking-wide text-lavender">{dict.benefits.kicker}</p>
          <h2 className="font-display mt-5 max-w-4xl text-3xl font-medium leading-tight tracking-tight text-mist sm:text-4xl lg:text-5xl">
            {dict.benefits.h2}
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-mist-muted sm:text-lg">{dict.benefits.lead}</p>
        </SectionReveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {dict.benefits.pillars.map((b, i) => (
            <SectionReveal key={b.title} delay={i * 0.07}>
              <div className="glass-panel glass-card-interactive glow-ring relative h-full overflow-hidden rounded-3xl p-8 sm:p-9">
                <div className="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-purple-soft/20 blur-3xl" />
                <h3 className="font-display relative text-xl font-medium text-mist sm:text-2xl">{b.title}</h3>
                <p className="relative mt-4 text-sm leading-relaxed text-mist-muted sm:text-base">{b.text}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
