"use client";

import { useEffect, useRef, useState } from "react";
import { STATS } from "@/lib/constants";

function useCountUp(target: number, active: boolean, duration = 1600) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) {
      setValue(0);
      return;
    }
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

function StatItem({
  value,
  suffix,
  label,
  active,
  delay,
}: {
  value: string;
  suffix: string;
  label: string;
  active: boolean;
  delay: number;
}) {
  const target = Number.parseInt(value, 10) || 0;
  const counted = useCountUp(target, active, 1400 + delay);

  return (
    <div
      className={`group relative text-center transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:text-left ${
        active ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <p className="text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-[3.35rem]">
        <span className="tabular-nums">{counted}</span>
        {suffix ? (
          <span className="ml-0.5 inline-block text-2xl font-semibold text-orange transition duration-500 group-hover:translate-x-0.5 md:text-3xl">
            {suffix}
          </span>
        ) : null}
      </p>
      <p className="mt-2.5 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-white/45 transition group-hover:text-white/70">
        {label}
      </p>
      <span
        aria-hidden
        className={`mx-auto mt-4 block h-px w-10 bg-gradient-to-r from-transparent via-orange to-transparent transition duration-700 md:mx-0 ${
          active ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
        }`}
        style={{ transitionDelay: `${delay + 280}ms` }}
      />
    </div>
  );
}

export default function StatsStrip() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.35, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-y border-white/10 bg-panel"
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange/50 to-transparent transition duration-1000 ${
          active ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-orange/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full bg-orange/5 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-14 md:grid-cols-4 md:gap-8 md:px-8 md:py-16">
        {STATS.map((stat, i) => (
          <StatItem
            key={stat.label}
            value={stat.value}
            suffix={stat.suffix}
            label={stat.label}
            active={active}
            delay={i * 120}
          />
        ))}
      </div>
    </section>
  );
}
