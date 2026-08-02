import Link from "next/link";
import { MEMBERSHIP_PLANS } from "@/lib/constants";

export default function MembershipPlans() {
  return (
    <section className="relative overflow-hidden bg-[#0a0b0e] px-5 py-20 md:px-8 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,106,26,0.08),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-7xl">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange">
          Special offers
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-5xl">
          Membership plans
        </h2>
        <p className="mt-3 max-w-xl text-white/55">
          One membership. 25 years of curated journeys. Each tier is clearly separated by season
          access — choose the freedom that fits your life.
        </p>

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4 xl:gap-4">
          {MEMBERSHIP_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`group relative flex flex-col overflow-hidden rounded-2xl p-6 transition duration-500 hover:-translate-y-2 ${
                plan.popular
                  ? "border border-orange bg-gradient-to-b from-[#1c130c] via-[#12100e] to-black shadow-[0_28px_70px_rgba(255,106,26,0.28)] xl:-mt-3 xl:mb-3 xl:pt-8"
                  : "border border-white/10 bg-[#111318] shadow-[0_16px_40px_rgba(0,0,0,0.35)]"
              }`}
            >
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-1"
                style={{ background: `linear-gradient(90deg, transparent, ${plan.accent}, transparent)` }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-70 blur-3xl transition duration-500 group-hover:opacity-100"
                style={{ background: plan.accentSoft }}
              />

              {plan.popular && (
                <span className="absolute right-4 top-4 rounded-full bg-orange px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-white shadow-lg shadow-orange/30">
                  Most popular
                </span>
              )}

              <div
                className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full border text-sm font-bold"
                style={{
                  background: plan.accentSoft,
                  color: plan.accent,
                  borderColor: `${plan.accent}44`,
                }}
              >
                {plan.name[0]}
              </div>

              <h3 className="text-2xl font-bold tracking-wide" style={{ color: plan.accent }}>
                {plan.name}
              </h3>
              <p className="mt-2 min-h-[2.75rem] text-sm leading-relaxed text-white/60">
                {plan.summary}
              </p>

              <p className="mt-5 text-3xl font-bold tracking-tight text-white md:text-[2rem]">
                {plan.price}
              </p>
              <p className="mt-1 text-xs text-white/45">one-time membership fee</p>
              <p className="mt-1 text-xs font-medium" style={{ color: `${plan.accent}cc` }}>
                + AMC {plan.amc} / year
              </p>

              <span
                className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em]"
                style={{ borderColor: `${plan.accent}55`, color: plan.accent, background: plan.accentSoft }}
              >
                Valid 25 Years
              </span>

              <div className="my-5 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />

              <ul className="flex-1 space-y-2.5">
                {plan.access.map((item) => (
                  <li key={item.label} className="flex items-start gap-2.5 text-sm">
                    <span
                      className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.65rem] font-bold ${
                        item.included
                          ? "bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-400/30"
                          : "bg-rose-500/10 text-rose-400/80 ring-1 ring-rose-400/20"
                      }`}
                    >
                      {item.included ? "✓" : "✕"}
                    </span>
                    <span className={item.included ? "text-white/85" : "text-white/30 line-through decoration-white/20"}>
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/membership#enquire"
                className={`mt-7 inline-flex justify-center rounded-full px-4 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:brightness-110 ${
                  plan.popular ? "shadow-lg shadow-orange/25" : ""
                }`}
                style={{ background: plan.accent }}
              >
                Choose {plan.name}
              </Link>
              <p className="mt-3 text-center text-[0.7rem] italic text-white/40">{plan.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
