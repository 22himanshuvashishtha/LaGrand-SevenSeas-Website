import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";
import { SITE_EMAIL, SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_NAME}.`,
};

export default function TermsPage() {
  return (
    <StaticPage label="Legal" title="Terms of Service">
      <p className="text-sm">Last updated: July 2026</p>
      <p>
        By accessing the {SITE_NAME} website, you agree to these Terms of Service. Membership
        contracts, resort access rules, and AMC obligations are governed by your signed membership
        agreement.
      </p>
      <h2>Website use</h2>
      <p>
        Content on this site is for general information about our holiday club, destinations, and
        membership plans. Prices and availability may change; final terms are confirmed in writing
        by our team.
      </p>
      <h2>Membership enquiries</h2>
      <p>
        Submitting an enquiry does not create a membership. A membership begins only after plan
        selection, documentation, and payment as per company policy.
      </p>
      <h2>Limitation of liability</h2>
      <p>
        While we strive for accuracy, we are not liable for decisions made solely on website
        content. Travel involves third-party hotels and carriers whose terms also apply.
      </p>
      <h2>Contact</h2>
      <p>
        For questions, email{" "}
        <a href={`mailto:${SITE_EMAIL}`} className="text-sea-teal underline">
          {SITE_EMAIL}
        </a>
        .
      </p>
    </StaticPage>
  );
}
