import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";
import { SITE_EMAIL, SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: `Refund Policy for ${SITE_NAME}.`,
};

export default function RefundPage() {
  return (
    <StaticPage label="Legal" title="Refund Policy">
      <p className="text-sm">Last updated: July 2026</p>
      <p>
        Membership fees and annual maintenance charges are governed by your signed membership
        agreement with {SITE_NAME}. Refund eligibility, if any, depends on the plan terms and the
        stage of enrolment.
      </p>
      <h2>General policy</h2>
      <p>
        One-time membership fees are typically non-refundable once documentation and payment are
        completed, unless otherwise stated in writing by the company.
      </p>
      <h2>How to request a review</h2>
      <p>
        Email{" "}
        <a href={`mailto:${SITE_EMAIL}`} className="text-orange underline">
          {SITE_EMAIL}
        </a>{" "}
        with your membership details. Our team will respond with the applicable options under your
        agreement.
      </p>
    </StaticPage>
  );
}
