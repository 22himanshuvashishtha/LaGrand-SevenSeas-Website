"use client";

import Link from "next/link";
import DestinationExplorerHero from "@/components/DestinationExplorerHero";
import Reveal from "@/components/Reveal";
import type { DestinationDetail } from "@/lib/destination-details";
import type { Hotel } from "@/lib/hotels";

export default function DestinationExperience({
  destination,
  hotels,
}: {
  destination: DestinationDetail;
  hotels: Hotel[];
}) {
  return (
    <div className="bg-[#070708]">
      <DestinationExplorerHero destination={destination} hotels={hotels} />

      <section className="relative border-t border-white/10 bg-[#070708] px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff6a1a]">About</p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-5xl">Why {destination.name}</h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-white/65 md:text-lg">
              {destination.about.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delayMs={140}>
            <div className="rounded-3xl border border-white/15 bg-white/[0.04] p-7 shadow-[0_24px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff6a1a]">Quick facts</p>
              <ul className="mt-5 space-y-4 text-sm text-white/70">
                <li className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <span>Region</span>
                  <span className="font-semibold capitalize text-white">{destination.region}</span>
                </li>
                <li className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <span>Best time</span>
                  <span className="text-right font-semibold text-white">{destination.bestTime}</span>
                </li>
                <li className="flex justify-between gap-4 border-b border-white/10 pb-3">
                  <span>Vibe</span>
                  <span className="text-right font-semibold text-white">{destination.experience}</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span>Member hotels</span>
                  <span className="font-semibold text-[#ff6a1a]">{hotels.length || "Ask us"}</span>
                </li>
              </ul>
              <Link
                href="/membership"
                className="mt-7 inline-flex w-full justify-center rounded-full bg-[#ff6a1a] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_28px_rgba(255,106,26,0.35)] transition hover:bg-[#e8550c]"
              >
                Plan this trip
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {destination.attractions.length > 0 && (
        <section className="bg-[#101114] px-5 py-20 md:px-8 md:py-28">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff6a1a]">Must see</p>
              <h2 className="mt-3 text-3xl font-bold text-white md:text-5xl">Signature experiences</h2>
            </Reveal>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {destination.attractions.map((a, i) => (
                <Reveal key={a.name} delayMs={i * 90}>
                  <article className="group h-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition duration-500 hover:-translate-y-1 hover:border-[#ff6a1a]/45">
                    <span className="text-3xl font-bold text-[#ff6a1a]/35 transition group-hover:text-[#ff6a1a]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 text-xl font-semibold text-white">{a.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">{a.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="hotels-grid" className="scroll-mt-24 px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff6a1a]">Stay with us</p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-5xl">
              Hotels in {destination.name}
            </h2>
            <p className="mt-3 max-w-2xl text-white/55">
              Every card opens the full hotel page — rooms, facilities, gallery, and booking.
            </p>
          </Reveal>

          {hotels.length === 0 ? (
            <Reveal delayMs={100}>
              <div className="mt-12 rounded-2xl border border-dashed border-white/15 bg-white/[0.03] p-10 text-center">
                <p className="text-white/70">
                  Hotel partners for {destination.name} are curated with our membership team.
                </p>
                <Link href="/contact" className="mt-5 inline-flex text-sm font-semibold text-[#ff6a1a] hover:underline">
                  Ask for available stays →
                </Link>
              </div>
            </Reveal>
          ) : (
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {hotels.map((hotel, i) => (
                <Reveal key={hotel.slug} delayMs={i * 90}>
                  <Link
                    href={`/hotel/${hotel.slug}`}
                    className="group block overflow-hidden rounded-2xl border border-white/12 bg-white/[0.04] shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-md transition duration-500 hover:-translate-y-2 hover:border-[#ff6a1a]/50 hover:shadow-[0_28px_70px_rgba(255,106,26,0.22)]"
                  >
                    <div className="relative aspect-[16/11] overflow-hidden">
                      <img
                        src={hotel.gallery?.[0] || hotel.coverImage}
                        alt={hotel.name}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full bg-[#ff6a1a] px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-white shadow-[0_0_20px_rgba(255,106,26,0.45)]">
                        {"★".repeat(hotel.stars)}
                      </span>
                      <span className="absolute bottom-4 right-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#ff6a1a] opacity-0 transition group-hover:opacity-100">
                        View more →
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="text-xl font-bold text-white transition group-hover:text-[#ff6a1a]">
                        {hotel.name}
                      </h3>
                      <p className="mt-1 text-sm text-white/50">
                        {hotel.city}, {hotel.country}
                      </p>
                      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-white/60">{hotel.summary}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-white/10 bg-black px-5 py-16 text-center md:px-8">
        <Reveal>
          <h2 className="text-3xl font-bold text-white md:text-4xl">Ready for {destination.name}?</h2>
          <p className="mx-auto mt-3 max-w-lg text-white/55">
            Unlock preferred stays and planning support with a La Grand Seven Seas membership.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/membership"
              className="inline-flex rounded-full bg-[#ff6a1a] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_0_28px_rgba(255,106,26,0.4)] transition hover:bg-[#e8550c]"
            >
              Book membership
            </Link>
            <Link
              href="/destinations"
              className="inline-flex rounded-full border border-white/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:border-[#ff6a1a] hover:text-[#ff6a1a]"
            >
              All destinations
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
