"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ARCHITECTURAL_EASE } from "@/components/motion/MotionPrimitives";

interface HeroSlide {
  id: string;
  tag: string;
  title: string;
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
    tag: "JAMAICA PRE-FAB HOMES",
    title: "Affordable Homes.\nBuilt for Jamaica.",
    subtitle: "Cat-5 steel 1, 2 & 3-bedroom kits built faster for modern island living.",
    ctaLabel: "Explore 1–3 Bed Kits",
    ctaHref: "/homes",
    secondaryLabel: "Request a Quote",
    secondaryHref: "/contact",
    image: "/images/hero.jpg",
    alt: "Modern pre-fabricated modular home overlooking the Caribbean Sea in Jamaica",
    pillLabel: "01 · Homes",
  },
  {
    id: "port",
    tag: "SUPPLY TO JAMAICA PORT",
    title: "Containerized Kits.\nDirect to Port.",
    subtitle: "Flat-packed steel homes shipped to Kingston Freeport & Montego Bay.",
    ctaLabel: "View Port Kits",
    ctaHref: "/services/supply-to-port",
    secondaryLabel: "Compare 1–3 Bed",
    secondaryHref: "/homes",
    image: "/images/service-port.jpg",
    alt: "Containerized pre-fabricated home kits staged at Jamaican port",
    pillLabel: "02 · Port Supply",
  },
  {
    id: "assembly",
    tag: "ON-SITE ASSEMBLY",
    title: "Assembled On Site.\nIn Weeks, Not Years.",
    subtitle: "Islandwide erection crews across all 14 parishes with maintenance care.",
    ctaLabel: "On-Site Assembly",
    ctaHref: "/services/assemble-on-site",
    secondaryLabel: "Book Site Check",
    secondaryHref: "/contact?service=assemble-on-site",
    image: "/images/service-assembly.jpg",
    alt: "Crew assembling galvanized steel pre-fabricated home frame in Jamaica",
    pillLabel: "03 · Assembly",
  },
  {
    id: "bespoke",
    tag: "BESPOKE DESIGN SERVICE",
    title: "Design. Build.\nShip. Assemble.",
    subtitle: "Custom floor plans tailored for hillside lots, villas, and coastal living.",
    ctaLabel: "Start Bespoke Design",
    ctaHref: "/services/bespoke-design",
    secondaryLabel: "Meet Our Team",
    secondaryHref: "/about",
    image: "/images/completed-solar.jpg",
    alt: "Completed contemporary Jamaican modular home with solar panels and timber veranda",
    pillLabel: "04 · Bespoke",
  },
];

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5500);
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
    <section className="mx-auto max-w-[1440px] px-4 pt-4 pb-12 sm:px-8 lg:px-12 lg:pt-6">
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative overflow-hidden rounded-[32px] lg:rounded-[40px] bg-[#131820] text-white h-[560px] sm:h-[620px] lg:h-[680px] flex flex-col justify-end"
      >
        {/* Animated Background Slides */}
        <AnimatePresence mode="sync">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 1.08 }}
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
              className="object-cover object-center opacity-80"
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>

        {/* Gradient Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F1319] via-[#131820]/55 to-[#0F1319]/20 pointer-events-none" />

        {/* Top-Right Arrow Controls */}
        <div className="absolute top-6 right-6 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#131820]/50 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#131820] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#131820]/50 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#131820] cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Slide Content */}
        <div className="relative z-10 w-full p-7 sm:p-12 lg:p-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
              className="max-w-2xl space-y-5"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[11px] font-mono uppercase tracking-widest text-[#B9FA2D] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#B9FA2D] beacon-dot" />
                {current.tag}
              </div>

              <h1 className="whitespace-pre-line text-4xl sm:text-6xl lg:text-[64px] font-semibold tracking-tight leading-[1.03] text-white">
                {current.title}
              </h1>

              <p className="text-base sm:text-lg text-white/85 max-w-xl">
                {current.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href={current.ctaHref}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#B9FA2D] px-6 py-3.5 text-sm font-semibold text-[#131820] transition-transform hover:scale-[1.03]"
                >
                  {current.ctaLabel}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href={current.secondaryHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  {current.secondaryLabel}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide Navigation Pills */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-2.5 border-t border-white/15 pt-5">
            {SLIDES.map((s, idx) => {
              const active = idx === index;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  className={`relative overflow-hidden rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                    active ? "bg-white/15 text-white" : "bg-white/5 text-white/60 hover:text-white"
                  }`}
                >
                  <div className="text-xs font-mono font-semibold">{s.pillLabel}</div>
                  {active && (
                    <motion.div
                      key={`bar-${current.id}-${paused ? "p" : "r"}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 0.3 : 1 }}
                      transition={{ duration: paused ? 0.2 : 5.5, ease: "linear" }}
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
