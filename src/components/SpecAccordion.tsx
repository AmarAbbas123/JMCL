"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  CheckCircle2,
  ShieldCheck,
  Maximize2,
  Home,
  SunMedium,
} from "lucide-react";
import type { SpecCategory } from "@/data/homes";
import { ARCHITECTURAL_EASE } from "@/components/motion/MotionPrimitives";

const CATEGORY_ICONS = [ShieldCheck, Maximize2, Home, SunMedium];

export function SpecMatrix({ categories }: { categories: SpecCategory[] }) {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? "");
  const activeIndex = Math.max(
    0,
    categories.findIndex((c) => c.id === activeId)
  );
  const current = categories[activeIndex] ?? categories[0];
  const ActiveIcon = CATEGORY_ICONS[activeIndex % CATEGORY_ICONS.length];

  return (
    <div className="rounded-[32px] border border-black/10 bg-[#131820] p-5 sm:p-8 lg:p-10 text-white shadow-xl">
      <div className="grid gap-6 lg:grid-cols-12 items-stretch">
        {/* Left Sidebar: Numbered Category Rail */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            {categories.map((cat, idx) => {
              const active = cat.id === current?.id;
              const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveId(cat.id)}
                  className={`relative z-10 flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                    active
                      ? "border-[#B9FA2D] text-[#131820]"
                      : "border-white/10 bg-white/[0.03] text-white/80 hover:border-white/25 hover:bg-white/[0.06]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="spec-tab-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-2xl bg-[#B9FA2D]"
                    />
                  )}
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold transition-colors ${
                        active
                          ? "bg-[#131820] text-[#B9FA2D]"
                          : "bg-white/10 text-white/70"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div
                        className={`text-[10px] font-mono uppercase tracking-widest ${
                          active ? "text-[#131820]/70" : "text-white/45"
                        }`}
                      >
                        0{idx + 1} · {cat.items.length} Specs
                      </div>
                      <div className="text-sm sm:text-base font-semibold leading-snug">
                        {cat.title}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="hidden lg:block rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs font-mono text-white/60 leading-relaxed">
            <span className="text-[#B9FA2D] block mb-1">STANDARD KIT GUARANTEE</span>
            10-Year Structural Steel Warranty · Stamped Builder Drawings Included
          </div>
        </div>

        {/* Right Architectural Spec Ledger */}
        <div className="lg:col-span-8 flex flex-col justify-between rounded-3xl border border-white/10 bg-[#18202B] p-6 sm:p-8">
          {current && (
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                className="flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5 mb-2">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#B9FA2D]/15 text-[#B9FA2D]">
                        <ActiveIcon className="h-4 w-4" />
                      </span>
                      <h3 className="text-xl sm:text-2xl font-semibold text-white">
                        {current.title}
                      </h3>
                    </div>
                    <span className="rounded-full border border-[#B9FA2D]/30 bg-[#B9FA2D]/10 px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-[#B9FA2D]">
                      Included Standard
                    </span>
                  </div>

                  {/* Clean Architectural Hairline Ledger Rows */}
                  <div className="divide-y divide-white/10">
                    {current.items.map((item, idx) => (
                      <motion.div
                        key={item.label}
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.25,
                          delay: idx * 0.04,
                          ease: ARCHITECTURAL_EASE,
                        }}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 py-4.5"
                      >
                        <div className="flex items-center gap-3 sm:w-5/12">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B9FA2D]" />
                          <span className="text-sm sm:text-base font-semibold text-white">
                            {item.label}
                          </span>
                        </div>
                        <div className="pl-7 sm:pl-0 sm:w-7/12 text-sm text-white/75 leading-relaxed">
                          {item.detail}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-[11px] font-mono text-white/50">
                  <span>CATEGORY 0{activeIndex + 1} OF 0{categories.length}</span>
                  <span>ALL MATERIALS COASTAL-RATED FOR JAMAICA</span>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}

export function FaqAccordion({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-black/10 rounded-[28px] border border-black/10 bg-[#F9F8F4] px-6 sm:px-8">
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
              <div className="flex items-center gap-3.5">
                <span className="font-mono text-xs font-semibold text-[#C24127]">
                  0{idx + 1}
                </span>
                <span className="text-base sm:text-lg font-semibold text-[#131820]">
                  {faq.q}
                </span>
              </div>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.22, ease: ARCHITECTURAL_EASE }}
                className="shrink-0"
              >
                <ChevronDown
                  className={`h-5 w-5 ${isOpen ? "text-[#131820]" : "text-[#525866]"}`}
                />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.26, ease: ARCHITECTURAL_EASE }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 pl-8 pr-8 text-sm sm:text-base leading-relaxed text-[#525866]">
                    {faq.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
