"use client";

import { site, WHATSAPP_LINK } from "@/app/data/site";
import { SectionReveal } from "./SectionReveal";
import { motion } from "framer-motion";
import { useI18n } from "./I18nProvider";
import { ContactForm } from "./ContactForm";

export function ContactSection() {
  const { dict } = useI18n();

  return (
    <section id="contact" className="scroll-mt-24 px-4 pb-28 pt-10 text-start sm:px-6 sm:pb-32 lg:px-8">
      <motion.div
        id="contact-form"
        className="pointer-events-none absolute h-0 w-0 overflow-hidden"
        aria-hidden
      />
      <div className="mx-auto max-w-6xl">
        <SectionReveal>
          <div className="glass-panel glow-ring relative overflow-hidden rounded-[2rem] p-8 sm:p-12 lg:p-14">
            <motion.div className="pointer-events-none absolute -end-28 -top-28 h-80 w-80 rounded-full bg-purple-soft/30 blur-3xl" />
            <motion.div className="pointer-events-none absolute -bottom-32 -start-24 h-80 w-80 rounded-full bg-pink-glow/20 blur-3xl" />
            <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-cyan-glow/40 to-transparent" />

            <div className="relative grid gap-12 lg:grid-cols-2 lg:gap-16">
              <motion.div>
                <p className="text-sm font-medium tracking-wide text-lavender">{dict.contact.kicker}</p>
                <h2 className="font-display mt-4 text-3xl font-medium leading-tight tracking-tight text-mist sm:text-4xl lg:text-5xl">
                  {dict.contact.h2}
                </h2>
                <p className="mt-6 max-w-md text-sm leading-relaxed text-mist-muted sm:text-base">{dict.contact.p1}</p>
                <p className="mt-5 text-sm text-mist-muted">
                  <span className="font-semibold text-mist">{dict.contact.locationLabel}</span> {site.city} ·{" "}
                  {site.addressLine}
                </p>
              </motion.div>

              <div className="flex flex-col gap-5">
                <ContactForm />

                <p className="text-center text-xs font-medium tracking-wide text-mist-muted">
                  {dict.contact.orDirect}
                </p>

                <div className="flex flex-col gap-3">
                  <motion.a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="glass-panel glass-card-interactive flex items-center justify-between gap-4 rounded-2xl px-5 py-4 transition hover:border-cyan-glow/35"
                  >
                    <div>
                      <p className="text-xs font-semibold tracking-wide text-lavender">{dict.contact.waLabel}</p>
                      <p className="mt-1 font-medium text-mist">{dict.contact.waAction}</p>
                    </div>
                    <span className="text-cyan-glow rtl:rotate-180" aria-hidden>
                      →
                    </span>
                  </motion.a>

                  <motion.a
                    href={site.phoneHref}
                    whileHover={{ y: -2 }}
                    className="glass-panel glass-card-interactive flex flex-col rounded-2xl px-5 py-4 transition hover:border-white/25"
                  >
                    <p className="text-xs font-semibold tracking-wide text-lavender">{dict.contact.phoneLabel}</p>
                    <p className="mt-1 text-lg font-semibold text-mist">{site.phoneDisplay}</p>
                  </motion.a>

                  <motion.a
                    href={site.emailHref}
                    whileHover={{ y: -2 }}
                    className="glass-panel glass-card-interactive flex flex-col rounded-2xl px-5 py-4 transition hover:border-white/25"
                  >
                    <p className="text-xs font-semibold tracking-wide text-lavender">{dict.contact.emailLabel}</p>
                    <p className="mt-1 font-medium text-mist">{site.emailDisplay}</p>
                  </motion.a>
                </div>

                <p className="text-xs leading-relaxed text-mist-muted/80">{dict.contact.disclaimer}</p>
              </div>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
