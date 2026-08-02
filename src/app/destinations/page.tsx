import type { Metadata } from "next";
import Link from "next/link";
import PageHero, { TextCta } from "@/components/PageHero";
import { DESTINATIONS, SITE_NAME } from "@/lib/constants";
import { getHotelsByDestination } from "@/lib/hotels";

export const metadata: Metadata = {
  title: "Destinations",
  description: `Domestic and international holiday destinations with ${SITE_NAME}.`,
};

export default function DestinationsPage() {
  const domestic = DESTINATIONS.filter((d) => d.region === "domestic");
  const international = DESTINATIONS.filter((d) => d.region === "international");

  return (
    <>
      <PageHero
        eyebrow="Where we take you"
        title="Destinations worth the voyage"
        subtitle="Member stays spanning hill stations, heritage cities, and international escapes."
        image="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="bg-void px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">India</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">
            Domestic destinations
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {domestic.map((place) => {
              const hotelCount = getHotelsByDestination(place.slug).length;
              return (
                <Link
                  key={place.slug}
                  id={place.slug}
                  href={`/destinations/${place.slug}`}
                  className="group scroll-mt-28"
                >
                  <div className="aspect-[3/4] overflow-hidden rounded-md">
                    <img
                      src={place.image}
                      alt={place.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <p className="mt-4 text-[0.65rem] uppercase tracking-[0.16em] text-white/45">
                    {place.tag}
                  </p>
                  <h3 className="mt-1 text-2xl font-bold uppercase tracking-wide text-white transition group-hover:text-orange">
                    {place.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{place.blurb}</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                    {hotelCount > 0 ? `${hotelCount} hotels · Explore →` : "Explore →"}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-panel px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">Abroad</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-white md:text-5xl">
            International destinations
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {international.map((place) => (
              <Link
                key={place.slug}
                id={place.slug}
                href={`/destinations/${place.slug}`}
                className="group scroll-mt-28"
              >
                <div className="aspect-[16/11] overflow-hidden rounded-md">
                  <img
                    src={place.image}
                    alt={place.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <p className="mt-4 text-[0.65rem] uppercase tracking-[0.16em] text-white/45">{place.tag}</p>
                <h3 className="mt-1 text-2xl font-bold uppercase tracking-wide text-white transition group-hover:text-orange">
                  {place.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{place.blurb}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                  Explore →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TextCta
        title="Find the plan that unlocks these places"
        text="Membership opens preferred access across our domestic and international network."
        href="/membership"
        label="See membership plans"
      />
    </>
  );
}
