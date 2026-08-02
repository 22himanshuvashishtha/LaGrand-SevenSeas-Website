"use client";

import { FormEvent, useMemo, useState } from "react";
import { DESTINATIONS } from "@/lib/constants";

const RESORTS = [
  "Lakeview Residency",
  "Palace Heritage Stay",
  "Hillcrest Retreat",
  "Ocean Pearl Resort",
  "Seven Seas Club Stay",
];

const TRAVELERS = [
  "1 Traveler",
  "2 Travelers",
  "3 Travelers",
  "4 Travelers",
  "5 Travelers",
  "6+ Travelers",
];

export default function TripFinder() {
  const [type, setType] = useState<"domestic" | "international" | "">("");
  const [location, setLocation] = useState("");
  const [resort, setResort] = useState("");
  const [travelers, setTravelers] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const locations = useMemo(() => {
    if (!type) return [];
    return DESTINATIONS.filter((d) => d.region === type);
  }, [type]);

  function onTypeChange(value: string) {
    setType(value as "domestic" | "international" | "");
    setLocation("");
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const fieldClass =
    "mt-1.5 w-full border-0 border-b border-neutral-200 bg-transparent pb-2 text-sm text-neutral-800 outline-none focus:border-amber-500";

  return (
    <section className="relative z-20 -mt-10 px-4 md:-mt-14 md:px-8">
      <div className="mx-auto max-w-6xl rounded-2xl bg-white px-5 py-7 shadow-[0_24px_80px_rgba(0,0,0,0.35)] md:px-8 md:py-8">
        <h2 className="text-center text-lg font-bold uppercase tracking-[0.08em] text-neutral-800 md:text-xl">
          Find Your <span className="text-amber-500">Perfect Trip</span>
        </h2>

        {submitted ? (
          <p className="mt-6 text-center text-sm text-neutral-600">
            Got it — we&apos;ll match resorts for{" "}
            <strong>{location || "your destination"}</strong>
            {travelers ? ` · ${travelers}` : ""}. Our team will follow up shortly.
          </p>
        ) : (
          <form onSubmit={onSubmit} className="mt-7" suppressHydrationWarning>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[1.2fr_1.2fr_1.1fr_1fr_auto] lg:items-end">
              <label className="block min-w-0">
                <span className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-amber-500">
                  <GlobeIcon /> Destination Type
                </span>
                <select
                  required
                  value={type}
                  onChange={(e) => onTypeChange(e.target.value)}
                  className={fieldClass}
                  suppressHydrationWarning
                >
                  <option value="">Select Domestic / International</option>
                  <option value="domestic">Domestic</option>
                  <option value="international">International</option>
                </select>
              </label>

              <label className="block min-w-0">
                <span className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-amber-500">
                  <PinIcon /> Location
                </span>
                <select
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  disabled={!type}
                  className={fieldClass}
                  suppressHydrationWarning
                >
                  <option value="">Choose destination</option>
                  {locations.map((d) => (
                    <option key={d.slug} value={d.name}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block min-w-0">
                <span className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-amber-500">
                  <BuildingIcon /> Resort Name
                </span>
                <select
                  required
                  value={resort}
                  onChange={(e) => setResort(e.target.value)}
                  className={fieldClass}
                  suppressHydrationWarning
                >
                  <option value="">Choose resort</option>
                  {RESORTS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block min-w-0">
                <span className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-amber-500">
                  <PeopleIcon /> Travelers
                </span>
                <select
                  value={travelers}
                  onChange={(e) => setTravelers(e.target.value)}
                  className={fieldClass}
                  suppressHydrationWarning
                >
                  <option value="">No. of travelers</option>
                  {TRAVELERS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="submit"
                aria-label="Search trips"
                suppressHydrationWarning
                className="mx-auto flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-amber-500 text-white shadow-[0_10px_28px_rgba(245,158,11,0.45)] transition hover:bg-amber-600 lg:mx-0"
              >
                <SearchIcon />
              </button>
            </div>
            <p className="mt-4 text-center text-[0.7rem] text-neutral-400">
              Select Domestic or International to find destinations
            </p>
          </form>
        )}
      </div>
    </section>
  );
}

function GlobeIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M4 20V6l8-3 8 3v14" />
      <path d="M9 20v-6h6v6M9 9h.01M15 9h.01M9 13h.01M15 13h.01" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <circle cx="9" cy="8" r="3" />
      <circle cx="16" cy="9" r="2.5" />
      <path d="M3 19c0-3 2.5-5 6-5s6 2 6 5M14 14c2.8.3 5 2.2 5 5" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}
