"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { DestinationDetail } from "@/lib/destination-details";
import type { Hotel } from "@/lib/hotels";

type Props = {
  destination: DestinationDetail;
  hotels: Hotel[];
};

export default function DestinationExplorerHero({ destination, hotels }: Props) {
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(false);

  const hotel = hotels[active] ?? hotels[0];
  const bgImage = hotel?.gallery?.[0] || hotel?.coverImage || destination.heroImage;

  const go = useCallback(
    (dir: -1 | 1) => {
      if (!hotels.length) return;
      setActive((i) => (i + dir + hotels.length) % hotels.length);
    },
    [hotels.length],
  );

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 40);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    if (hotels.length < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, hotels.length]);

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-[#070708]">
      {/* Background = active hotel's best photo (soft blur like reference) */}
      <div className="absolute inset-0">
        {hotels.map((h, i) => {
          const src = h.gallery?.[0] || h.coverImage;
          return (
            <img
              key={h.slug}
              src={src}
              alt=""
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1.1s] ease-out ${
                i === active ? "opacity-100" : "opacity-0"
              }`}
              style={{ filter: "blur(28px) brightness(0.55) saturate(1.15)", transform: "scale(1.18)" }}
            />
          );
        })}
        {!hotels.length && (
          <img
            src={destination.heroImage}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            style={{ filter: "blur(28px) brightness(0.55)", transform: "scale(1.18)" }}
          />
        )}
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-[#070708]" />
      </div>

      <div
        className={`relative z-10 mx-auto flex min-h-[100svh] max-w-[1500px] flex-col px-4 pb-8 pt-28 transition duration-1000 md:px-8 md:pb-10 md:pt-32 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Top glass bar like reference */}
        <div className="mx-auto mb-6 hidden w-full max-w-3xl items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.25)] backdrop-blur-2xl md:flex">
          <span className="text-white/70">▦</span>
          <span className="text-white/50">‹</span>
          <span className="text-white/50">›</span>
          <div className="mx-2 h-4 w-px bg-white/20" />
          <p className="flex-1 truncate text-center text-sm font-medium text-white/90">
            🔒 {destination.name} Explorer
          </p>
          <span className="text-white/60">＋</span>
          <Link href="#hotels-grid" className="text-xs font-semibold text-[#ff6a1a] hover:underline">
            All
          </Link>
        </div>

        <div className="grid flex-1 grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_280px] xl:grid-cols-[1fr_320px]">
          {/* Exact 3D glass carousel */}
          <div className="relative min-w-0">
            <div
              className="relative mx-auto h-[440px] w-full max-w-4xl md:h-[520px]"
              style={{ perspective: "1600px", perspectiveOrigin: "50% 45%" }}
            >
              {hotels.map((h, i) => {
                const raw = i - active;
                const half = Math.floor(hotels.length / 2);
                let offset = raw;
                if (raw > half) offset -= hotels.length;
                if (raw < -half) offset += hotels.length;
                const abs = Math.abs(offset);
                if (abs > 2) return null;

                const isActive = offset === 0;
                const x = offset * (abs === 1 ? 210 : 340);
                const rotateY = offset * -32;
                const scale = isActive ? 1 : abs === 1 ? 0.78 : 0.62;
                const opacity = isActive ? 1 : abs === 1 ? 0.78 : 0.45;
                const z = 50 - abs * 12;
                const photo = h.gallery?.[0] || h.coverImage;

                return (
                  <article
                    key={h.slug}
                    className="absolute left-1/2 top-1/2 w-[min(86vw,340px)] overflow-hidden rounded-[1.6rem] border border-white/30 bg-white/12 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:w-[380px]"
                    style={{
                      transform: `translate(-50%, -50%) translateX(${x}px) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity,
                      zIndex: z,
                      pointerEvents: abs > 1 ? "none" : "auto",
                      WebkitBackdropFilter: "blur(28px)",
                    }}
                    onClick={() => {
                      if (!isActive) setActive(i);
                    }}
                  >
                    <div className="relative aspect-[16/11] overflow-hidden">
                      <img src={photo} alt={h.name} className="h-full w-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
                      {isActive && (
                        <>
                          <Link
                            href={`/hotel/${h.slug}`}
                            className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-black/35 px-3 py-1.5 text-[0.65rem] font-semibold text-white backdrop-blur-md transition hover:bg-[#ff6a1a]"
                          >
                            ↗ Expand
                          </Link>
                          <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-black/35 text-white backdrop-blur-md">
                            ···
                          </span>
                        </>
                      )}
                      <span className="absolute bottom-3 left-3 rounded-full bg-[#ff6a1a] px-2.5 py-1 text-[0.6rem] font-bold text-white">
                        {"★".repeat(h.stars)}
                      </span>
                    </div>

                    <div className="space-y-2 p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-2xl font-bold tracking-tight text-white">{h.name}</h3>
                        <span className="pt-1 text-xs text-white/45">
                          {i + 1}/{hotels.length}
                        </span>
                      </div>
                      {isActive ? (
                        <>
                          <p className="line-clamp-3 text-sm leading-relaxed text-white/75">{h.summary}</p>
                          <div className="flex items-start gap-2 pt-1 text-xs text-white/60">
                            <span className="mt-0.5 text-[#ff6a1a]">⌖</span>
                            <span>
                              {h.city}, {h.country}
                              <br />
                              <span className="text-white/40">{h.tagline}</span>
                            </span>
                          </div>
                          <Link
                            href={`/hotel/${h.slug}`}
                            className="mt-2 inline-flex text-[0.7rem] font-bold uppercase tracking-[0.16em] text-[#ff6a1a] transition hover:translate-x-0.5"
                          >
                            View hotel →
                          </Link>
                        </>
                      ) : (
                        <p className="line-clamp-2 text-sm text-white/65">{h.tagline}</p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom control pill — exact reference pattern */}
            {hotel && (
              <div className="mx-auto mt-2 flex max-w-xl flex-col items-center gap-3">
                <div className="flex w-full items-center gap-3 rounded-full border border-white/25 bg-white/10 px-3 py-2.5 shadow-[0_16px_50px_rgba(0,0,0,0.35)] backdrop-blur-2xl md:px-4">
                  <button
                    type="button"
                    aria-label="Previous hotel"
                    onClick={() => go(-1)}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/25 text-white transition hover:bg-[#ff6a1a]"
                  >
                    ←
                  </button>
                  <img
                    src={bgImage}
                    alt=""
                    className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-white/30"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-white">{hotel.name}</p>
                    <p className="truncate text-[0.7rem] text-white/55">{hotel.tagline}</p>
                  </div>
                  <Link
                    href={`/hotel/${hotel.slug}`}
                    className="hidden shrink-0 rounded-full bg-[#ff6a1a] px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-white sm:inline-flex"
                  >
                    Open
                  </Link>
                  <button
                    type="button"
                    aria-label="Next hotel"
                    onClick={() => go(1)}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/25 text-white transition hover:bg-[#ff6a1a]"
                  >
                    →
                  </button>
                </div>
                <div className="flex gap-2">
                  {hotels.map((h, i) => (
                    <button
                      key={h.slug}
                      type="button"
                      aria-label={`Show ${h.name}`}
                      onClick={() => setActive(i)}
                      className={`h-1.5 rounded-full transition-all ${
                        i === active ? "w-6 bg-white" : "w-1.5 bg-white/35 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Udaipur panel — right side */}
          <aside className="relative z-20 mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end">
            <div className="rounded-[1.75rem] border border-white/25 bg-white/10 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.4)] backdrop-blur-2xl md:p-7">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-[#ff6a1a]">
                {destination.region === "domestic" ? "Domestic destination" : "International destination"}
              </p>
              <h1 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">
                {destination.name}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-white/75 md:text-base">{destination.tagline}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {destination.experience.split("·").map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/25 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-white"
                  >
                    <span className="text-[#ff6a1a]">★</span>
                    {tag.trim()}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-xs text-white/50">Best season · {destination.bestTime}</p>
              <div className="mt-6 flex flex-col gap-2">
                <Link
                  href="#hotels-grid"
                  className="inline-flex justify-center rounded-full bg-[#ff6a1a] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_0_24px_rgba(255,106,26,0.35)] transition hover:bg-[#e8550c]"
                >
                  Browse hotels
                </Link>
                <Link
                  href="/membership"
                  className="inline-flex justify-center rounded-full border border-white/25 px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:border-[#ff6a1a] hover:text-[#ff6a1a]"
                >
                  Membership
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
