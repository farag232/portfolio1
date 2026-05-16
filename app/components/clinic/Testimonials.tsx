"use client";

import { SectionReveal } from "./SectionReveal";
import { useI18n } from "./I18nProvider";

export function Testimonials() {
  const { dict } = useI18n();

  return (
    <section id="testimonials" className="scroll-mt-24 px-4 py-20 text-start sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <p className="text-sm font-medium tracking-wide text-lavender">{dict.testimonials.kicker}</p>
          <h2 className="font-display mt-4 max-w-3xl text-3xl font-medium leading-tight tracking-tight text-mist sm:text-4xl lg:text-5xl">
            {dict.testimonials.h2}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist-muted sm:text-lg">
            {dict.testimonials.disclaimer}
          </p>
        </SectionReveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {dict.testimonials.items.map((t, i) => (
            <SectionReveal key={i} delay={i * 0.1}>
              <figure className="glass-panel glass-card-interactive glow-ring flex h-full flex-col rounded-3xl p-7 sm:p-8">
                <blockquote className="flex-1 text-sm leading-relaxed text-mist/90 sm:text-[0.95rem]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-white/10 pt-5 text-sm font-semibold text-lavender">
                  {t.name}
                </figcaption>
              </figure>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
