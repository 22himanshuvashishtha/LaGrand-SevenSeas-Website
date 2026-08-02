import Link from "next/link";
import CloudIntro from "@/components/CloudIntro";
import CustomerSatisfaction from "@/components/CustomerSatisfaction";
import DestinationCarousel from "@/components/DestinationCarousel";
import FaqAccordion from "@/components/FaqAccordion";
import GlobeSection from "@/components/GlobeSection";
import MembershipEnquiry from "@/components/MembershipEnquiry";
import MembershipPlans from "@/components/MembershipPlans";
import StatsStrip from "@/components/StatsStrip";
import TripFinder from "@/components/TripFinder";
import {
  BENEFITS,
  DESTINATIONS,
  FAQS,
  SITE_NAME,
} from "@/lib/constants";

export default function HomePage() {
  return (
    <CloudIntro>
      <DestinationCarousel destinations={DESTINATIONS} />

      <TripFinder />

      <StatsStrip />

      <section className="relative overflow-hidden bg-void px-5 py-20 md:px-8 md:py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-orange/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
                Destinations
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-5xl">
                Get inspired
              </h2>
              <p className="mt-3 max-w-lg text-white/55">
                Domestic escapes and international getaways — curated for members who want more horizon, less hassle.
              </p>
            </div>
            <Link
              href="/destinations"
              className="text-sm font-medium uppercase tracking-[0.14em] text-white/70 transition hover:text-orange"
            >
              View all →
            </Link>
          </div>

          {/* Asymmetric bento layout */}
          <div className="mt-12 grid auto-rows-[180px] gap-4 sm:auto-rows-[220px] sm:grid-cols-2 lg:auto-rows-[240px] lg:grid-cols-12">
            {DESTINATIONS.slice(0, 6).map((place, i) => {
              const layouts = [
                "lg:col-span-7 lg:row-span-2",
                "lg:col-span-5 lg:row-span-1",
                "lg:col-span-5 lg:row-span-1",
                "lg:col-span-4 lg:row-span-1",
                "lg:col-span-4 lg:row-span-1",
                "lg:col-span-4 lg:row-span-1",
              ];
              const isFeatured = i === 0;

              return (
                <Link
                  key={place.slug}
                  href={`/destinations/${place.slug}`}
                  className={`group relative overflow-hidden rounded-xl border border-white/10 ${layouts[i]}`}
                >
                  <img
                    src={place.image}
                    alt={place.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent opacity-90 transition group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-orange/0 transition duration-500 group-hover:bg-orange/10" />

                  <div
                    className={`absolute inset-x-0 bottom-0 p-5 md:p-6 ${
                      isFeatured ? "md:p-8" : ""
                    }`}
                  >
                    <p className="text-[0.65rem] uppercase tracking-[0.18em] text-orange/90">
                      {place.tag.replace("#", "").replace("_", " · ")}
                    </p>
                    <h3
                      className={`mt-1 font-bold uppercase tracking-wide text-white ${
                        isFeatured ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"
                      }`}
                    >
                      {place.name}
                    </h3>
                    <p
                      className={`mt-1 text-white/70 ${
                        isFeatured ? "max-w-md text-base" : "text-sm"
                      }`}
                    >
                      {place.tagline}
                    </p>
                    <span className="mt-3 inline-flex translate-y-2 items-center text-xs font-semibold uppercase tracking-[0.16em] text-orange opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      Explore →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <MembershipPlans />

      <CustomerSatisfaction />

      <GlobeSection />

      <section className="relative overflow-hidden bg-void px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">Trip types</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-white md:text-5xl">
            Why travellers choose us
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((b) => (
              <div key={b.title} className="border-t border-white/10 pt-6">
                <h3 className="text-lg font-semibold text-white">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-panel px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">Start planning</p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
              Tell us where you want to go
            </h2>
            <p className="mt-4 text-white/55">
              Share a few details and our team will recommend the right membership for you.
            </p>
            <div className="mt-8">
              <MembershipEnquiry />
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">FAQ</p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">Quick answers</h2>
            <div className="mt-8">
              <FaqAccordion items={FAQS} />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-black px-5 py-16 text-center md:px-8">
        <p className="text-3xl font-bold text-white md:text-4xl">Ready for your next voyage?</p>
        <p className="mx-auto mt-3 max-w-lg text-white/55">
          Join {SITE_NAME} and turn every holiday into a story worth remembering.
        </p>
        <Link
          href="/contact"
          className="mt-8 inline-flex rounded-full bg-orange px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-orange-deep"
        >
          Talk to an expert
        </Link>
      </section>
    </CloudIntro>
  );
}
