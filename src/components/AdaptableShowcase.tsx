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
    label: "EXTERIOR SHELL",
    eyebrow: "Engineered for Caribbean Climate",
    title: "Hurricane-rated envelope with passive tropical shade.",
    description:
      "Every exterior panel pairs coastal marine-grade steel framing with thermally insulated cores, deep overhangs, and impact glass built to withstand Category 5 winds and salt air.",
    image: "/images/completed-solar.jpg",
    alt: "Modern Jamaican modular home exterior with solar panels and hardwood veranda",
    bullets: [
      { title: "G550 Galvanized Chassis", detail: "Zero termite risk, zero wood rot, 160+ mph wind uplift anchors" },
      { title: "Standing-Seam Solar Roof", detail: "Pre-engineered clamp profile for 3kW–8kW solar & rainwater gutters" },
      { title: "Deep Tropical Verandas", detail: "Hardwood deck & 4ft eaves cut direct solar heat gain naturally" },
      { title: "Coastal Salt-Air Cladding", detail: "Low-maintenance architectural finishes with 10-year structural warranty" },
    ],
  },
  {
    id: "interior",
    label: "INTERIOR LIVING",
    eyebrow: "Bright, Airy & Move-In Ready",
    title: "Open-plan comfort that feels larger than its footprint.",
    description:
      "Vaulted insulated ceilings, wide sliding glass doors, and cross-ventilation louvers let trade winds cool your living room while keeping humidity out.",
    image: "/images/interior-living.jpg",
    alt: "Bright open-plan interior of a Jamaican pre-fabricated modular home",
    bullets: [
      { title: "Open-Plan Core", detail: "Seamless flow from island kitchen to lounge and shaded veranda" },
      { title: "Moisture-Sealed Finishes", detail: "Waterproof SPC plank floors & marine-grade cabinetry" },
      { title: "Acoustic Privacy", detail: "Insulated interior partition walls keep bedrooms peaceful" },
      { title: "Pre-Wired 110V/220V MEP", detail: "Jamaica-compliant electrical chases & split-AC routing ready" },
    ],
  },
  {
    id: "kit",
    label: "KIT & PORT LOGISTICS",
    eyebrow: "Precision Containerized Delivery",
    title: "Flat-packed at the factory. Unloaded at Kingston or Montego Bay.",
    description:
      "Each home kit is CNC-punched, barcoded, and safely packed inside 40ft High-Cube containers so shipping costs stay low and on-site assembly stays predictable.",
    image: "/images/service-port.jpg",
    alt: "Containerized pre-fabricated steel home kits staged at Caribbean port",
    bullets: [
      { title: "Numbered Steel Components", detail: "Every beam, stud, and panel maps directly to your assembly drawings" },
      { title: "Direct Port Delivery", detail: "CIF delivery coordinated to Kingston Freeport or Montego Bay" },
      { title: "Supply-Only or Turnkey", detail: "Use your local contractor or hire our islandwide erection team" },
      { title: "Rapid 7–22 Day Lock-Up", detail: "Fraction of the timeline and waste of traditional block construction" },
    ],
  },
] as const;

export function AdaptableShowcase() {
  const [activeId, setActiveId] = useState<(typeof TABS)[number]["id"]>("exterior");
  const active = TABS.find((t) => t.id === activeId) ?? TABS[0];

  return (
    <section className="bg-[#F4F1EA] py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-12">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#131820]/70">
                <span className="h-2 w-2 rounded-full bg-[#C24127]" />
                What We Create
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                Designed to Adapt — Inside and Out.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Home design dimensions"
              className="inline-flex flex-wrap gap-1.5 rounded-full border border-black/10 bg-white p-1.5"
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

        <Reveal delay={0.08}>
          <div className="grid gap-8 lg:grid-cols-12 items-center rounded-[32px] border border-black/8 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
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
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.32, ease: ARCHITECTURAL_EASE }}
                  className="space-y-6"
                >
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-[#C24127] mb-2">
                      {active.eyebrow}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#131820]">
                      {active.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525866]">
                      {active.description}
                    </p>
                  </div>

                  <div className="grid gap-3 pt-2">
                    {active.bullets.map((b, idx) => (
                      <motion.div
                        key={b.title}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: idx * 0.05,
                          ease: ARCHITECTURAL_EASE,
                        }}
                        className="flex items-start gap-3 rounded-2xl border border-black/8 bg-[#F9F8F4] p-3.5"
                      >
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#131820] fill-[#B9FA2D] mt-0.5" />
                        <div>
                          <div className="text-sm font-semibold text-[#131820]">{b.title}</div>
                          <div className="text-xs text-[#525866] mt-0.5">{b.detail}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Link
                      href="/services/bespoke-design"
                      className="group inline-flex items-center gap-2 text-sm font-semibold text-[#131820] hover:text-[#C24127] transition-colors"
                    >
                      Explore customization & finishes
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
