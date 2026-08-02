import type { Metadata } from "next";
import PageHero, { TextCta } from "@/components/PageHero";
import { BENEFITS, SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Benefits",
  description: `Why choose ${SITE_NAME} — flexibility, personalization, and lasting membership value.`,
};

const EXTRA = [
  {
    title: "Divide your holiday weeks",
    text: "Use your membership across the year — short weekend getaways or multiple mini-vacations.",
  },
  {
    title: "Expert guidance, always",
    text: "Our travel experts understand your preferences and recommend options that fit your budget.",
  },
  {
    title: "Transfer & legacy options",
    text: "Transfer or will your package to a nominee — privileges that can live on with family.",
  },
  {
    title: "Stress-free from start to finish",
    text: "Thoughtful planning from first consultation to the final day of your trip.",
  },
];

export default function BenefitsPage() {
  return (
    <>
      <PageHero
        eyebrow="Member advantages"
        title="Why choose La Grand Seven Seas?"
        subtitle="Explore the world with ease — personalized recommendations, flexible plans, and hospitality that feels human."
        image="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="bg-void px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-2">
            {BENEFITS.map((b, i) => (
              <div key={b.title} className="border-t border-white/10 pt-8">
                <p className="text-5xl font-bold text-white/20">0{i + 1}</p>
                <h2 className="mt-4 text-3xl font-bold text-white">{b.title}</h2>
                <p className="mt-3 max-w-md text-white/55">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-panel px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">Built into every plan</p>
          <h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-white">
            Freedom that makes membership worthwhile
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {EXTRA.map((item) => (
              <div key={item.title} className="rounded-md border border-white/10 bg-black/40 px-6 py-8">
                <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TextCta
        title="Make every holiday your best one yet"
        text={`Join ${SITE_NAME} and travel with comfort, clarity, and care.`}
        href="/contact"
        label="Contact us"
      />
    </>
  );
}
