"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const viewport = { once: true, amount: 0.22, margin: "0px 0px -8% 0px" } as const;

type SectionRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "fade" | "lift" | "scale";
};

export function SectionReveal({ children, className = "", delay = 0, variant = "lift" }: SectionRevealProps) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  const variants = {
    fade: {
      initial: { opacity: 0 },
      whileInView: { opacity: 1 },
    },
    lift: {
      initial: { opacity: 0, y: 44, filter: "blur(8px)" },
      whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
    },
    scale: {
      initial: { opacity: 0, y: 28, scale: 0.97, filter: "blur(8px)" },
      whileInView: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
    },
  }[variant];

  return (
    <motion.div
      className={className}
      initial={variants.initial}
      whileInView={variants.whileInView}
      viewport={viewport}
      transition={{
        duration: 0.95,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
