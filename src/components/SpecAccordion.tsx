"use client";

import { useState } from "react";
import { ChevronDown, CheckCircle2 } from "lucide-react";
import type { SpecCategory } from "@/data/homes";

export function SpecMatrix({ categories }: { categories: SpecCategory[] }) {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? "");
  const current = categories.find((c) => c.id === activeId) ?? categories[0];

  return (
    <div className="rounded-[28px] border border-black/10 bg-white p-6 sm:p-8 lg:p-10">
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => {
          const active = cat.id === current?.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveId(cat.id)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                active
                  ? "bg-[#131820] text-[#B9FA2D]"
                  : "bg-[#F4F1EA] text-[#525866] hover:text-[#131820]"
              }`}
            >
              {cat.title}
            </button>
          );
        })}
      </div>

      {current && (
        <div className="grid gap-4 sm:grid-cols-2">
          {current.items.map((item) => (
            <div
              key={item.label}
              className="flex items-start gap-3 rounded-2xl border border-black/8 bg-[#F9F8F4] p-5"
            >
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#131820] fill-[#B9FA2D] mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-[#131820]">{item.label}</div>
                <div className="mt-1 text-sm text-[#525866]">{item.detail}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function FaqAccordion({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-black/10 rounded-[28px] border border-black/10 bg-white px-6 sm:px-8">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.q} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="text-base sm:text-lg font-semibold text-[#131820]">
                {faq.q}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#525866] transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#131820]" : ""
                }`}
              />
            </button>
            {isOpen && (
              <p className="mt-3 pr-8 text-sm sm:text-base leading-relaxed text-[#525866]">
                {faq.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
