"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS, SITE_LOGO_FULL, SITE_NAME, SITE_SHORT } from "@/lib/constants";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-black/85 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link href="/" className="shrink-0">
          <img
            src={SITE_LOGO_FULL}
            alt={SITE_NAME}
            className="h-11 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)] md:h-14"
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-[0.72rem] font-medium uppercase tracking-[0.18em] transition ${
                  active ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute -bottom-1 left-0 h-px w-full bg-white" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/membership"
            suppressHydrationWarning
            className="rounded-full bg-orange px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white shadow-[0_8px_24px_rgba(255,106,26,0.35)] transition hover:bg-orange-deep"
          >
            Book Now
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="flex w-4 flex-col gap-1">
              <span className={`h-px w-full bg-white transition ${open ? "translate-y-[2.5px] rotate-45" : ""}`} />
              <span className={`h-px w-full bg-white transition ${open ? "opacity-0" : ""}`} />
              <span className={`h-px w-full bg-white transition ${open ? "-translate-y-[2.5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-black/95 px-5 py-6 lg:hidden">
          <p className="mb-4 text-xs uppercase tracking-[0.2em] text-white/45">{SITE_SHORT}</p>
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="text-lg uppercase tracking-[0.12em] text-white">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
