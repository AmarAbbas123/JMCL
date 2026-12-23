"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { ARCHITECTURAL_EASE } from "@/components/motion/MotionPrimitives";

interface HeroSlide {
  id: string;
  eyebrow: string;
  sansLines: string[];
  serifLines: string[];
  statValue: string;
  statLabel: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  image: string;
  alt: string;
  pillLabel: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: "homes",
    eyebrow: "ARCHITECTURE WITHOUT COMPROMISE",
    sansLines: ["AFFORDABLE", "JAMAICA HOMES."],
    serifLines: ["Precision-Built Modular", "Living."],
    statValue: "80+",
    statLabel: "KITS & BUILDS DELIVERED",
    subtitle:
      "Jamaica Pre-Fab Homes combines hurricane-rated steel engineering with rapid modular assembly for coastal & hillside living.",
    ctaLabel: "Explore Our Homes",
    ctaHref: "/homes",
    secondaryLabel: "Start Your Project",
    secondaryHref: "/contact",
    image: "/images/hero.jpg",
    alt: "Modern pre-fabricated modular home overlooking the Caribbean Sea in Jamaica",
    pillLabel: "01 · Homes",
  },
  {
    id: "port",
    eyebrow: "DIRECT PORT LOGISTICS",
    sansLines: ["FLAT-PACKED.", "SHIPPED TO PORT."],
    serifLines: ["1, 2 & 3 Bedroom", "Home Kits."],
    statValue: "2 PORTS",
    statLabel: "KINGSTON & MONTEGO BAY",
    subtitle:
      "Containerized G550 steel kits packed with insulated panels, hurricane glazing, and stamped builder drawings.",
    ctaLabel: "View Port Supply",
    ctaHref: "/services/supply-to-port",
    secondaryLabel: "Compare 1–3 Bed",
    secondaryHref: "/homes",
    image: "/images/framer-trailers-yard.jpg",
    alt: "Modular pre-fabricated units staged on transport trailers for Jamaica port shipping",
    pillLabel: "02 · Port Kits",
  },
  {
    id: "assembly",
    eyebrow: "ISLANDWIDE CONSTRUCTION",
    sansLines: ["BUILT ON SITE.", "LOCKED UP FAST."],
    serifLines: ["Turnkey Erection Across", "Jamaica."],
    statValue: "7–22D",
    statLabel: "STRUCTURAL LOCK-UP",
    subtitle:
      "Our local erection crews handle port haulage, foundations, crane assembly, utilities, and long-term maintenance.",
    ctaLabel: "On-Site Assembly",
    ctaHref: "/services/assemble-on-site",
    secondaryLabel: "Book Site Check",
    secondaryHref: "/contact?service=assemble-on-site",
    image: "/images/framer-crane-sunset.jpg",
    alt: "Crane setting modular pre-fabricated home module onto prepared foundation at sunset",
    pillLabel: "03 · Assembly",
  },
  {
    id: "bespoke",
    eyebrow: "BESPOKE DESIGN STUDIO",
    sansLines: ["DESIGN. BUILD.", "SHIP. ASSEMBLE."],
    serifLines: ["Tailored Around Your", "Lifestyle."],
    statValue: "14",
    statLabel: "PARISHES SUPPORTED",
    subtitle:
      "Custom floor plans engineered for sloped hillside lots, narrow urban plots, and boutique hospitality retreats.",
    ctaLabel: "Bespoke Design",
    ctaHref: "/services/bespoke-design",
    secondaryLabel: "Meet Our Team",
    secondaryHref: "/about",
    image: "/images/modora-coastal-glass.jpg",
    alt: "Custom oceanfront glass and timber modular residence overlooking coastal water",
    pillLabel: "04 · Bespoke",
  },
];

