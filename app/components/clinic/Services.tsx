"use client";

import { SectionReveal } from "./SectionReveal";
import { useI18n } from "./I18nProvider";

export function Services() {
  const { dict } = useI18n();

  return (
    <section id="services" className="scroll-mt-24 px-4 py-20 text-start sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <p className="text-sm font-medium tracking-wide text-lavender">{dict.services.kicker}</p>
          <h2 className="font-display mt-5 max-w-4xl text-3xl font-medium leading-tight tracking-tight text-mist sm:text-4xl lg:text-5xl">
            {dict.services.h2}
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-mist-muted sm:text-lg">{dict.services.lead}</p>
        </SectionReveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {dict.services.items.map((s, i) => (
            <SectionReveal key={s.title} delay={i * 0.08}>
              <div className="glass-panel glass-card-interactive glow-ring flex h-full flex-col rounded-3xl p-8 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-xl font-medium text-mist sm:text-2xl">{s.title}</h3>
                  <span
                    className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-lavender ring-1 ring-white/15"
                    aria-hidden
                  >
                    ♪
                  </span>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-mist-muted sm:text-base">{s.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
