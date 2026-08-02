import type { Metadata } from "next";
import MembershipEnquiry from "@/components/MembershipEnquiry";
import PageHero from "@/components/PageHero";
import {
  SITE_ADDRESS,
  SITE_EMAIL,
  SITE_HOURS,
  SITE_NAME,
  SITE_PHONE,
  SITE_PHONE_RAW,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Reach ${SITE_NAME} in Noida — phone, email, and membership enquiries.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Reach us anytime"
        title="Let's plan your next escape"
        subtitle="Premium service and prices that fit your budget — our team is ready to help."
        image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="bg-void px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">Contact details</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight text-white">We&apos;re here in Noida</h2>
            <dl className="mt-10 space-y-8">
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-white/45">Phone</dt>
                <dd className="mt-2">
                  <a href={`tel:${SITE_PHONE_RAW}`} className="text-2xl font-bold text-white transition hover:text-orange">
                    {SITE_PHONE}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-white/45">Email</dt>
                <dd className="mt-2">
                  <a href={`mailto:${SITE_EMAIL}`} className="text-lg text-white transition hover:text-orange">
                    {SITE_EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-white/45">Location</dt>
                <dd className="mt-2 max-w-xs text-white/70">{SITE_ADDRESS}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.16em] text-white/45">Opening hours</dt>
                <dd className="mt-2 text-white/70">{SITE_HOURS}</dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-3">
            <MembershipEnquiry />
          </div>
        </div>
      </section>
    </>
  );
}
