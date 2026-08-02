"use client";

import createGlobe from "cobe";
import { useEffect, useRef } from "react";
import { GLOBE_MARKERS, GLOBE_STATS } from "@/lib/constants";

export default function GlobeSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ dragging: false, lastX: 0, lastY: 0 });
  const phiRef = useRef(2.4);
  const thetaRef = useRef(0.28);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let width = 0;
    let raf = 0;

    const onResize = () => {
      width = canvas.offsetWidth;
    };
    onResize();
    window.addEventListener("resize", onResize);

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width,
      height: width,
      phi: phiRef.current,
      theta: thetaRef.current,
      dark: 1,
      diffuse: 1.25,
      mapSamples: 20000,
      mapBrightness: 6.5,
      baseColor: [0.1, 0.12, 0.16],
      markerColor: [1, 0.42, 0.1],
      glowColor: [0.28, 0.36, 0.62],
      markerElevation: 0.04,
      scale: 1.05,
      markers: GLOBE_MARKERS.map((m) => ({
        location: m.location,
        size: m.size,
        id: m.name.toLowerCase().replace(/\s+/g, "-"),
      })),
      arcs: [
        { from: [28.6139, 77.209], to: [25.2048, 55.2708], color: [1, 0.45, 0.15] },
        { from: [28.6139, 77.209], to: [1.3521, 103.8198], color: [1, 0.5, 0.2] },
        { from: [25.2048, 55.2708], to: [3.139, 101.6869], color: [1, 0.55, 0.25] },
      ],
      arcColor: [1, 0.45, 0.18],
      arcWidth: 0.6,
      arcHeight: 0.28,
    });

    const loop = () => {
      if (!pointerRef.current.dragging) {
        phiRef.current += 0.0009;
      }
      globe.update({
        phi: phiRef.current,
        theta: thetaRef.current,
        width,
        height: width,
      });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onPointerDown = (e: PointerEvent) => {
      pointerRef.current.dragging = true;
      pointerRef.current.lastX = e.clientX;
      pointerRef.current.lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    };
    const onPointerUp = (e: PointerEvent) => {
      pointerRef.current.dragging = false;
      canvas.releasePointerCapture(e.pointerId);
      canvas.style.cursor = "grab";
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!pointerRef.current.dragging) return;
      const dx = e.clientX - pointerRef.current.lastX;
      const dy = e.clientY - pointerRef.current.lastY;
      pointerRef.current.lastX = e.clientX;
      pointerRef.current.lastY = e.clientY;
      phiRef.current += dx / 180;
      thetaRef.current = Math.max(-0.55, Math.min(0.85, thetaRef.current + dy / 280));
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerUp);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.style.cursor = "grab";

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerUp);
      canvas.removeEventListener("pointermove", onPointerMove);
      globe.destroy();
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#07080b] px-5 py-20 md:px-8 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange/40 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl">
        <div className="text-center">
          <div className="mx-auto mb-3 h-px w-10 bg-orange" />
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-orange">
            Connecting the world
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-5xl">
            Branches Across The{" "}
            <span className="italic text-orange">Globe</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/55 md:text-base">
            Drag to explore. Every orange pin is a La Grand Seven Seas destination — spin the globe
            and watch locations come into view.
          </p>
        </div>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1fr_minmax(280px,440px)_1fr]">
          <div className="hidden space-y-4 lg:block">
            {GLOBE_STATS.slice(0, 3).map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[440px]">
            <div className="pointer-events-none absolute inset-4 rounded-full border border-orange/15" />
            <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-orange/8 via-transparent to-blue-500/5" />
            <canvas
              ref={canvasRef}
              className="relative z-10 h-full w-full touch-none"
              aria-label="Interactive 3D globe of destinations"
            />
            <p className="mt-2 text-center text-[0.7rem] uppercase tracking-[0.18em] text-white/40">
              Drag to rotate · Auto-spinning
            </p>
          </div>

          <div className="hidden space-y-4 lg:block">
            {GLOBE_STATS.slice(3).map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                Destinations marked
              </p>
              <p className="mt-2 text-3xl font-bold text-white">{GLOBE_MARKERS.length}+</p>
              <p className="mt-1 text-sm text-white/50">Domestic & international pins on the globe</p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:hidden">
          {GLOBE_STATS.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {GLOBE_MARKERS.map((m) => (
            <span
              key={m.name}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/70"
            >
              <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-orange" />
              {m.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCard({
  value,
  label,
  text,
}: {
  value: string;
  label: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.25)] backdrop-blur-md transition hover:border-orange/35">
      <p className="text-2xl font-bold text-orange md:text-3xl">{value}</p>
      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-white">{label}</p>
      <p className="mt-2 text-sm text-white/50">{text}</p>
    </div>
  );
}
