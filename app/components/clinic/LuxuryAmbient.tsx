"use client";

import type { CSSProperties } from "react";

const PARTICLES: { left: string; top: string; s: number; d: string; del: string; drift: string }[] = [
  { left: "6%", top: "12%", s: 2, d: "16s", del: "0s", drift: "28px" },
  { left: "18%", top: "22%", s: 3, d: "19s", del: "0.8s", drift: "-34px" },
  { left: "28%", top: "8%", s: 2, d: "14s", del: "1.4s", drift: "24px" },
  { left: "44%", top: "18%", s: 2, d: "17s", del: "0.2s", drift: "-30px" },
  { left: "58%", top: "10%", s: 3, d: "20s", del: "2s", drift: "38px" },
  { left: "72%", top: "16%", s: 2, d: "15s", del: "0.6s", drift: "-26px" },
  { left: "88%", top: "24%", s: 2, d: "18s", del: "1.1s", drift: "34px" },
  { left: "12%", top: "42%", s: 2, d: "17s", del: "2.4s", drift: "-28px" },
  { left: "32%", top: "48%", s: 3, d: "21s", del: "0.4s", drift: "36px" },
  { left: "52%", top: "40%", s: 2, d: "16s", del: "1.8s", drift: "-22px" },
  { left: "78%", top: "44%", s: 2, d: "19s", del: "0.9s", drift: "30px" },
  { left: "92%", top: "52%", s: 2, d: "14s", del: "2.2s", drift: "-26px" },
  { left: "8%", top: "62%", s: 2, d: "18s", del: "1s", drift: "32px" },
  { left: "24%", top: "72%", s: 3, d: "20s", del: "0.3s", drift: "-36px" },
  { left: "40%", top: "68%", s: 2, d: "15s", del: "1.6s", drift: "24px" },
  { left: "64%", top: "78%", s: 2, d: "17s", del: "2.6s", drift: "-30px" },
  { left: "84%", top: "70%", s: 2, d: "16s", del: "0.7s", drift: "28px" },
  { left: "16%", top: "88%", s: 2, d: "19s", del: "1.9s", drift: "-34px" },
  { left: "48%", top: "90%", s: 3, d: "22s", del: "0.1s", drift: "38px" },
  { left: "70%", top: "86%", s: 2, d: "18s", del: "2.1s", drift: "-28px" },
];

export function LuxuryAmbient() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="lux-gradient absolute inset-0" />
      <div className="lux-blob absolute -start-[20%] -top-[10%] h-[min(70vw,520px)] w-[min(70vw,520px)] rounded-full bg-purple-500/25 blur-[120px] motion-safe:animate-blob-a" />
      <div className="lux-blob absolute -end-[15%] top-[28%] h-[min(60vw,480px)] w-[min(60vw,480px)] rounded-full bg-cyan-400/15 blur-[110px] motion-safe:animate-blob-b" />
      <div className="lux-blob absolute start-[10%] bottom-[-18%] h-[min(75vw,560px)] w-[min(75vw,560px)] rounded-full bg-pink-500/18 blur-[130px] motion-safe:animate-blob-c" />
      <div className="absolute inset-0 bg-gradient-to-b from-deep/40 via-transparent to-midnight/90" />
      <div className="ambient-stave absolute left-1/2 top-[18%] h-32 w-[120vw] -translate-x-1/2 rotate-[-8deg] opacity-35 max-md:hidden" />
      <div className="ambient-stave absolute left-1/2 top-[62%] h-32 w-[120vw] -translate-x-1/2 rotate-[7deg] opacity-25 max-md:hidden" />
      <div className="sound-ripple absolute right-[12%] top-[22%] h-56 w-56 rounded-full border border-cyan-glow/15 max-md:hidden" />
      <div className="sound-ripple absolute bottom-[12%] left-[10%] h-64 w-64 rounded-full border border-pink-glow/15 max-md:hidden [animation-delay:1.2s]" />

      <div className="absolute inset-0 max-md:opacity-60">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="lux-particle absolute rounded-full bg-mist/90 shadow-[0_0_14px_3px_rgba(184,168,232,0.35)] motion-safe:animate-particle-drift"
            style={{
              left: p.left,
              top: p.top,
              width: p.s,
              height: p.s,
              animationDelay: p.del,
              animationDuration: p.d,
              "--particle-drift": p.drift,
            } as CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