const CLIENT_BADGES = [
  { initials: "MW", bg: "bg-[#2C3646]" },
  { initials: "SB", bg: "bg-[#8E3524]" },
  { initials: "KR", bg: "bg-[#2F4A3B]" },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const current = SLIDES[index];

  function prevSlide() {
    setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }

  function nextSlide() {
    setIndex((prev) => (prev + 1) % SLIDES.length);
  }

  return (
    <section className="mx-auto max-w-[1440px] px-3 pt-2 pb-10 sm:px-8 sm:pt-3 sm:pb-12 lg:px-12 lg:pt-5">
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] lg:rounded-[36px] bg-[#0F1319] text-white min-h-[520px] sm:min-h-[610px] lg:min-h-[680px] flex flex-col justify-between"
      >
        {/* Background Slides */}
        <AnimatePresence mode="sync">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1.01 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.75, ease: ARCHITECTURAL_EASE },
              scale: { duration: 6, ease: "easeOut" },
            }}
            className="absolute inset-0"
          >
            <Image
              src={current.image}
              alt={current.alt}
              fill
              priority
              className="object-cover object-center opacity-70"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>

        {/* Rich Editorial Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F14]/90 via-[#0F1319]/55 to-[#0F1319]/65 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/95 via-transparent to-[#0B0F14]/35 pointer-events-none" />

        {/* Top Row: Eyebrow + Arrows */}
        <div className="relative z-10 flex items-center justify-between gap-3 px-5 pt-5 sm:px-12 sm:pt-10 lg:px-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={`eye-${current.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
              className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#B9FA2D]"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#B9FA2D] beacon-dot" />
              <span className="truncate">{current.eyebrow}</span>
            </motion.div>
          </AnimatePresence>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#131820]/60 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#131820] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#131820]/60 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#131820] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main Asymmetric Content Row (Left Mixed Sans+Italic Serif Headline | Right Stats+Copy+Buttons) */}
        <div className="relative z-10 w-full px-5 pb-5 pt-8 sm:px-12 sm:pb-10 sm:pt-10 lg:px-14 lg:pb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
              className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end"
            >
              {/* Left Column: Bold Caps Sans + Italic Serif */}
              <div className="lg:col-span-7">
                <h1 className="text-white leading-[1.0] tracking-tight">
                  <span className="block text-[30px] sm:text-5xl lg:text-[64px] xl:text-[72px] font-bold uppercase tracking-[-0.02em]">
                    {current.sansLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                  <span
                    style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                    className="mt-1 block text-[30px] sm:text-5xl lg:text-[62px] xl:text-[70px] font-semibold italic leading-[1.04] text-white/95"
                  >
                    {current.serifLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </h1>
              </div>

              {/* Right Column: Avatars + Stat + Short Paragraph + Dual Lime/White Pills */}
              <div className="lg:col-span-5 space-y-4 sm:space-y-5 lg:pb-1">
                <div className="flex items-center gap-3.5 sm:gap-4">
                  <div className="flex -space-x-2.5">
                    {CLIENT_BADGES.map((b) => (
                      <span
                        key={b.initials}
                        className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 border-white/80 ${b.bg} text-[11px] sm:text-xs font-mono font-semibold text-white shadow-sm`}
                      >
                        {b.initials}
                      </span>
                    ))}
                    <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border-2 border-white/80 bg-white/15 backdrop-blur-md text-white">
                      <Plus className="h-4 w-4" />
                    </span>
                  </div>

                  <div>
                    <div className="text-lg sm:text-2xl font-semibold leading-none text-white">
                      {current.statValue}
                    </div>
                    <div className="mt-1 text-[10px] font-mono uppercase tracking-[0.12em] sm:tracking-[0.14em] text-white/75">
                      {current.statLabel}
                    </div>
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-white/85 max-w-md">
                  {current.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
                  <Link
                    href={current.ctaHref}
                    className="group inline-flex items-center justify-between sm:justify-start gap-3 rounded-full bg-[#B9FA2D] py-2 pl-5 pr-2 sm:py-2.5 sm:pl-6 sm:pr-2.5 text-sm font-semibold text-[#131820] transition-transform hover:scale-[1.03]"
                  >
                    <span>{current.ctaLabel}</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>

                  <Link
                    href={current.secondaryHref}
                    className="group inline-flex items-center justify-between sm:justify-start gap-3 rounded-full bg-white py-2 pl-5 pr-2 sm:py-2.5 sm:pl-6 sm:pr-2.5 text-sm font-semibold text-[#131820] transition-transform hover:scale-[1.02]"
                  >
                    <span>{current.secondaryLabel}</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Slide Switcher Pills */}
          <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 border-t border-white/15 pt-4">
            {SLIDES.map((s, idx) => {
              const active = idx === index;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  className={`relative overflow-hidden rounded-xl px-3 py-2 text-left transition-colors cursor-pointer ${
                    active ? "bg-white/15 text-white" : "bg-white/5 text-white/60 hover:text-white"
                  }`}
                >
                  <div className="truncate text-[11px] sm:text-xs font-mono font-semibold">{s.pillLabel}</div>
                  {active && (
                    <motion.div
                      key={`bar-${current.id}-${paused ? "p" : "r"}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 0.3 : 1 }}
                      transition={{ duration: paused ? 0.2 : 6, ease: "linear" }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-[#B9FA2D]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
