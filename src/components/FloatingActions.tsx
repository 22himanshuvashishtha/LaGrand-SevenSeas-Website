"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function FloatingActions() {
  const pathname = usePathname();
  const [showTop, setShowTop] = useState(false);
  const onMembership = pathname.startsWith("/membership");

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex items-end justify-between gap-3 p-4 md:p-6">
      {!onMembership && (
        <Link
          href="/membership"
          className="membership-float pointer-events-auto group relative inline-flex max-w-[calc(100vw-5.5rem)] items-center gap-3 overflow-hidden rounded-2xl border border-orange/35 bg-[linear-gradient(135deg,rgba(22,14,8,0.94),rgba(12,12,14,0.92))] px-3.5 py-3 text-white shadow-[0_18px_50px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,106,26,0.12)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:border-orange/70 hover:shadow-[0_22px_55px_rgba(255,106,26,0.35)] md:gap-3.5 md:px-4 md:py-3.5"
          aria-label="Apply for Membership"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(120% 90% at 0% 50%, rgba(255,106,26,0.32), transparent 58%)",
            }}
          />
          <span
            aria-hidden
            className="membership-float-shine pointer-events-none absolute -left-1/3 top-0 h-full w-1/3 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/20 to-transparent"
          />

          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange to-orange-deep text-white shadow-[0_8px_22px_rgba(255,106,26,0.5)] transition duration-300 group-hover:scale-105">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M12 3.5c.4 2.8 1.8 4.2 4.5 4.5-2.7.3-4.1 1.7-4.5 4.5-.4-2.8-1.8-4.2-4.5-4.5 2.7-.3 4.1-1.7 4.5-4.5Z"
                fill="currentColor"
              />
              <path
                d="M18.5 14c.25 1.5.95 2.2 2.5 2.5-1.55.3-2.25 1-2.5 2.5-.25-1.5-.95-2.2-2.5-2.5 1.55-.3 2.25-1 2.5-2.5Z"
                fill="currentColor"
                opacity="0.85"
              />
              <path
                d="M7 15.2c.2 1.2.75 1.75 2 2-1.25.25-1.8.8-2 2-.2-1.2-.75-1.75-2-2 1.25-.25 1.8-.8 2-2Z"
                fill="currentColor"
                opacity="0.7"
              />
            </svg>
          </span>

          <span className="relative min-w-0 text-left">
            <span className="block text-[0.62rem] font-medium uppercase tracking-[0.22em] text-orange">
              Membership
            </span>
            <span className="mt-0.5 block truncate text-sm font-semibold tracking-wide text-white md:text-[0.95rem]">
              Apply for Membership
            </span>
          </span>

          <span
            aria-hidden
            className="relative ml-1 hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-orange/30 bg-orange/15 text-orange transition duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-white sm:inline-flex"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </Link>
      )}

      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`pointer-events-auto ml-auto inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-black/45 text-white shadow-[0_10px_28px_rgba(0,0,0,0.35)] backdrop-blur-md transition duration-500 hover:border-orange/60 hover:text-orange ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}
