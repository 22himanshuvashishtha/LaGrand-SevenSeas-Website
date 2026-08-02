import Link from "next/link";
import {
  SITE_EMAIL,
  SITE_LOGO_FULL,
  SITE_NAME,
  SITE_PHONE,
  SITE_PHONE_RAW,
} from "@/lib/constants";

const QUICK_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/destinations", label: "Domestic" },
  { href: "/destinations/singapore", label: "International" },
  { href: "/contact", label: "Contact Us" },
];

const PAYMENTS = [
  { name: "Visa", color: "#1A1F71" },
  { name: "Stripe", color: "#635BFF" },
  { name: "PayPal", color: "#003087" },
  { name: "Woo", color: "#7F54B3" },
  { name: "Skrill", color: "#862165" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden text-white">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=2000&q=80"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/78" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/45" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-4 lg:gap-8">
        <div>
          <img src={SITE_LOGO_FULL} alt={SITE_NAME} className="h-14 w-auto object-contain" />
          <h3 className="mt-6 text-2xl font-bold leading-snug text-white md:text-[1.65rem]">
            Want To Take Membership?
          </h3>
          <Link
            href="/membership"
            className="mt-5 inline-flex rounded-md bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-400"
          >
            Book Membership
          </Link>
        </div>

        <div>
          <h4 className="text-lg font-bold text-white">Quick Link</h4>
          <ul className="mt-4 space-y-2.5">
            {QUICK_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="text-sm text-white/80 transition hover:text-amber-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-5">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-amber-400">
              <PhoneIcon /> More Inquiry
            </p>
            <a href={`tel:${SITE_PHONE_RAW}`} className="mt-1 block text-white/90 hover:text-amber-300">
              {SITE_PHONE.replace(/\s/g, "")}
            </a>
          </div>
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-amber-400">
              <MailIcon /> Send Mail
            </p>
            <a href={`mailto:${SITE_EMAIL}`} className="mt-1 block break-all text-white/90 hover:text-amber-300">
              {SITE_EMAIL}
            </a>
          </div>
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-amber-400">
              <PinIcon /> Address
            </p>
            <p className="mt-1 text-sm leading-relaxed text-white/80">
              Office No - 5, D - 29 Sector - 3 Noida Uttar Pradesh
            </p>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold text-white">We Are Here</h4>
          <p className="mt-4 text-sm leading-relaxed text-white/75">
            At La Grand Seven Seas Holidays, we are a dedicated team of seasoned professionals driven
            by a deep passion for hospitality and delivering exceptional travel experiences.
          </p>
          <p className="mt-6 text-sm font-semibold text-white">Payment Partner</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {PAYMENTS.map((p) => (
              <span
                key={p.name}
                className="rounded px-2.5 py-1 text-[0.7rem] font-bold text-white"
                style={{ background: p.color }}
              >
                {p.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/15 bg-black/50 px-5 py-4 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-xs text-white/55 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            {["f", "𝕏", "in", "ig"].map((s) => (
              <span
                key={s}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/25 text-[0.65rem] text-white/70"
              >
                {s}
              </span>
            ))}
          </div>
          <p>
            @Copyright {new Date().getFullYear()} {SITE_NAME}
          </p>
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            <Link href="/terms" className="hover:text-white">
              Terms & Condition
            </Link>
            <span>·</span>
            <Link href="/privacy" className="hover:text-white">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link href="/refund" className="hover:text-white">
              Refund Policy
            </Link>
          </div>
          <p className="text-white/70">Lagrand seven seas holidays Pvt.Ltd</p>
        </div>
      </div>
    </footer>
  );
}

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1L6.6 10.8z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M2 6.5A2.5 2.5 0 014.5 4h15A2.5 2.5 0 0122 6.5v11a2.5 2.5 0 01-2.5 2.5h-15A2.5 2.5 0 012 17.5v-11zm2.2-.3l7.3 5.1a.9.9 0 001 0l7.3-5.1H4.2zm15.6 1.8l-6.9 4.8a2.6 2.6 0 01-3 0L3.2 8v9.5c0 .7.6 1.3 1.3 1.3h15c.7 0 1.3-.6 1.3-1.3V8z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2a7 7 0 00-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6a2.5 2.5 0 010 5.5z" />
    </svg>
  );
}
