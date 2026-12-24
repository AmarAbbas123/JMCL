"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Factory,
  Ship,
  Hammer,
  Clock,
} from "lucide-react";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  HoverLiftCard,
} from "@/components/motion/MotionPrimitives";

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
  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Section Heading */}
      <Reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#C24127]">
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
            className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#131820] hover:text-[#C24127] transition-colors"
          >
            Start your project
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </Reveal>

      {/* Desktop Architectural Milestone Connector Rail */}
      <div className="hidden lg:grid grid-cols-4 gap-5 items-center pt-1">
        {STEPS.map((item, idx) => (
          <div key={item.step} className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[#F4F1EA] px-3 py-1 text-[11px] font-mono font-semibold text-[#131820] shrink-0">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#131820] text-[10px] text-[#B9FA2D]">
                {item.step}
              </span>
              <span>{item.phase}</span>
            </div>
            {idx < STEPS.length - 1 && (
              <div className="h-px flex-1 border-t border-dashed border-black/20" />
            )}
          </div>
        ))}
      </div>

      {/* 4-Column Light Visual Process Cards */}
      <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
        {STEPS.map((item) => {
          const StepIcon = item.Icon;
          return (
            <StaggerItem key={item.step} className="flex">
              <HoverLiftCard className="w-full flex">
                <article className="group flex flex-1 flex-col overflow-hidden rounded-[24px] border border-black/10 bg-[#F9F8F4] transition-shadow hover:shadow-lg">
                  {/* Framed Visual Preview */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE5DA]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                    <span className="absolute top-3 left-3 inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#131820] text-xs font-mono font-bold text-[#B9FA2D] shadow-sm">
                      {item.step}
                    </span>

                    <span className="absolute top-3 right-3 rounded-full border border-black/10 bg-white/95 px-2.5 py-1 text-[10px] font-mono font-semibold text-[#131820] backdrop-blur-md">
                      {item.phase}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 space-y-4">
                    <div className="space-y-2.5">
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#C24127]">
                        <StepIcon className="h-3.5 w-3.5 shrink-0" />
                        <span>{item.badge}</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-[#131820] leading-snug">
                        {item.title}
                      </h3>

                      <p className="text-xs sm:text-sm leading-relaxed text-[#525866]">
                        {item.summary}
                      </p>
                    </div>

                    <ul className="space-y-2 border-t border-black/8 pt-4">
                      {item.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs font-medium text-[#131820]"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#131820] fill-[#B9FA2D] mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </HoverLiftCard>
            </StaggerItem>
          );
        })}
      </StaggerGrid>

      {/* Bottom Summary & CTA Strip */}
      <Reveal delay={0.12}>
        <div className="flex flex-col gap-4 rounded-[24px] border border-black/10 bg-[#F4F1EA] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start sm:items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-black/10 text-[#C24127]">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <div className="text-sm sm:text-base font-semibold text-[#131820]">
                Typical Factory-to-Lockup Window: 9–12 Weeks
              </div>
              <div className="text-xs text-[#525866]">
                Fixed milestone schedule from Kingston or Montego Bay port arrival to handover.
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <Link
              href="/contact"
              className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2.5 rounded-full bg-[#131820] py-2.5 pl-5 pr-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
            >
              <span>Plan Your Build</span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#B9FA2D] text-[#131820] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
            <Link
              href="/services"
              className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#131820] hover:bg-[#EAE5DA] transition-colors"
            >
              All Services
            </Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
