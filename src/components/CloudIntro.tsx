"use client";

import { ReactNode, useEffect, useState } from "react";

type Phase = "boot" | "clouds" | "parting" | "done";

export default function CloudIntro({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("boot");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setPhase("done");
      return;
    }

    setPhase("clouds");
    document.documentElement.classList.add("cloud-lock");

    const partTimer = window.setTimeout(() => setPhase("parting"), 1800);
    const doneTimer = window.setTimeout(() => {
      setPhase("done");
      document.documentElement.classList.remove("cloud-lock");
    }, 3400);

    return () => {
      window.clearTimeout(partTimer);
      window.clearTimeout(doneTimer);
      document.documentElement.classList.remove("cloud-lock");
    };
  }, []);

  const hideContent = phase === "clouds";
  const showOverlay = phase === "clouds" || phase === "parting";

  return (
    <div className="relative">
      <div
        className={`transition-[opacity,filter,transform] duration-[1100ms] ease-out ${
          hideContent
            ? "pointer-events-none scale-[1.03] opacity-0 blur-[6px]"
            : "opacity-100 blur-0"
        }`}
      >
        {children}
      </div>

      {showOverlay && (
        <div className="fixed inset-0 z-[90] overflow-hidden" aria-hidden>
          <div
            className={`absolute inset-0 bg-[#c5d4e0] transition-opacity duration-1000 ${
              phase === "parting" ? "opacity-0" : "opacity-100"
            }`}
          />

          <div className={`cloud-sheet cloud-sheet-a ${phase === "parting" ? "part-left" : ""}`} />
          <div className={`cloud-sheet cloud-sheet-b ${phase === "parting" ? "part-right" : ""}`} />
          <div className={`cloud-sheet cloud-sheet-c ${phase === "parting" ? "part-up" : ""}`} />
          <div className={`cloud-sheet cloud-sheet-d ${phase === "parting" ? "part-down" : ""}`} />

          <div
            className={`absolute inset-x-0 top-[40%] z-10 px-6 text-center transition-all duration-700 ${
              phase === "parting" ? "-translate-y-8 opacity-0" : "opacity-100"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-slate-600/80">
              La Grand Seven Seas
            </p>
            <p className="mt-4 text-2xl font-light tracking-wide text-slate-700 md:text-3xl">
              Clearing the skies for your next trip…
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
