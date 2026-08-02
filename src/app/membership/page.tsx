import type { Metadata } from "next";
import MembershipEnquiry from "@/components/MembershipEnquiry";
import MembershipPlans from "@/components/MembershipPlans";
import PageHero from "@/components/PageHero";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Membership Plans",
  description: `Blue, White, Red & Purple 25-year holiday memberships from ${SITE_NAME}.`,
};

export default function MembershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Membership plans & privileges"
        title="Customize your holiday your way"
        subtitle="Flexible packages tailored to family size, destinations, and the seasons you love to travel."
        image="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1800&q=80"
      />

      <MembershipPlans />

      <section id="enquire" className="bg-panel px-5 py-20 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
              Membership subscription
            </p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-white">
              Choose your membership plan
            </h2>
            <p className="mt-4 text-white/55">
              Tell us which plan fits your travel rhythm. We&apos;ll walk you through benefits, AMC, and next steps.
            </p>
          </div>
          <MembershipEnquiry />
        </div>
      </section>
    </>
  );
}
