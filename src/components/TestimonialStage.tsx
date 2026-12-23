"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Quote } from "lucide-react";
import { ARCHITECTURAL_EASE } from "@/components/motion/MotionPrimitives";

const TESTIMONIALS = [
  {
    id: "st-ann",
    num: "01",
    quote:
      "Having our 2-bedroom kit arrive at Kingston port on schedule and bolted onto piers within two weeks saved us months of stress and contractor delays.",
    author: "Marlon & Tanya W.",
    context: "Homeowners · St. Ann",
    model: "Ocho Rios 920 (2 Bed)",
    href: "/homes/2-bed",
  },
  {
    id: "mandeville",
    num: "02",
    quote:
      "Managing a build in Jamaica from London felt daunting until JLCH took care of the bespoke hillside drawings, shipping paperwork, and site crew.",
    author: "Sherine B.",
    context: "Diaspora Investor · Mandeville",
    model: "Bespoke Hillside Residence",
    href: "/services/bespoke-design",
  },
  {
    id: "negril",
    num: "03",
    quote:
      "The steel frame and insulated roof keep the cottages noticeably cooler without running A/C all afternoon. Our guests love the breezeway design.",
    author: "Kevon R.",
    context: "Boutique Villa Owner · Negril",
    model: "Negril 1340 (3 Bed)",
    href: "/homes/3-bed",
  },
] as const;

export function TestimonialStage() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  return (
    <div className="rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] border border-black/10 bg-[#F4F1EA] p-4 sm:p-10 lg:p-12">
      <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 items-center">
        {/* Left: Client Story Selector */}
        <div className="lg:col-span-4 space-y-3">
          <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#C24127] mb-4">
            Verified Island Projects
          </div>
          {TESTIMONIALS.map((item, idx) => {
            const active = idx === index;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(idx)}
                className={`relative z-10 flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                  active
                    ? "border-[#131820] text-white"
                    : "border-black/8 bg-white text-[#131820] hover:border-black/25"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="about-testimonial-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-2xl bg-[#131820]"
                  />
                )}
                <div>
                  <div
                    className={`text-[10px] font-mono uppercase tracking-wider ${
                      active ? "text-[#B9FA2D]" : "text-[#C24127]"
                    }`}
                  >
                    {item.num} · {item.model}
                  </div>
                  <div className="mt-0.5 text-base font-semibold">{item.author}</div>
                  <div className={`text-xs ${active ? "text-white/70" : "text-[#525866]"}`}>
                    {item.context}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Large Editorial Quote Card */}
        <div className="lg:col-span-8">
          <div className="flex flex-col justify-between rounded-[20px] sm:rounded-[28px] border border-black/8 bg-white p-5 sm:p-10 shadow-sm min-h-[240px] sm:min-h-[300px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
                className="space-y-5 sm:space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-2xl bg-[#131820] text-[#B9FA2D]">
                    <Quote className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <span className="rounded-full bg-[#F4F1EA] px-3 py-1 text-[11px] sm:text-xs font-mono font-semibold text-[#131820]">
                    {current.model}
                  </span>
                </div>

                <blockquote
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="text-xl sm:text-3xl lg:text-[32px] font-semibold italic leading-[1.3] text-[#131820]"
                >
                  “{current.quote}”
                </blockquote>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-4 border-t border-black/10 pt-5">
              <div>
                <div className="text-sm font-semibold text-[#131820]">{current.author}</div>
                <div className="text-xs text-[#525866]">{current.context}</div>
              </div>

              <div className="flex items-center gap-3">
                <Link
                  href={current.href}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-[#131820] hover:text-[#C24127] mr-2"
                >
                  Explore Model
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() =>
                    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                  }
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-[#131820] hover:bg-[#131820] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() => setIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 text-[#131820] hover:bg-[#131820] hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
