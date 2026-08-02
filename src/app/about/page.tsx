import type { Metadata } from "next";
import PageHero, { TextCta } from "@/components/PageHero";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${SITE_NAME} — mission, vision, and our promise to travellers.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="A holiday club built around comfort and care"
        subtitle={SITE_TAGLINE}
        image="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="bg-void px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">Mission & vision</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-white">
              Every journey begins with comfort
            </h2>
          </div>
          <div className="space-y-6 text-base leading-relaxed text-white/60">
            <p>
              Welcome to {SITE_NAME} — where every journey begins with comfort and ends with
              unforgettable memories. Our mission is to create a warm, welcoming travel experience
              where every member feels valued and cared for.
            </p>
            <p>
              We focus on personalized service, attention to detail, and genuine hospitality to make
              your holidays truly special. Our vision is to be the preferred choice for families and
              travellers seeking a perfect blend of luxury, convenience, and heartfelt service.
            </p>
            <p>
              We continuously strive to enhance our offerings, introduce innovative travel
              experiences, and set new benchmarks in the holiday and hospitality industry.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-panel px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-3">
            {[
              {
                title: "Member-first care",
                text: "From the first consultation to the final day of your trip, we stay by your side.",
              },
              {
                title: "Curated resorts",
                text: "Domestic hill stations and international city escapes — chosen for comfort and character.",
              },
              {
                title: "25-year promise",
                text: "Long-term membership plans designed so you holiday when life allows.",
              },
            ].map((item) => (
              <div key={item.title} className="border-t border-white/10 pt-6">
                <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TextCta
        title="Ready to join the club?"
        text="Explore membership tiers built for monsoon weekdays, festival peaks, and everything between."
        href="/membership"
        label="View membership plans"
      />
    </>
  );
}
