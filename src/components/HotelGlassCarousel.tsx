"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Hotel } from "@/lib/hotels";

export default function HotelGlassCarousel({ hotels }: { hotels: Hotel[] }) {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (dir: -1 | 1) => {
      setActive((i) => (i + dir + hotels.length) % hotels.length);
    },
    [hotels.length],
  );

  useEffect(() => {
    if (hotels.length < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, hotels.length]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.children[active] as HTMLElement | undefined;
    card?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [active]);

  if (!hotels.length) return null;

  return (
    <div className="relative w-full">
      <div className="flex items-center gap-3 md:gap-4">
        <div
          ref={trackRef}
          className="flex w-full snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {hotels.map((h, i) => {
            const isActive = i === active;
            return (
              <Link
                key={h.slug}
                href={`/hotel/${h.slug}`}
                aria-label={`Open ${h.name}`}
                onFocus={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                className={`group relative h-[320px] w-[220px] shrink-0 snap-center overflow-hidden rounded-2xl border transition duration-500 md:h-[380px] md:w-[250px] ${
                  isActive
                    ? "border-[#ff6a1a]/55 shadow-[0_20px_50px_rgba(255,106,26,0.22)]"
                    : "border-white/15 opacity-80 hover:opacity-100"
                }`}
              >
                <img
                  src={h.coverImage}
                  alt={h.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-[#ff6a1a] px-2.5 py-1 text-[0.6rem] font-bold text-white shadow-[0_0_18px_rgba(255,106,26,0.45)]">
                  {"★".repeat(h.stars)}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="text-lg font-bold text-white">{h.name}</h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/70">{h.tagline}</p>
                  <span className="mt-3 inline-flex text-[0.65rem] font-bold uppercase tracking-[0.14em] text-[#ff6a1a] opacity-0 transition group-hover:opacity-100">
                    View hotel →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <button
          type="button"
          aria-label="Next hotel"
          onClick={() => go(1)}
          className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#ff6a1a] text-xl text-white shadow-[0_0_28px_rgba(255,106,26,0.45)] transition hover:bg-[#e8550c] md:inline-flex"
        >
          →
        </button>
      </div>

      <div className="mt-4 flex items-center justify-center gap-3 md:justify-end md:pr-16">
        <button
          type="button"
          aria-label="Previous hotel"
          onClick={() => go(-1)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition hover:border-[#ff6a1a] hover:bg-[#ff6a1a] md:hidden"
        >
          ←
        </button>
        <div className="flex gap-2">
          {hotels.map((h, i) => (
            <button
              key={h.slug}
              type="button"
              aria-label={`Show ${h.name}`}
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === active ? "w-7 bg-[#ff6a1a]" : "w-2 bg-white/35 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next hotel"
          onClick={() => go(1)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition hover:border-[#ff6a1a] hover:bg-[#ff6a1a] md:hidden"
        >
          →
        </button>
      </div>
    </div>
  );
}
