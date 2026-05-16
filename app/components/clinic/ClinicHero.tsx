"use client";

import { SectionReveal } from "./SectionReveal";
import { useI18n } from "./I18nProvider";
import { HeroExperience } from "./HeroExperience";

export function ClinicHero() {
  const { dict } = useI18n();

  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-16 pt-28 text-start sm:px-6 sm:pb-20 sm:pt-32 lg:px-8 lg:pb-24 lg:pt-36"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,111,216,0.15),transparent_55%)]" />
      <div className="relative mx-auto max-w-6xl">
        <HeroExperience />

        <SectionReveal className="mt-16 sm:mt-20" delay={0.18}>
          <div className="grid gap-4 sm:grid-cols-3">
            {dict.hero.cards.map((x) => (
              <div
                key={x.title}
                className="glass-panel glass-card-interactive glow-ring rounded-2xl p-6 sm:rounded-3xl sm:p-7"
              >
                <p className="text-sm font-semibold text-mist sm:text-base">{x.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-mist-muted">{x.desc}</p>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
