import { createClient, OAuthStrategy } from "@wix/sdk";
import { forms, submissions } from "@wix/forms";
import { items } from "@wix/data";
import { plans } from "@wix/pricing-plans";

/** Public OAuth client id (= appId in wix.config.json) — safe for the browser. */
export const WIX_CLIENT_ID =
  process.env.NEXT_PUBLIC_WIX_CLIENT_ID ?? "8840d32c-b9af-4706-8413-672fa977ebd8";

/** Seeded Membership Enquiry form id */
export const WIX_ENQUIRY_FORM_ID =
  process.env.NEXT_PUBLIC_WIX_ENQUIRY_FORM_ID ?? "98b6f584-d0ef-44c7-a688-2e1c7378e778";

export const WIX_DESTINATIONS_COLLECTION = "destinations";

export function getWixClient() {
  return createClient({
    modules: { forms, submissions, items, plans },
    auth: OAuthStrategy({ clientId: WIX_CLIENT_ID }),
  });
}
