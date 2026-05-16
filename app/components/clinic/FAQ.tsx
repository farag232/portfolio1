"use client";

import { SectionReveal } from "./SectionReveal";
import { useI18n } from "./I18nProvider";

export function FAQ() {
  const { dict } = useI18n();

  return (
    <section id="faq" className="scroll-mt-24 px-4 py-20 text-start sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <p className="text-sm font-medium tracking-wide text-lavender">{dict.faq.kicker}</p>
          <h2 className="font-display mt-5 max-w-3xl text-3xl font-medium leading-tight tracking-tight text-mist sm:text-4xl lg:text-5xl">
            {dict.faq.h2}
          </h2>
        </SectionReveal>

        <div className="mt-12 max-w-3xl space-y-3">
          {dict.faq.items.map((item, i) => (
            <SectionReveal key={i} delay={i * 0.06}>
              <details className="group glass-panel glass-card-interactive rounded-2xl p-5 open:bg-white/[0.07] sm:rounded-3xl sm:p-6">
                <summary className="cursor-pointer list-none text-start font-semibold text-mist marker:content-none [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start justify-between gap-3">
                    <span>{item.q}</span>
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-lavender transition group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-mist-muted sm:text-base">{item.a}</p>
              </details>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
