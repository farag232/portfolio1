"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { CONTACT_FORM_SUCCESS_HE } from "@/app/lib/contact-form-success";
import { useI18n } from "./I18nProvider";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const { locale, dict } = useI18n();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const inputClass =
    "w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-mist outline-none transition placeholder:text-mist-muted/60 focus:border-lavender/50 focus:bg-white/[0.08] focus:ring-2 focus:ring-lavender/25";

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, phone, email, language: locale }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        googleResponse?: string;
        googleReceived?: Record<string, string>;
      };

      console.log("[ContactForm] POST /api/contact", {
        status: res.status,
        ok: data.ok,
        error: data.error,
        googleResponse: data.googleResponse,
        googleReceived: data.googleReceived,
      });

      if (!res.ok || !data.ok) {
        setStatus("error");
        setErrorMessage(
          res.status === 503 ? dict.contact.errorConfig : dict.contact.errorGeneric,
        );
        return;
      }

      setStatus("success");
      setFullName("");
      setPhone("");
      setEmail("");
    } catch {
      setStatus("error");
      setErrorMessage(dict.contact.errorGeneric);
    }
  }

  return (
    <div className="glass-panel glass-card-interactive rounded-2xl p-5 sm:rounded-3xl sm:p-6">
      <p className="text-sm font-semibold text-mist">{dict.contact.formTitle}</p>

      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 rounded-2xl border border-cyan-glow/30 bg-cyan-glow/10 px-4 py-5 text-center"
            role="status"
          >
            <p className="text-lg font-medium leading-relaxed text-mist">{CONTACT_FORM_SUCCESS_HE}</p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="mt-5 space-y-4"
          >
            <motion.div>
              <label htmlFor="contact-fullName" className="mb-1.5 block text-xs font-medium text-lavender">
                {dict.contact.fullNameLabel}
              </label>
              <input
                id="contact-fullName"
                name="fullName"
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(ev) => setFullName(ev.target.value)}
                placeholder={dict.contact.fullNamePlaceholder}
                className={inputClass}
                disabled={status === "submitting"}
              />
            </motion.div>

            <motion.div>
              <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-medium text-lavender">
                {dict.contact.phoneLabel}
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                value={phone}
                onChange={(ev) => setPhone(ev.target.value)}
                placeholder={dict.contact.phonePlaceholder}
                className={inputClass}
                disabled={status === "submitting"}
              />
            </motion.div>

            <motion.div>
              <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-lavender">
                {dict.contact.emailLabel}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(ev) => setEmail(ev.target.value)}
                placeholder={dict.contact.emailPlaceholder}
                className={inputClass}
                disabled={status === "submitting"}
              />
            </motion.div>

            <AnimatePresence>
              {status === "error" && errorMessage ? (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-sm leading-relaxed text-pink-glow"
                  role="alert"
                >
                  {errorMessage}
                </motion.p>
              ) : null}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={status === "submitting"}
              whileHover={status === "submitting" ? undefined : { scale: 1.02, y: -2 }}
              whileTap={status === "submitting" ? undefined : { scale: 0.98 }}
              className="btn-primary-glow w-full rounded-full px-6 py-3.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "submitting" ? dict.contact.submitting : dict.contact.submit}
            </motion.button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
