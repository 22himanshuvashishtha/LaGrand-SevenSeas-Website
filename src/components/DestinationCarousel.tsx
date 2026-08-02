"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Destination } from "@/lib/constants";

type Props = {
  destinations: Destination[];
};

function wrapIndex(i: number, len: number) {
  return ((i % len) + len) % len;
}

export default function DestinationCarousel({ destinations }: Props) {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(0);
  const [ready, setReady] = useState(false);
  const [bgKey, setBgKey] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const sectionRef = useRef<HTMLElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  const len = destinations.length;
  const current = destinations[active];
  const previous = destinations[prev];

  const go = useCallback(
    (nextDir: -1 | 1) => {
      setActive((a) => {
        setPrev(a);
        return wrapIndex(a + nextDir, len);
      });
      setDir(nextDir);
      setBgKey((k) => k + 1);
    },
    [len],
  );

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !ready) return;

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      mouseRef.current = {
        x: Math.max(-1, Math.min(1, x)),
        y: Math.max(-1, Math.min(1, y)),
      };

      if (rafRef.current == null) {
        rafRef.current = window.requestAnimationFrame(() => {
          setMouse({ ...mouseRef.current });
          rafRef.current = null;
        });
      }
    };

    const onLeave = () => {
      mouseRef.current = { x: 0, y: 0 };
      setMouse({ x: 0, y: 0 });
    };

    section.addEventListener("mousemove", onMove);
    section.addEventListener("mouseleave", onLeave);
    return () => {
      section.removeEventListener("mousemove", onMove);
      section.removeEventListener("mouseleave", onLeave);
      if (rafRef.current != null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [ready]);

  const offsets = [-2, -1, 0, 1, 2];
  const parallaxX = mouse.x * 28;
  const parallaxY = mouse.y * 16;
  const tiltY = mouse.x * 8;
  const tiltX = -mouse.y * 6;

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-void"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={previous.image}
            alt=""
            className="h-full w-full scale-110 object-cover opacity-70 blur-md"
          />
        </div>
        <div
          key={bgKey}
          className={`absolute inset-0 ${dir === 1 ? "bg-enter-right" : "bg-enter-left"}`}
        >
          <img
            src={current.image}
            alt=""
            className="hero-bg-zoom h-full w-full object-cover opacity-75 blur-[6px]"
            style={{
              transform: `scale(1.1) translate(${mouse.x * -12}px, ${mouse.y * -8}px)`,
              transition: "transform 0.2s ease-out",
            }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/28 to-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(0,0,0,0.45)_100%)]" />
        <div key={`flash-${bgKey}`} className="bg-flash pointer-events-none absolute inset-0" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-center px-4 pb-16 pt-24 md:px-8">
        <div
          className="coverflow-stage relative mx-auto flex h-[62vh] max-h-[680px] min-h-[400px] w-full max-w-7xl items-center justify-center md:h-[68vh]"
          style={{
            transform: `rotateX(${tiltX * 0.35}deg) rotateY(${tiltY * 0.35}deg)`,
            transition: "transform 0.15s ease-out",
          }}
        >
          {offsets.map((offset) => {
            const index = wrapIndex(active + offset, len);
            const place = destinations[index];
            const isCenter = offset === 0;
            const abs = Math.abs(offset);

            const spacing = abs === 1 ? 245 : 400;
            const baseX = offset * spacing;
            const baseRotateY = offset * -38;
            const baseZ = isCenter ? 80 : abs === 1 ? -120 : -280;
            const scale = isCenter ? 1.05 : abs === 1 ? 0.82 : 0.68;
            const opacity = isCenter ? 1 : abs === 1 ? 0.88 : 0.55;
            const z = 50 - abs * 10;

            const depth = isCenter ? 1 : abs === 1 ? 0.55 : 0.3;
            const moveX = baseX + parallaxX * depth;
            const moveY = parallaxY * depth + (abs === 2 ? 18 : abs === 1 ? 8 : 0);
            const rotY = baseRotateY + tiltY * depth;
            const rotX = tiltX * depth;

            return (
              <Link
                key={`${place.slug}-${offset}`}
                href={`/destinations/${place.slug}`}
                aria-hidden={!isCenter}
                aria-current={isCenter ? "true" : undefined}
                aria-label={`Explore ${place.name} hotels and stays`}
                tabIndex={isCenter || abs === 1 ? 0 : -1}
                suppressHydrationWarning
                className={`coverflow-card group absolute h-[82%] w-[min(46vw,300px)] overflow-hidden rounded-2xl border shadow-[0_40px_90px_rgba(0,0,0,0.55)] outline-none transition-[box-shadow,border-color] duration-300 focus-visible:ring-2 focus-visible:ring-orange md:w-[320px] lg:w-[340px] ${
                  isCenter
                    ? "border-white/35 shadow-[0_45px_100px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.12)]"
                    : "border-white/10 hover:border-white/25"
                }`}
                style={{
                  transform: `translate3d(${moveX}px, ${moveY}px, ${baseZ}px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${scale})`,
                  opacity,
                  zIndex: z,
                  filter: isCenter ? "none" : "brightness(0.7)",
                  transition: isCenter
                    ? "transform 0.12s ease-out, opacity 0.45s ease, filter 0.45s ease, box-shadow 0.3s ease, border-color 0.3s ease"
                    : "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease, filter 0.45s ease, box-shadow 0.3s ease, border-color 0.3s ease",
                }}
              >
                <img
                  src={place.image}
                  alt={place.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  draggable={false}
                  style={
                    isCenter
                      ? {
                          transform: `scale(1.08) translate(${mouse.x * -10}px, ${mouse.y * -8}px)`,
                          transition: "transform 0.12s ease-out",
                        }
                      : undefined
                  }
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/25" />
                <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 bg-gradient-to-t from-orange/25 via-transparent to-transparent" />

                {isCenter ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
                    <span className="mb-4 rounded-full border border-white/20 bg-black/45 px-3.5 py-1.5 text-[0.65rem] font-medium tracking-wide text-white/90 shadow-lg backdrop-blur-md">
                      {place.tag}
                    </span>
                    <h1
                      key={place.slug}
                      className="caption-in text-[1.35rem] font-extrabold uppercase leading-tight tracking-wide text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.55)] sm:text-2xl md:text-[1.85rem]"
                    >
                      {place.name}
                      {place.region === "international" ? "" : " — India"}
                    </h1>
                    <span className="mt-3 h-px w-14 bg-gradient-to-r from-transparent via-white/80 to-transparent" />
                    <p className="mt-3 font-[family-name:var(--font-display)] text-sm font-medium italic text-white/90 md:text-[0.95rem]">
                      {place.tagline}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md transition group-hover:border-orange/50 group-hover:bg-orange/90">
                      View hotels
                      <span aria-hidden>→</span>
                    </span>
                  </div>
                ) : abs === 1 ? (
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="text-center text-sm font-semibold uppercase tracking-wide text-white/90 drop-shadow-md">
                      {place.name}
                    </p>
                    <p className="mt-1 text-center text-[0.65rem] uppercase tracking-[0.16em] text-white/55 opacity-0 transition group-hover:opacity-100">
                      Open destination
                    </p>
                  </div>
                ) : null}
              </Link>
            );
          })}

          <button
            type="button"
            tabIndex={ready ? 0 : -1}
            aria-label="Previous destination"
            suppressHydrationWarning
            onClick={(e) => {
              e.preventDefault();
              if (ready) go(-1);
            }}
            className="absolute left-0 top-1/2 z-[60] flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/40 text-xl text-white shadow-lg backdrop-blur-md transition hover:border-orange hover:bg-black/55 hover:text-orange md:-left-4 lg:-left-8"
          >
            ‹
          </button>
          <button
            type="button"
            tabIndex={ready ? 0 : -1}
            aria-label="Next destination"
            suppressHydrationWarning
            onClick={(e) => {
              e.preventDefault();
              if (ready) go(1);
            }}
            className="absolute right-0 top-1/2 z-[60] flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/40 text-xl text-white shadow-lg backdrop-blur-md transition hover:border-orange hover:bg-black/55 hover:text-orange md:-right-4 lg:-right-8"
          >
            ›
          </button>
        </div>

        <div className="mx-auto mt-8 flex flex-col items-center gap-4">
          <div className="flex gap-2" aria-hidden>
            {destinations.map((d, i) => (
              <button
                key={d.slug}
                type="button"
                aria-label={`Go to ${d.name}`}
                onClick={() => {
                  const delta = i - active;
                  if (delta === 0) return;
                  setPrev(active);
                  setActive(i);
                  setDir(delta > 0 ? 1 : -1);
                  setBgKey((k) => k + 1);
                }}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === active ? "w-6 bg-orange" : "w-1.5 bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
          <Link
            href={`/destinations/${current.slug}`}
            className="text-xs font-medium uppercase tracking-[0.2em] text-white/70 transition hover:text-orange"
          >
            Explore {current.name} →
          </Link>
        </div>
      </div>
    </section>
  );
}
