"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck, Clock, SunMedium, Wrench } from "lucide-react";
import { ARCHITECTURAL_EASE, Reveal } from "@/components/motion/MotionPrimitives";

const ADVANTAGES = [
  {
    id: "hurricane",
    num: "01",
    title: "Cat-5 Hurricane Steel Frame",
    metric: "160+ MPH WIND RATED",
    summary:
      "Cold-formed G550 galvanized steel eliminates termites, wood rot, and storm vulnerability—backed by a 10-year structural warranty.",
    image: "/images/hero.jpg",
    alt: "Hurricane-rated Jamaican coastal pre-fabricated modular home",
    Icon: ShieldCheck,
  },
  {
    id: "speed",
    num: "02",
    title: "3× Faster Than Block Construction",
    metric: "7–22 DAYS LOCK-UP",
    summary:
      "CNC-punched wall cassettes and roof trusses bolt cleanly onto cured concrete piers or slabs without concrete waste or weather delays.",
    image: "/images/framer-crane-foundation.jpg",
    alt: "Crane placing modular pre-fabricated structure onto cured foundation",
    Icon: Clock,
  },
  {
    id: "tropical",
    num: "03",
    title: "Cooler Interiors & Solar Ready",
    metric: "SOLAR & CISTERN READY",
    summary:
      "High-R insulated wall & roof panels, trade-wind louvers, and standing-seam roofs lower indoor cooling demand and simplify off-grid hookups.",
    image: "/images/completed-solar.jpg",
    alt: "Solar-ready standing-seam roof and hardwood veranda in Jamaica",
    Icon: SunMedium,
  },
  {
    id: "care",
    num: "04",
    title: "Islandwide Maintenance Care",
    metric: "ALL 14 PARISHES",
    summary:
      "Our local technical teams support you beyond handover with optional annual coastal seal, roof fastener, and solar battery inspections.",
    image: "/images/modora-wide-interior.jpg",
    alt: "Bright double-height modular kitchen and living room surrounded by greenery",
    Icon: Wrench,
  },
] as const;

export function CaribbeanAdvantage() {
  const [activeId, setActiveId] = useState<(typeof ADVANTAGES)[number]["id"]>("hurricane");
  const current = ADVANTAGES.find((a) => a.id === activeId) ?? ADVANTAGES[0];
  const ActiveIcon = current.Icon;

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-[#F4F1EA]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid gap-8 lg:gap-10 lg:grid-cols-12 items-stretch">
          {/* Left Column: Editorial Headline + Interactive 4-Row Selector */}
          <Reveal className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.16em] text-[#C24127]">
                <span className="h-2 w-2 rounded-full bg-[#C24127]" />
                Built for Jamaica
              </div>

              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820] leading-[1.04]">
                ENGINEERED{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="font-semibold italic text-[#131820]"
                >
                  for the Caribbean.
                </span>
              </h2>

              {/* Clean Interactive List (Zero Clunky Boxes) */}
              <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
                {ADVANTAGES.map((item) => {
                  const isActive = item.id === activeId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      className="group w-full py-5 text-left transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold transition-colors ${
                              isActive
                                ? "bg-[#131820] text-[#B9FA2D]"
                                : "bg-white text-[#525866] group-hover:text-[#131820]"
                            }`}
                          >
                            {item.num}
                          </span>
                          <span
                            className={`text-lg sm:text-xl font-semibold tracking-tight transition-colors ${
                              isActive ? "text-[#131820]" : "text-[#525866] group-hover:text-[#131820]"
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>

                        <span
                          className={`hidden sm:inline-flex rounded-full px-3 py-1 text-[10px] font-mono font-semibold tracking-wider transition-colors ${
                            isActive
                              ? "bg-[#131820] text-[#B9FA2D]"
                              : "bg-white/70 text-[#525866]"
                          }`}
                        >
                          {item.metric}
                        </span>
                      </div>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="mt-3 pl-0 sm:pl-[52px] pr-1 sm:pr-4 text-sm sm:text-[15px] leading-relaxed text-[#525866]">
                              {item.summary}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/services/assemble-on-site"
                className="group inline-flex items-center gap-3 rounded-full bg-[#131820] py-2.5 pl-6 pr-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
              >
                <span>Explore Build Standards</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B9FA2D] text-[#131820] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
              <Link
                href="/contact"
                className="text-sm font-semibold text-[#131820] hover:text-[#C24127] transition-colors"
              >
                Request Engineering Spec →
              </Link>
            </div>
          </Reveal>

          {/* Right Column: Dramatic Full-Height Visual Card with Floating Spec Badge */}
          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] sm:min-h-[440px] lg:min-h-[540px] overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[#131820] shadow-lg">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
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
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1319]/85 via-[#0F1319]/15 to-transparent" />
                </motion.div>
              </AnimatePresence>

              {/* Floating Frosted Spec Card */}
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`badge-${current.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
                    className="flex items-center justify-between gap-3 sm:gap-4 rounded-2xl border border-white/15 bg-[#131820]/85 p-3.5 sm:p-5 text-white backdrop-blur-md"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B9FA2D] text-[#131820]">
                        <ActiveIcon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="text-[11px] font-mono uppercase tracking-widest text-[#B9FA2D]">
                          {current.metric}
                        </div>
                        <div className="text-sm sm:text-base font-semibold text-white">
                          {current.title}
                        </div>
                      </div>
                    </div>
                    <span className="hidden sm:inline-block font-mono text-xs text-white/60">
                      {current.num} / 04
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
