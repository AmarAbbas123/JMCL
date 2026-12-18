"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { ARCHITECTURAL_EASE, Reveal } from "@/components/motion/MotionPrimitives";

const TABS = [
  {
    id: "exterior",
    label: "EXTERIOR",
    eyebrow: "Caribbean Resilience",
    title: "Built for Cat-5 Winds & Tropical Shade.",
    description:
      "Marine-grade galvanized steel framing paired with insulated wall panels, deep veranda eaves, and impact glazing keeps interiors cool and storm-ready.",
    image: "/images/completed-solar.jpg",
    alt: "Modern Jamaican modular home exterior with solar panels and hardwood veranda",
    points: [
      "G550 galvanized steel chassis (160+ mph wind rated)",
      "Termite-proof, rot-proof & coastal salt-air coated",
      "Standing-seam roof prepped for solar & rainwater",
    ],
  },
  {
    id: "interior",
    label: "INTERIOR",
    eyebrow: "Modern Island Comfort",
    title: "Open-Plan Living With Trade-Wind Flow.",
    description:
      "Vaulted insulated ceilings, waterproof architectural flooring, and wide veranda sliders create bright, breezy spaces tailored for Jamaican living.",
    image: "/images/interior-living.jpg",
    alt: "Bright open-plan interior of a Jamaican pre-fabricated modular home",
    points: [
      "Cross-ventilation louvers & vaulted thermal ceilings",
      "Moisture-sealed stone-look kitchen & bath suites",
      "Pre-wired 110V/220V electrical & split-A/C chases",
    ],
  },
  {
    id: "kit",
    label: "PORT KIT",
    eyebrow: "Containerized Delivery",
    title: "Flat-Packed. Shipped Direct to Jamaica.",
    description:
      "Every beam, truss, and insulated panel is CNC-labeled at the factory and loaded into standard shipping containers for Kingston or Montego Bay.",
    image: "/images/service-port.jpg",
    alt: "Containerized pre-fabricated steel home kits staged at Caribbean port",
    points: [
      "Fits cleanly in 1–2 standard 40ft HC containers",
      "Barcoded parts with stamped assembly drawings",
      "Order supply-only or add on-site erection crew",
    ],
  },
] as const;

export function AdaptableShowcase() {
  const [activeId, setActiveId] = useState<(typeof TABS)[number]["id"]>("exterior");
  const active = TABS.find((t) => t.id === activeId) ?? TABS[0];

  return (
    <section className="bg-[#F4F1EA] py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div className="max-w-xl">
              <div className="mb-2 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#131820]/65">
                <span className="h-2 w-2 rounded-full bg-[#C24127]" />
                Inside & Out
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                Designed to{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  Adapt.
                </span>
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Home design dimensions"
              className="inline-flex flex-wrap gap-1 rounded-full border border-black/10 bg-white p-1.5 self-start"
            >
              {TABS.map((tab) => {
                const isSelected = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(tab.id)}
                    className={`relative z-10 rounded-full px-4 py-2 text-xs font-mono font-semibold tracking-wider transition-colors cursor-pointer ${
                      isSelected
                        ? "text-[#B9FA2D]"
                        : "text-[#525866] hover:text-[#131820]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="adaptable-tab-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#131820]"
                      />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="grid gap-8 lg:grid-cols-12 items-center rounded-[32px] border border-black/8 bg-white p-5 sm:p-8 shadow-sm">
            <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#EAE5DA]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={active.image}
                    alt={active.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
                  className="space-y-5"
                >
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-[#C24127] mb-1.5">
                      {active.eyebrow}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#131820] leading-[1.15]">
                      {active.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525866]">
                      {active.description}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-1">
                    {active.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-[#131820]">
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#131820] fill-[#B9FA2D] mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Link
                      href="/services/bespoke-design"
                      className="group inline-flex items-center gap-2 rounded-full bg-[#131820] px-5 py-3 text-sm font-semibold text-white hover:bg-[#272D36] transition-colors"
                    >
                      Customize Finishes
                      <ArrowUpRight className="h-4 w-4 text-[#B9FA2D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
