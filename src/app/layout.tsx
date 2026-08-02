import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import FloatingActions from "@/components/FloatingActions";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import {
  SITE_DOMAIN,
  SITE_EMAIL,
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_PHONE,
  SITE_TAGLINE,
} from "@/lib/constants";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} — Premium Holiday Memberships`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_TAGLINE,
  metadataBase: new URL(`https://${SITE_DOMAIN}`),
  alternates: { canonical: "/" },
  keywords: [
    "La Grand Seven Seas Holidays",
    "holiday membership",
    "vacation club India",
    "domestic tours",
    "international holidays",
  ],
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "en_IN",
    url: `https://${SITE_DOMAIN}`,
    title: `${SITE_NAME} — Premium Holiday Memberships`,
    description: SITE_TAGLINE,
    images: [{ url: SITE_OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_TAGLINE,
    images: [SITE_OG_IMAGE],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${playfair.variable} flex min-h-screen flex-col antialiased`} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TravelAgency",
              name: SITE_NAME,
              url: `https://${SITE_DOMAIN}`,
              email: SITE_EMAIL,
              telephone: SITE_PHONE,
              description: SITE_TAGLINE,
              address: {
                "@type": "PostalAddress",
                streetAddress: "Office No. 5, D-29, Sector-3",
                addressLocality: "Noida",
                addressRegion: "Uttar Pradesh",
                addressCountry: "IN",
              },
            }),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
