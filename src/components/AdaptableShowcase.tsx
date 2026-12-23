"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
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
      "Galvanized steel framing paired with insulated panels, deep veranda eaves, and impact glazing keeps interiors cool and storm-ready.",
    image: "/images/completed-solar.jpg",
    alt: "Modern Jamaican modular home exterior with solar panels and hardwood veranda",
    hotspots: [
      {
        id: "roof",
        label: "Solar Standing-Seam Roof",
        detail: "24-gauge seam profile pre-clamped for 3kW–8kW solar & rainwater harvesting.",
        top: "30%",
        left: "56%",
      },
      {
        id: "veranda",
        label: "Shaded Hardwood Veranda",
        detail: "4ft deep overhangs cut direct Caribbean solar heat gain naturally.",
        top: "68%",
        left: "32%",
      },
      {
        id: "frame",
        label: "G550 Steel Chassis",
        detail: "160+ mph hurricane wind-rated, zero termite risk, and salt-air coated.",
        top: "54%",
        left: "76%",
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
      "Vaulted insulated ceilings, waterproof architectural flooring, and wide veranda sliders create bright, breezy spaces for Jamaican living.",
    image: "/images/framer-interior-movein.jpg",
    alt: "Open-plan modular home living and dining interior with floor-to-ceiling glazing",
    hotspots: [
      {
        id: "ceiling",
        label: "Insulated Vaulted Ceiling",
        detail: "High-R thermal core keeps daytime indoor temperatures noticeably cooler.",
        top: "26%",
        left: "58%",
      },
      {
        id: "kitchen",
        label: "Moisture-Sealed Kitchen",
        detail: "Marine-grade cabinetry, stone island counter & matte coastal fixtures.",
        top: "64%",
        left: "82%",
      },
      {
        id: "glazing",
        label: "Hurricane Impact Sliders",
        detail: "Multi-point locking glass doors opening seamlessly to outdoor living.",
        top: "52%",
        left: "30%",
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
      "Every beam, truss, and insulated panel is CNC-labeled at the factory and loaded into 40ft containers for Kingston or Montego Bay.",
    image: "/images/framer-trailers-yard.jpg",
    alt: "Pre-fabricated modular home units staged for transport and port shipping",
    hotspots: [
      {
        id: "containers",
        label: "1–2 Container Fit",
        detail: "1-Bed fits in one 40ft HC container; 2 & 3-Bed ship cleanly in 1–2 units.",
        top: "42%",
        left: "62%",
      },
      {
        id: "steel",
        label: "Barcoded G550 Bundles",
        detail: "Every beam and wall cassette maps directly to stamped erection plans.",
        top: "68%",
        left: "34%",
      },
      {
        id: "port",
        label: "Kingston & MoBay Delivery",
        detail: "Full CIF shipping manifest, HS codes, and customs documentation included.",
        top: "30%",
        left: "78%",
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
    <section className="bg-[#F4F1EA] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Section Header + Mode Tabs */}
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-7 sm:mb-8">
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
              className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto gap-1 rounded-full border border-black/10 bg-white p-1 sm:p-1.5 self-start shadow-xs"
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
                    className={`relative z-10 rounded-full px-2 py-2 sm:px-4 text-[10px] sm:text-xs font-mono font-semibold tracking-wider text-center truncate transition-colors cursor-pointer ${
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

        {/* Clean Two-Zone Architectural Stage (Top Photo Canvas + Bottom Dock) */}
        <Reveal delay={0.08}>
          <div className="overflow-hidden rounded-[24px] sm:rounded-[28px] lg:rounded-[36px] border border-black/10 bg-[#0F1319] text-white shadow-xl">
            {/* Upper Interactive Photo Canvas (Unobstructed) */}
            <div className="relative h-[230px] sm:h-[360px] lg:h-[430px] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: ARCHITECTURAL_EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={active.image}
                    alt={active.alt}
                    fill
                    className="object-cover"
                    sizes="100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F1319] via-transparent to-[#0B0F14]/35" />
                </motion.div>
              </AnimatePresence>

              {/* Top-left Eyebrow Pill */}
              <div className="relative z-10 p-4 sm:p-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0F1319]/75 px-3 py-1 sm:px-3.5 sm:py-1.5 text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-[#B9FA2D] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#B9FA2D] beacon-dot" />
                  <span className="hidden md:inline">{active.eyebrow} · Click pins to inspect</span>
                  <span className="md:hidden">{active.eyebrow}</span>
                </span>
              </div>

              {/* Cleanly Positioned Hotspot Pins */}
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
                        : "border-white/30 bg-[#0F1319]/80 text-white hover:border-[#B9FA2D] z-10"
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

            {/* Sleek Compact Architectural Control Dock Below Image */}
            <div className="border-t border-white/10 bg-[#131820] px-5 py-5 sm:px-8 sm:py-7">
              <div className="grid gap-5 sm:gap-6 lg:grid-cols-12 items-center">
                <div className="lg:col-span-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
                    >
                      <h3 className="text-xl sm:text-3xl font-semibold tracking-tight text-white leading-[1.12]">
                        {active.sansTitle}{" "}
                        <span
                          style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                          className="italic font-semibold text-[#B9FA2D]"
                        >
                          {active.serifTitle}
                        </span>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/70">
                        {active.description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Right: Active Pin Callout + Action */}
                <div className="lg:col-span-7 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
                  {/* Mobile-only compact pin step dots (keeps desktop uncluttered) */}
                  <div className="flex md:hidden items-center gap-2 pb-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-white/50 mr-1">
                      Inspect:
                    </span>
                    {active.hotspots.map((spot, idx) => (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActivePinIndex(idx)}
                        className={`rounded-full px-2.5 py-1 text-[11px] font-mono font-semibold transition-colors cursor-pointer ${
                          idx === activePinIndex
                            ? "bg-[#B9FA2D] text-[#131820]"
                            : "bg-white/10 text-white/70"
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeHotspot.id}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
                        className="space-y-1"
                      >
                        <div className="text-xs font-mono uppercase tracking-wider text-[#B9FA2D]">
                          0{activePinIndex + 1} · {activeHotspot.label}
                        </div>
                        <div className="text-sm text-white/85 leading-relaxed">
                          {activeHotspot.detail}
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    <Link
                      href="/services/bespoke-design"
                      className="group shrink-0 inline-flex items-center justify-between sm:justify-start gap-2.5 rounded-full bg-[#B9FA2D] py-2.5 pl-5 pr-2.5 text-xs sm:text-sm font-semibold text-[#131820] transition-transform hover:scale-[1.03] w-full sm:w-auto"
                    >
                      <span>Customize Finishes</span>
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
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
