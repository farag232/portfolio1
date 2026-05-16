"use client";

const PARTICLES: { left: string; top: string; s: number; d: string; del: string }[] = [
  { left: "6%", top: "12%", s: 2, d: "16s", del: "0s" },
  { left: "18%", top: "22%", s: 3, d: "19s", del: "0.8s" },
  { left: "28%", top: "8%", s: 2, d: "14s", del: "1.4s" },
  { left: "44%", top: "18%", s: 2, d: "17s", del: "0.2s" },
  { left: "58%", top: "10%", s: 3, d: "20s", del: "2s" },
  { left: "72%", top: "16%", s: 2, d: "15s", del: "0.6s" },
  { left: "88%", top: "24%", s: 2, d: "18s", del: "1.1s" },
  { left: "12%", top: "42%", s: 2, d: "17s", del: "2.4s" },
  { left: "32%", top: "48%", s: 3, d: "21s", del: "0.4s" },
  { left: "52%", top: "40%", s: 2, d: "16s", del: "1.8s" },
  { left: "78%", top: "44%", s: 2, d: "19s", del: "0.9s" },
  { left: "92%", top: "52%", s: 2, d: "14s", del: "2.2s" },
  { left: "8%", top: "62%", s: 2, d: "18s", del: "1s" },
  { left: "24%", top: "72%", s: 3, d: "20s", del: "0.3s" },
  { left: "40%", top: "68%", s: 2, d: "15s", del: "1.6s" },
  { left: "64%", top: "78%", s: 2, d: "17s", del: "2.6s" },
  { left: "84%", top: "70%", s: 2, d: "16s", del: "0.7s" },
  { left: "16%", top: "88%", s: 2, d: "19s", del: "1.9s" },
  { left: "48%", top: "90%", s: 3, d: "22s", del: "0.1s" },
  { left: "70%", top: "86%", s: 2, d: "18s", del: "2.1s" },
];

export function LuxuryAmbient() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
      <div className="lux-gradient absolute inset-0" />
      <div className="lux-blob absolute -start-[20%] -top-[10%] h-[min(70vw,520px)] w-[min(70vw,520px)] rounded-full bg-purple-500/25 blur-[120px] motion-safe:animate-blob-a" />
      <div className="lux-blob absolute -end-[15%] top-[28%] h-[min(60vw,480px)] w-[min(60vw,480px)] rounded-full bg-cyan-400/15 blur-[110px] motion-safe:animate-blob-b" />
      <div className="lux-blob absolute start-[10%] bottom-[-18%] h-[min(75vw,560px)] w-[min(75vw,560px)] rounded-full bg-pink-500/18 blur-[130px] motion-safe:animate-blob-c" />
      <div className="absolute inset-0 bg-gradient-to-b from-deep/40 via-transparent to-midnight/90" />

      <div className="absolute inset-0 max-md:opacity-60">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="lux-particle absolute rounded-full bg-mist/90 shadow-[0_0_14px_3px_rgba(184,168,232,0.35)] motion-safe:animate-twinkle"
            style={{
              left: p.left,
              top: p.top,
              width: p.s,
              height: p.s,
              animationDelay: p.del,
              animationDuration: p.d,
            }}
          />
        ))}
      </div>
    </div>
  );
}
