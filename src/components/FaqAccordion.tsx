"use client";

import { useState } from "react";

type Item = { q: string; a: string };

export default function FaqAccordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              className="flex w-full items-start justify-between gap-4 py-5 text-left"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
            >
              <span className="text-lg font-semibold text-white md:text-xl">{item.q}</span>
              <span className={`mt-1 shrink-0 text-orange transition ${isOpen ? "rotate-45" : ""}`}>+</span>
            </button>
            {isOpen && <p className="pb-5 pr-8 text-sm leading-relaxed text-white/55">{item.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
