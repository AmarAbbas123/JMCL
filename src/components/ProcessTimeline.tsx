"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Factory,
  Ship,
  Hammer,
} from "lucide-react";
import { ARCHITECTURAL_EASE, Reveal } from "@/components/motion/MotionPrimitives";

const STEPS = [
  {
    step: "01",
    phase: "WEEK 1",
    title: "Choose Kit or Bespoke Brief",
    summary:
      "Pick a 1, 2, or 3-bedroom kit—or share your Jamaican survey plan for a custom layout.",
    image: "/images/framer-blueprint-model.jpg",
    alt: "Architectural blueprint, modular scale model and finish swatches",
    badge: "Design & Planning",
    highlights: [
      "1–3 Bed or Custom Plan",
      "Foundation Drawings Included",
      "Transparent Fixed Quote",
    ],
    Icon: Compass,
  },
  {
    step: "02",
    phase: "WEEKS 2–5",
    title: "Precision Factory Production",
    summary:
      "Your galvanized G550 steel frame, insulated panels, and glazing are CNC-punched and barcoded.",
    image: "/images/framer-factory-build.jpg",
    alt: "Modular home precision framing inside controlled fabrication facility",
    badge: "Factory QA",
    highlights: [
      "160+ mph Cat-5 Engineered",
      "Termite-Proof Steel Chassis",
      "Moisture-Sealed Interior Pack",
    ],
    Icon: Factory,
  },
  {
    step: "03",
    phase: "WEEKS 6–9",
    title: "Ocean Freight to Jamaica Port",
    summary:
      "Flat-packed inside 40ft containers and delivered CIF to Kingston Freeport or Montego Bay.",
    image: "/images/service-port.jpg",
    alt: "Containerized pre-fabricated home kits at Caribbean shipping port",
    badge: "Port Logistics",
    highlights: [
      "Kingston or MoBay Arrival",
      "Full Bill of Lading & HS List",
      "Ready for Customs Clearance",
    ],
    Icon: Ship,
  },
  {
    step: "04",
    phase: "7–22 DAYS LOCK-UP",
    title: "On-Site Assembly & Care",
    summary:
      "Your builder or our islandwide erection crew bolts, finishes, and maintains your home long-term.",
    image: "/images/framer-crane-foundation.jpg",
    alt: "Crane hoisting finished pre-fabricated home module onto cured foundation",
    badge: "Islandwide Build",
    highlights: [
      "All 14 Parishes Covered",
      "Solar & Rainwater Ready",
      "10-Year Structural Warranty",
    ],
    Icon: Hammer,
  },
] as const;

export function ProcessTimeline() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STEPS.length);
    }, 5200);
    return () => clearInterval(id);
  }, [paused]);

  const current = STEPS[activeIdx];
  const progressPct = ((activeIdx + 1) / STEPS.length) * 100;

  return (
    <div>
      <Reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C24127]">
              <span className="h-2 w-2 rounded-full bg-[#C24127]" />
              How It Works
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
              From Vision to Keys in{" "}
              <span
                style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                className="italic font-semibold"
              >
                Four Steps.
              </span>
            </h2>
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#131820] hover:text-[#C24127]"
          >
            Start your project
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="rounded-[24px] sm:rounded-[36px] border border-black/10 bg-[#131820] p-4 sm:p-8 lg:p-10 text-white shadow-xl"
        >
          {/* Step Selector Grid (clean, zero overlapping lines) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
            {STEPS.map((item, idx) => {
              const isActive = idx === activeIdx;
              const isPassed = idx < activeIdx;
              const StepIcon = item.Icon;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative z-10 flex flex-col items-start rounded-2xl border p-3 sm:p-4 text-left transition-colors cursor-pointer ${
                    isActive
                      ? "border-[#B9FA2D] text-white"
                      : "border-white/10 bg-white/[0.03] text-white/75 hover:border-white/25 hover:bg-white/[0.06]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="process-active-tab"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-2xl bg-[#1E2634]"
                    />
                  )}
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-xl text-xs font-mono font-bold transition-colors ${
                        isActive
                          ? "bg-[#B9FA2D] text-[#131820]"
                          : isPassed
                          ? "bg-[#B9FA2D]/20 text-[#B9FA2D]"
                          : "bg-white/10 text-white/70"
                      }`}
                    >
                      {item.step}
                    </span>
                    <StepIcon
                      className={`h-4 w-4 transition-colors ${
                        isActive ? "text-[#B9FA2D]" : "text-white/40"
                      }`}
                    />
                  </div>
                  <div className="mt-2.5 sm:mt-3 text-[10px] font-mono uppercase tracking-wider text-white/50">
                    {item.phase}
                  </div>
                  <div className="mt-0.5 text-xs sm:text-sm font-semibold leading-snug">
                    {item.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dedicated Continuous Progress Line Below Tabs */}
          <div className="my-5 sm:my-6 h-1 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full bg-gradient-to-r from-[#C24127] via-[#B9FA2D] to-[#B9FA2D]"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
            />
          </div>

          {/* Balanced Two-Column Interactive Stage */}
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 items-stretch rounded-2xl sm:rounded-3xl border border-white/10 bg-[#18202B] p-4 sm:p-7">
            <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto min-h-[210px] sm:min-h-[280px] lg:min-h-[360px] overflow-hidden rounded-xl sm:rounded-2xl bg-[#0F1319]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.step}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={current.image}
                    alt={current.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1319]/75 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 rounded-full bg-[#131820]/90 px-3.5 py-1.5 text-xs font-mono text-[#B9FA2D] backdrop-blur-md border border-white/15">
                <span className="h-2 w-2 rounded-full bg-[#B9FA2D] beacon-dot" />
                STEP {current.step} · {current.badge.toUpperCase()}
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between py-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.step}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                  className="space-y-5"
                >
                  <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-[#B9FA2D]">
                    <span>{current.phase}</span>
                    <span className="text-white/50">
                      0{activeIdx + 1} / 0{STEPS.length}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white leading-[1.1]">
                    {current.title}
                  </h3>

                  <p className="text-sm sm:text-base leading-relaxed text-white/75">
                    {current.summary}
                  </p>

                  <ul className="space-y-2.5 border-t border-white/10 pt-5">
                    {current.highlights.map((h, i) => (
                      <motion.li
                        key={h}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.25,
                          delay: i * 0.05,
                          ease: ARCHITECTURAL_EASE,
                        }}
                        className="flex items-center gap-3 text-sm text-white/90"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B9FA2D]" />
                        <span>{h}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#B9FA2D] px-6 py-3 text-sm font-semibold text-[#131820] transition-transform hover:scale-[1.03]"
                >
                  Start Step {current.step}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous step"
                    onClick={() => setActiveIdx((prev) => (prev - 1 + STEPS.length) % STEPS.length)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white hover:text-[#131820] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next step"
                    onClick={() => setActiveIdx((prev) => (prev + 1) % STEPS.length)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-white hover:text-[#131820] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
