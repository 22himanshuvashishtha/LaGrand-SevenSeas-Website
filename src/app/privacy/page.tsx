import type { Metadata } from "next";
import StaticPage from "@/components/StaticPage";
import { SITE_EMAIL, SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_NAME}.`,
};

export default function PrivacyPage() {
  return (
    <StaticPage label="Legal" title="Privacy Policy">
      <p className="text-sm">Last updated: July 2026</p>
      <p>
        {SITE_NAME} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) respects your privacy.
        This Privacy Policy explains how we collect, use, and protect information when you visit
        our website or enquire about membership.
      </p>
      <h2>Information we collect</h2>
      <p>
        We may collect information you provide directly (such as name, phone, email, and travel
        preferences when you submit an enquiry) and technical data automatically when you use our
        site, including browser type, device information, and pages visited.
      </p>
      <h2>How we use information</h2>
      <ul>
        <li>To respond to membership and travel enquiries</li>
        <li>To operate and improve our website</li>
        <li>To analyze traffic and usage patterns</li>
        <li>To comply with legal obligations</li>
      </ul>
      <h2>Data sharing</h2>
      <p>
        We do not sell your personal information. We may share data with service providers who help
        us operate the site, or when required by law.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about this policy? Email{" "}
        <a href={`mailto:${SITE_EMAIL}`} className="text-sea-teal underline">
          {SITE_EMAIL}
        </a>
        .
      </p>
    </StaticPage>
  );
}
