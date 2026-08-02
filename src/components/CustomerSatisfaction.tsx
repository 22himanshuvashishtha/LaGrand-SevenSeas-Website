"use client";

import { useEffect, useRef, useState } from "react";
import {
  SATISFACTION_STATS,
  TESTIMONIALS,
} from "@/lib/constants";

function useCountUp(target: number, active: boolean, duration = 1800) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);

  return value;
}

function RingStat({
  value,
  suffix,
  label,
  color,
  progress,
  active,
  delay,
}: {
  value: number;
  suffix: string;
  label: string;
  color: string;
  progress: number;
  active: boolean;
  delay: number;
}) {
  const counted = useCountUp(value, active, 1600 + delay);
  const r = 42;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - (active ? progress : 0));

  return (
    <div
      className={`flex flex-col items-center text-center transition duration-700 ${
        active ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="relative h-[108px] w-[108px]">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100" aria-hidden>
          <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="6" />
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 1.6s cubic-bezier(0.22,1,0.36,1)" }}
          />
        </svg>
        <div
          className="absolute inset-[18px] flex items-center justify-center rounded-full text-white shadow-inner"
          style={{ background: color }}
        >
          <StatIcon label={label} />
        </div>
      </div>
      <p className="mt-4 text-2xl font-bold tracking-tight text-neutral-900 md:text-[1.7rem]">
        {counted}
        {suffix}
      </p>
      <p className="mt-1 max-w-[9rem] text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-neutral-500">
        {label}
      </p>
    </div>
  );
}

function StatIcon({ label }: { label: string }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
  } as const;

  if (label.includes("Partner") || label.includes("Countries")) {
    return (
      <svg {...common} aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
    );
  }
  if (label.includes("Vacation") || label.includes("Tour")) {
    return (
      <svg {...common} aria-hidden>
        <path d="M4 19h16M6 19V9l6-4 6 4v10" />
        <path d="M9 19v-5h6v5" />
      </svg>
    );
  }
  if (label.includes("Hotel") || label.includes("Resort")) {
    return (
      <svg {...common} aria-hidden>
        <path d="M4 20V7l8-3 8 3v13" />
        <path d="M9 20v-5h6v5M9 10h.01M15 10h.01M9 14h.01M15 14h.01" />
      </svg>
    );
  }
  return (
    <svg {...common} aria-hidden>
      <circle cx="9" cy="8" r="3" />
      <circle cx="16" cy="9" r="2.4" />
      <path d="M3 19c0-3 2.5-5 6-5s6 2 6 5M14 14c2.6.3 5 2 5 5" />
    </svg>
  );
}

export default function CustomerSatisfaction() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  const t = TESTIMONIALS[index];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#f7f3ec] px-5 py-20 text-neutral-900 md:px-8 md:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-orange/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-0 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="text-center">
          <p className="inline-flex rounded-full bg-black/5 px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-neutral-600">
            Unforgettable journeys, exceptional experiences
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-neutral-900 md:text-5xl md:leading-tight" style={{ fontFamily: "var(--font-display), Georgia, serif" }}>
            Explore The World With{" "}
            <span className="text-orange">La Grand Seven Seas!</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-neutral-500 md:text-base">
            Real satisfaction signals from our travellers — mirrored from{" "}
            <a
              href="https://lagrandseasholiday.com/"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-orange underline-offset-2 hover:underline"
            >
              lagrandseasholiday.com
            </a>
            .
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-6">
          {SATISFACTION_STATS.map((stat, i) => (
            <RingStat key={stat.label} {...stat} active={active} delay={i * 120} />
          ))}
        </div>

        <div className="mt-16 overflow-hidden rounded-2xl border border-black/5 bg-white/70 shadow-[0_20px_60px_rgba(0,0,0,0.06)] backdrop-blur-sm">
          <div className="grid divide-y divide-black/5 md:grid-cols-3 md:divide-x md:divide-y-0">
            {[
              { value: "500+", label: "Happy Travellers", icon: "backpack" },
              { value: "25 yr", label: "Membership Legacy", icon: "star" },
              { value: "12+", label: "Curated Destinations", icon: "guide" },
            ].map((item, i) => (
              <div
                key={item.label}
                className={`flex items-center gap-4 px-6 py-6 transition duration-700 ${
                  active ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
                style={{ transitionDelay: `${500 + i * 140}ms` }}
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                  <MiniIcon name={item.icon} />
                </span>
                <div>
                  <p className="text-2xl font-bold text-neutral-900">{item.value}</p>
                  <p className="text-sm text-neutral-500">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex rounded-md bg-emerald-500/15 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-emerald-700">
                Testimonial
              </span>
              <h3 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl">
                What They Are Say!
              </h3>
            </div>
            <div className="flex flex-wrap gap-3">
              <TrustCard brand="Trustpilot" score="5.0 / 5.0" />
              <TrustCard brand="Tripadvisor" score="5.0 / 5.0" />
            </div>
          </div>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative">
              <div className="overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.12)]">
                <img
                  src={t.image}
                  alt=""
                  className="aspect-[4/5] w-full object-cover transition duration-700"
                  key={t.name}
                />
              </div>
              <div className="absolute -bottom-4 -right-4 h-20 w-20 overflow-hidden rounded-full border-4 border-[#f7f3ec] shadow-lg md:h-24 md:w-24">
                <img src={t.avatar} alt={t.name} className="h-full w-full object-cover" />
              </div>
            </div>

            <div className="relative">
              <span aria-hidden className="pointer-events-none absolute -right-2 -top-6 text-7xl font-serif text-black/5">
                “
              </span>
              <div className="flex gap-1 text-amber-400" aria-label="5 star rating">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <h4 className="mt-4 text-2xl font-bold text-neutral-900">{t.title}</h4>
              <p className="mt-4 text-base leading-relaxed text-neutral-600 md:text-lg">{t.quote}</p>
              <p className="mt-6 text-base font-bold text-neutral-900">{t.name}</p>
              <p className="text-sm font-medium text-emerald-600">{t.city}</p>

              <div className="mt-8 flex gap-3">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald-500/40 text-emerald-700 transition hover:bg-emerald-500 hover:text-white"
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() => setIndex((i) => (i + 1) % TESTIMONIALS.length)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-emerald-500/40 text-emerald-700 transition hover:bg-emerald-500 hover:text-white"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustCard({ brand, score }: { brand: string; score: string }) {
  return (
    <div className="inline-flex items-center gap-3 rounded-xl bg-white px-4 py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
      <span className="text-sm font-semibold text-neutral-800">{brand}</span>
      <span className="text-amber-400">★★★★★</span>
      <span className="text-xs font-medium text-neutral-500">{score}</span>
    </div>
  );
}

function MiniIcon({ name }: { name: string }) {
  if (name === "star") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="m12 3 2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.9 7.2 18l.9-5.4L4.2 8.7l5.4-.8L12 3z" />
      </svg>
    );
  }
  if (name === "guide") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
        <circle cx="12" cy="10" r="2.4" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="12" cy="8" r="3.2" />
      <path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6" />
    </svg>
  );
}
