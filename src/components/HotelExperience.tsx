"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Reveal from "@/components/Reveal";
import type { Hotel } from "@/lib/hotels";

export default function HotelExperience({
  hotel,
  related,
}: {
  hotel: Hotel;
  related: Hotel[];
}) {
  const [activeImage, setActiveImage] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveImage((i) => (i + 1) % hotel.gallery.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [hotel.gallery.length]);

  return (
    <div className="bg-void">
      <section className="relative min-h-[70vh] overflow-hidden md:min-h-[82vh]">
        {hotel.gallery.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1.4s] ease-out ${
              i === activeImage ? "scale-100 opacity-100" : "scale-105 opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-void via-black/60 to-black/30" />

        <div className="relative mx-auto flex min-h-[70vh] max-w-7xl flex-col justify-end px-5 pb-14 pt-28 md:min-h-[82vh] md:px-8 md:pb-20">
          <nav
            className={`text-xs text-white/50 transition duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
          >
            <Link href="/" className="hover:text-orange">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href={`/destinations/${hotel.destinationSlug}`} className="hover:text-orange">
              {hotel.city}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white/80">{hotel.name}</span>
          </nav>
          <p
            className={`mt-5 text-xs font-semibold uppercase tracking-[0.24em] text-orange transition duration-700 ${
              ready ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
          >
            {hotel.city}, {hotel.country} · {"★".repeat(hotel.stars)} star
          </p>
          <h1
            className={`mt-3 max-w-4xl text-4xl font-bold tracking-tight text-white transition duration-1000 md:text-6xl ${
              ready ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
            {hotel.name}
          </h1>
          <p
            className={`mt-4 max-w-2xl text-lg text-white/70 transition duration-1000 ${
              ready ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            {hotel.tagline}
          </p>
          <div
            className={`mt-8 flex flex-wrap gap-3 transition duration-1000 ${
              ready ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
            }`}
            style={{ transitionDelay: "300ms" }}
          >
            <Link
              href="/membership#enquire"
              className="inline-flex rounded-full bg-orange px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-orange-deep"
            >
              Book your room
            </Link>
            <Link
              href={`/destinations/${hotel.destinationSlug}`}
              className="inline-flex rounded-full border border-white/25 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:border-orange hover:text-orange"
            >
              Back to {hotel.city}
            </Link>
          </div>

          <div className="mt-10 flex gap-2">
            {hotel.gallery.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Show image ${i + 1}`}
                onClick={() => setActiveImage(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === activeImage ? "w-10 bg-orange" : "w-3 bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-5">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">Overview</p>
              <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">About the hotel</h2>
            </Reveal>
            {hotel.description.map((p, i) => (
              <Reveal key={p.slice(0, 28)} delayMs={i * 80}>
                <p className="text-base leading-relaxed text-white/65 md:text-lg">{p}</p>
              </Reveal>
            ))}
            {hotel.roomsNote && (
              <Reveal delayMs={240}>
                <p className="rounded-2xl border border-orange/25 bg-orange/10 px-5 py-4 text-sm text-orange">
                  {hotel.roomsNote}
                </p>
              </Reveal>
            )}
          </div>

          <Reveal delayMs={120}>
            <div className="rounded-3xl border border-white/10 bg-panel p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-orange">Location</p>
              <p className="mt-3 text-2xl font-bold text-white">
                {hotel.city}, {hotel.country}
              </p>
              <p className="mt-2 text-sm text-white/55">{hotel.summary}</p>
              <Link
                href="/contact"
                className="mt-6 inline-flex text-sm font-semibold text-orange hover:underline"
              >
                Ask our team for maps & transfers →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-panel px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">Highlights</p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">Why members love it</h2>
          </Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {hotel.highlights.map((item, i) => (
              <Reveal key={item} delayMs={i * 70}>
                <div className="flex h-full items-start gap-3 rounded-2xl border border-white/10 bg-void/50 p-5 transition hover:border-orange/35">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange/15 text-sm font-bold text-orange">
                    ✓
                  </span>
                  <p className="text-sm leading-relaxed text-white/80 md:text-base">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">Amenities</p>
                <h2 className="mt-3 text-3xl font-bold text-white">In-room comforts</h2>
              </Reveal>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {hotel.amenities.map((a, i) => (
                  <Reveal key={a} delayMs={i * 40}>
                    <div className="rounded-xl border border-white/10 bg-panel px-4 py-3 text-sm text-white/75 transition hover:border-orange/30 hover:text-white">
                      {a}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
            <div>
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">Facilities</p>
                <h2 className="mt-3 text-3xl font-bold text-white">Hotel facilities</h2>
              </Reveal>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {hotel.facilities.map((f, i) => (
                  <Reveal key={f} delayMs={i * 40}>
                    <div className="rounded-xl border border-white/10 bg-panel px-4 py-3 text-sm text-white/75 transition hover:border-orange/30 hover:text-white">
                      {f}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-panel px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">Gallery</p>
            <h2 className="mt-3 text-3xl font-bold text-white">View more images</h2>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hotel.gallery.map((src, i) => (
              <Reveal key={src} delayMs={i * 80}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveImage(i);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="group relative aspect-[4/3] overflow-hidden rounded-2xl"
                >
                  <img
                    src={src}
                    alt={`${hotel.name} gallery ${i + 1}`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/25" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">More in {hotel.city}</p>
              <h2 className="mt-3 text-3xl font-bold text-white">Related hotels</h2>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {related.map((h, i) => (
                <Reveal key={h.slug} delayMs={i * 90}>
                  <Link
                    href={`/hotel/${h.slug}`}
                    className="group block overflow-hidden rounded-2xl border border-white/10 bg-panel transition hover:-translate-y-1.5 hover:border-orange/40"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={h.coverImage}
                        alt={h.name}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-white">{h.name}</h3>
                      <p className="mt-1 text-sm text-white/50">{h.tagline}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-white/10 bg-black px-5 py-16 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-bold text-white">Book your perfect room</h2>
            <p className="mt-2 max-w-xl text-white/55">
              Reserve in advance through membership for a smooth, stress-free stay with guaranteed comfort.
            </p>
          </div>
          <Link
            href="/membership#enquire"
            className="inline-flex rounded-full bg-orange px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:bg-orange-deep"
          >
            Enquire now
          </Link>
        </div>
      </section>
    </div>
  );
}
