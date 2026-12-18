"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { ARCHITECTURAL_EASE, Reveal } from "@/components/motion/MotionPrimitives";

interface Hotspot {
  id: string;
  label: string;
  detail: string;
  top: string;
  left: string;
}

interface AdaptTab {
  id: "exterior" | "interior" | "kit";
  label: string;
  eyebrow: string;
  sansTitle: string;
  serifTitle: string;
  description: string;
  image: string;
  alt: string;
  hotspots: Hotspot[];
}

const TABS: AdaptTab[] = [
  {
    id: "exterior",
    label: "01 · EXTERIOR",
    eyebrow: "Caribbean Resilience",
    sansTitle: "Built for Cat-5 Winds &",
    serifTitle: "Tropical Shade.",
    description:
      "Marine-grade galvanized steel framing paired with insulated panels, deep veranda eaves, and impact glazing keeps interiors cool and storm-ready.",
    image: "/images/completed-solar.jpg",
    alt: "Modern Jamaican modular home exterior with solar panels and hardwood veranda",
    hotspots: [
      {
        id: "roof",
        label: "Solar Standing-Seam Roof",
        detail: "24-gauge seam profile pre-clamped for 3kW–8kW solar & rainwater harvesting.",
        top: "26%",
        left: "54%",
      },
      {
        id: "veranda",
        label: "Shaded Hardwood Veranda",
        detail: "4ft deep overhangs cut direct Caribbean solar heat gain naturally.",
        top: "64%",
        left: "34%",
      },
      {
        id: "frame",
        label: "G550 Steel Chassis",
        detail: "160+ mph hurricane wind-rated, zero termite risk, and salt-air coated.",
        top: "52%",
        left: "72%",
      },
    ],
  },
  {
    id: "interior",
    label: "02 · INTERIOR",
    eyebrow: "Modern Island Comfort",
    sansTitle: "Open-Plan Living With",
    serifTitle: "Trade-Wind Flow.",
    description:
      "Vaulted insulated ceilings, waterproof architectural flooring, and wide veranda sliders create bright, breezy spaces tailored for Jamaican living.",
    image: "/images/interior-living.jpg",
    alt: "Bright open-plan interior of a Jamaican pre-fabricated modular home",
    hotspots: [
      {
        id: "ceiling",
        label: "Insulated Vaulted Ceiling",
        detail: "High-R thermal core keeps daytime indoor temperatures noticeably cooler.",
        top: "20%",
        left: "44%",
      },
      {
        id: "kitchen",
        label: "Moisture-Sealed Kitchen",
        detail: "Marine-grade cabinetry, stone island counter & matte coastal fixtures.",
        top: "62%",
        left: "68%",
      },
      {
        id: "glazing",
        label: "Hurricane Impact Sliders",
        detail: "Multi-point locking glass doors opening seamlessly to outdoor living.",
        top: "48%",
        left: "24%",
      },
    ],
  },
  {
    id: "kit",
    label: "03 · PORT KIT",
    eyebrow: "Containerized Delivery",
    sansTitle: "Flat-Packed. Shipped",
    serifTitle: "Direct to Jamaica.",
    description:
      "Every beam, truss, and insulated panel is CNC-labeled at the factory and loaded into 40ft containers for Kingston Freeport or Montego Bay.",
    image: "/images/service-port.jpg",
    alt: "Containerized pre-fabricated steel home kits staged at Caribbean port",
    hotspots: [
      {
        id: "containers",
        label: "1–2 Container Fit",
        detail: "1-Bed fits in one 40ft HC container; 2 & 3-Bed ship cleanly in 1–2 units.",
        top: "44%",
        left: "62%",
      },
      {
        id: "steel",
        label: "Barcoded G550 Bundles",
        detail: "Every beam and wall cassette maps directly to stamped erection plans.",
        top: "66%",
        left: "30%",
      },
      {
        id: "port",
        label: "Kingston & MoBay Delivery",
        detail: "Full CIF shipping manifest, HS codes, and customs documentation included.",
        top: "30%",
        left: "22%",
      },
    ],
  },
];

