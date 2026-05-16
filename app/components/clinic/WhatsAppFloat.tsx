"use client";

import { motion, useReducedMotion } from "framer-motion";
import { WHATSAPP_LINK } from "@/app/data/site";
import { useI18n } from "./I18nProvider";

export function WhatsAppFloat() {
  const { dict } = useI18n();
  const reduce = useReducedMotion();

  return (
    <motion.a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={dict.a11y.whatsappFloat}
      className="fixed bottom-5 start-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-purple-soft via-lavender to-cyan-glow text-midnight shadow-[0_0_40px_-4px_rgba(184,168,232,0.8)] ring-2 ring-white/25 sm:bottom-8 sm:start-8"
      animate={
        reduce
          ? undefined
          : {
              boxShadow: [
                "0 0 40px -4px rgba(184,168,232,0.65)",
                "0 0 52px 0 rgba(94,231,223,0.45)",
                "0 0 40px -4px rgba(184,168,232,0.65)",
              ],
            }
      }
      transition={reduce ? undefined : { duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
      whileHover={reduce ? undefined : { scale: 1.08, y: -3 }}
      whileTap={reduce ? undefined : { scale: 0.95 }}
    >
      <svg width="26" height="26" viewBox="0 0 32 32" fill="currentColor" aria-hidden>
        <path d="M16.04 3C9.47 3 4.14 8.33 4.14 14.9c0 2.47.72 4.8 1.97 6.77L3 29l7.55-2.98a11.8 11.8 0 0 0 5.49 1.38h.01C22.62 27.4 28 22.07 28 15.5 27.99 8.93 22.61 3 16.04 3Zm0 21.4c-2.1 0-4.07-.58-5.75-1.6l-.41-.25-4.73 1.86 1.8-4.6-.27-.43a9.35 9.35 0 0 1-1.45-5.02c0-5.18 4.22-9.4 9.41-9.4 5.18 0 9.4 4.22 9.4 9.4 0 5.19-4.22 9.41-9.4 9.41Z" />
        <path d="M12.7 11.35c-.18-.4-.37-.41-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.25-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.73 4.2 3.78 2.08.82 2.5.66 2.95.62.45-.04 1.45-.59 1.66-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28-.25-.12-1.45-.72-1.67-.8-.22-.1-.38-.14-.54.14-.16.3-.62.8-.76.9-.14.12-.3.14-.56.04-.25-.1-1.06-.39-2.02-1.24-.75-.66-1.25-1.48-1.4-1.73-.14-.25-.01-.39.1-.52.11-.11.25-.3.37-.45.12-.15.17-.26.25-.43.08-.18.04-.34-.02-.48-.06-.14-.54-1.3-.74-1.78Z" />
      </svg>
    </motion.a>
  );
}
