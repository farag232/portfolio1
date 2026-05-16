"use client";

import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useI18n } from "./I18nProvider";

const loaderEase = [0.22, 1, 0.36, 1] as const;

function PremiumLoadingScreen() {
  const { dict } = useI18n();
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), reduce ? 350 : 1450);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center overflow-hidden bg-midnight"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reduce ? 0.15 : 0.55, ease: loaderEase } }}
          aria-live="polite"
          aria-label={dict.brandName}
        >
          <div className="absolute inset-0 lux-gradient opacity-90" />
          <motion.div
            className="absolute h-72 w-72 rounded-full border border-lavender/20"
            initial={reduce ? false : { scale: 0.78, opacity: 0 }}
            animate={reduce ? undefined : { scale: [0.78, 1.08, 1], opacity: [0, 0.85, 0.45] }}
            transition={{ duration: 1.15, ease: loaderEase }}
            aria-hidden
          />
          <motion.div
            className="relative mx-6 text-center"
            initial={reduce ? false : { opacity: 0, y: 18, filter: "blur(8px)" }}
            animate={reduce ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.85, ease: loaderEase }}
          >
            <motion.div
              className="mx-auto mb-6 flex h-16 w-16 items-end justify-center gap-1 rounded-3xl border border-white/15 bg-white/10 p-4 shadow-[0_0_45px_-10px_rgba(184,168,232,0.75)] backdrop-blur-xl"
              animate={reduce ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden
            >
              {[18, 28, 22, 34].map((height, index) => (
                <span
                  key={height}
                  className="wave-bar-css w-1 rounded-full bg-gradient-to-t from-lavender to-cyan-glow"
                  style={{
                    height,
                    animationDelay: `${index * 0.12}s`,
                  }}
                />
              ))}
            </motion.div>
            <p className="text-xs font-semibold tracking-[0.34em] text-lavender/90">{dict.brandName}</p>
            <p className="mt-3 text-sm text-mist-muted">{dict.wave.tagline}</p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function CursorGlow() {
  const reduce = useReducedMotion();
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const smoothX = useSpring(x, { stiffness: 90, damping: 22, mass: 0.35 });
  const smoothY = useSpring(y, { stiffness: 90, damping: 22, mass: 0.35 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(pointer: fine)").matches) return;

    const handlePointerMove = (event: PointerEvent) => {
      x.set(event.clientX - 180);
      y.set(event.clientY - 180);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [reduce, x, y]);

  if (reduce) return null;

  return (
    <motion.div
      className="pointer-events-none fixed z-[5] hidden h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(94,231,223,0.16),rgba(184,168,232,0.08)_35%,transparent_68%)] blur-xl mix-blend-screen lg:block"
      style={{ x: smoothX, y: smoothY }}
      aria-hidden
    />
  );
}

function SmoothScrollManager() {
  const reduce = useReducedMotion();

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;

      const element = document.querySelector(hash);
      if (!element) return;

      event.preventDefault();
      element.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      window.history.pushState(null, "", hash);
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [reduce]);

  return null;
}

export function PremiumExperience() {
  return (
    <>
      <PremiumLoadingScreen />
      <CursorGlow />
      <SmoothScrollManager />
    </>
  );
}