export function AdaptableShowcase() {
  const [activeId, setActiveId] = useState<AdaptTab["id"]>("exterior");
  const [activePinIndex, setActivePinIndex] = useState(0);

  const active = TABS.find((t) => t.id === activeId) ?? TABS[0];
  const activeHotspot = active.hotspots[activePinIndex] ?? active.hotspots[0];

  function handleTabChange(id: AdaptTab["id"]) {
    setActiveId(id);
    setActivePinIndex(0);
  }

  return (
    <section className="bg-[#F4F1EA] py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header + Mode Tabs */}
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#C24127]">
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
              className="inline-flex flex-wrap gap-1 rounded-full border border-black/10 bg-white p-1.5 self-start shadow-xs"
            >
              {TABS.map((tab) => {
                const isSelected = tab.id === activeId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleTabChange(tab.id)}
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

        {/* Panoramic Interactive Architectural Stage */}
        <Reveal delay={0.08}>
          <div className="relative overflow-hidden rounded-[32px] lg:rounded-[40px] bg-[#0F1319] text-white min-h-[540px] sm:min-h-[580px] lg:min-h-[620px] flex flex-col justify-between shadow-xl">
            {/* Full-Bleed Image Backdrop */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
                className="absolute inset-0"
              >
                <Image
                  src={active.image}
                  alt={active.alt}
                  fill
                  className="object-cover"
                  sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/95 via-[#0F1319]/25 to-[#0B0F14]/35" />
              </motion.div>
            </AnimatePresence>

            {/* Interactive Hotspot Pins on Image */}
            <div className="relative z-10 flex-1 min-h-[260px] sm:min-h-[310px]">
              <div className="p-6 sm:p-8 flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0F1319]/70 px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-widest text-[#B9FA2D] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#B9FA2D] beacon-dot" />
                  {active.eyebrow} · Click pins to inspect
                </span>
              </div>

              {active.hotspots.map((spot, idx) => {
                const isPinActive = idx === activePinIndex;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActivePinIndex(idx)}
                    style={{ top: spot.top, left: spot.left }}
                    aria-label={`Inspect ${spot.label}`}
                    className={`hidden md:flex absolute -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition-all cursor-pointer ${
                      isPinActive
                        ? "border-[#B9FA2D] bg-[#B9FA2D] text-[#131820] scale-105 shadow-lg z-20"
                        : "border-white/30 bg-[#0F1319]/75 text-white hover:border-[#B9FA2D] z-10"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isPinActive ? "bg-[#131820]" : "bg-[#B9FA2D] beacon-dot"
                      }`}
                    />
                    <span className="whitespace-nowrap font-mono text-[11px] font-semibold">
                      0{idx + 1} · {spot.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Frosted Architectural Dock */}
            <div className="relative z-10 p-4 sm:p-6 lg:p-8">
              <div className="grid gap-6 lg:grid-cols-12 items-end rounded-[24px] border border-white/15 bg-[#0F1319]/82 p-6 sm:p-8 backdrop-blur-md">
                <div className="lg:col-span-6 space-y-3">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
                    >
                      <h3 className="text-2xl sm:text-4xl font-semibold tracking-tight text-white leading-[1.08]">
                        {active.sansTitle}{" "}
                        <span
                          style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                          className="italic font-semibold text-[#B9FA2D]"
                        >
                          {active.serifTitle}
                        </span>
                      </h3>
                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/75 max-w-xl">
                        {active.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Right: Active Hotspot Detail + Spec Pills + CTA */}
                <div className="lg:col-span-6 flex flex-col justify-between gap-5">
                  <div className="flex flex-wrap gap-2">
                    {active.hotspots.map((spot, idx) => {
                      const selected = idx === activePinIndex;
                      return (
                        <button
                          key={spot.id}
                          type="button"
                          onClick={() => setActivePinIndex(idx)}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-mono transition-colors cursor-pointer ${
                            selected
                              ? "border-[#B9FA2D] bg-[#B9FA2D]/15 text-[#B9FA2D]"
                              : "border-white/15 bg-white/5 text-white/70 hover:text-white"
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {spot.label}
                        </button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeHotspot.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, ease: ARCHITECTURAL_EASE }}
                      className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/85"
                    >
                      <span className="font-mono text-xs text-[#B9FA2D] mr-2">
                        0{activePinIndex + 1} ·
                      </span>
                      {activeHotspot.detail}
                    </motion.div>
                  </AnimatePresence>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href="/services/bespoke-design"
                      className="group inline-flex items-center gap-3 rounded-full bg-[#B9FA2D] py-2.5 pl-6 pr-2.5 text-sm font-semibold text-[#131820] transition-transform hover:scale-[1.03]"
                    >
                      <span>Customize Finishes</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>

                    <Link
                      href="/homes"
                      className="text-xs font-mono uppercase tracking-wider text-white/70 hover:text-[#B9FA2D] transition-colors"
                    >
                      View 1–3 Bed Specs →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
