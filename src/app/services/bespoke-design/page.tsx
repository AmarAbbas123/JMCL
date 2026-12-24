import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import {
  Reveal,
  HeroBackdropMotion,
  HeroEntrance,
  StaggerGrid,
  StaggerItem,
  HoverLiftCard,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Bespoke Design Service (Design / Build / Ship / Assemble)",
  description:
    "Custom pre-fabricated modular homes in Jamaica. End-to-end Design, Build, Ship, and Assemble tailored to your lot, lifestyle, and investment goals.",
};

const BESPOKE_WORKFLOW = [
  {
    num: "01",
    step: "PHASE 01 · DESIGN",
    title: "Architectural & Lot Study",
    desc: "We review your Jamaican survey diagram, hillside slope, trade-wind orientation, and brief to produce custom 3D renders and floor plans.",
  },
  {
    num: "02",
    step: "PHASE 02 · BUILD",
    title: "Precision Factory Fabrication",
    desc: "Your custom plan is translated into CNC-punched G550 steel modules, tailored insulated panels, and bespoke kitchen & glazing packages.",
  },
  {
    num: "03",
    step: "PHASE 03 · SHIP",
    title: "Containerized Port Delivery",
    desc: "Custom components are barcoded, crated, insured, and shipped smoothly to Kingston Freeport or Montego Bay with full engineering docs.",
  },
  {
    num: "04",
    step: "PHASE 04 · ASSEMBLE",
    title: "On-Site Erection & Care",
    desc: "Our islandwide crew builds your bespoke residence on-site, integrates solar or rainwater upgrades, and provides ongoing maintenance.",
  },
];

export default function BespokeDesignPage() {
  return (
    <div className="bg-white">
      {/* 1. Cinematic Full-Bleed Architectural Hero */}
      <section className="mx-auto max-w-[1440px] px-3 pt-2 pb-10 sm:px-8 sm:pt-3 sm:pb-12 lg:px-12 lg:pt-5">
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] lg:rounded-[36px] bg-[#0F1319] text-white min-h-[460px] sm:min-h-[550px] flex flex-col justify-between">
          <HeroBackdropMotion>
            <Image
              src="/images/framer-blueprint-model.jpg"
              alt="Bespoke architectural floor plan blueprint, 3D modular scale model and finish swatches"
              fill
              priority
              className="object-cover object-center opacity-70"
              sizes="100vw"
            />
          </HeroBackdropMotion>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F14]/92 via-[#0F1319]/60 to-[#0F1319]/65 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/95 via-transparent to-[#0B0F14]/45 pointer-events-none" />

          {/* Top Service Switcher */}
          <div className="relative z-10 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-3 sm:gap-4 px-5 pt-5 sm:px-12 sm:pt-9 lg:px-14">
            <HeroEntrance delay={0.05}>
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.16em] text-[#B9FA2D]">
                <span className="h-2 w-2 rounded-full bg-[#B9FA2D] beacon-dot" />
                Service 03 · Design / Build / Ship / Assemble
              </div>
            </HeroEntrance>

            <div className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto rounded-full border border-white/20 bg-[#0F1319]/65 p-1 backdrop-blur-md">
              <Link
                href="/services/supply-to-port"
                className="rounded-full px-2 py-1.5 sm:px-3.5 sm:py-1 text-center text-[10px] sm:text-xs font-mono font-semibold text-white/75 hover:text-white transition-colors whitespace-nowrap"
              >
                01 PORT KIT
              </Link>
              <Link
                href="/services/assemble-on-site"
                className="rounded-full px-2 py-1.5 sm:px-3.5 sm:py-1 text-center text-[10px] sm:text-xs font-mono font-semibold text-white/75 hover:text-white transition-colors whitespace-nowrap"
              >
                02 ASSEMBLY
              </Link>
              <Link
                href="/services/bespoke-design"
                className="rounded-full bg-[#B9FA2D] px-2 py-1.5 sm:px-3.5 sm:py-1 text-center text-[10px] sm:text-xs font-mono font-semibold text-[#131820] whitespace-nowrap"
              >
                03 BESPOKE
              </Link>
            </div>
          </div>

          {/* Main Asymmetric Content */}
          <div className="relative z-10 px-5 pb-6 pt-8 sm:px-12 sm:pb-10 sm:pt-10 lg:px-14 lg:pb-12 space-y-6 sm:space-y-8">
            <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <HeroEntrance delay={0.12}>
                  <h1 className="text-white leading-[0.98] tracking-tight">
                    <span className="block text-[30px] sm:text-5xl lg:text-[60px] font-bold uppercase tracking-[-0.02em]">
                      BESPOKE PRE-FAB
                    </span>
                    <span
                      style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                      className="mt-1 block text-[30px] sm:text-5xl lg:text-[60px] font-semibold italic text-[#B9FA2D]"
                    >
                      Design Service.
                    </span>
                  </h1>
                </HeroEntrance>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <HeroEntrance delay={0.2}>
                  <p className="text-sm sm:text-base leading-relaxed text-white/85">
                    Work directly with our architects and structural engineers to design, manufacture, ship, and assemble a custom prefabricated home around your land and lifestyle.
                  </p>
                </HeroEntrance>

                <HeroEntrance delay={0.26}>
                  <div className="flex flex-col sm:flex-row sm:flex-nowrap items-stretch sm:items-center gap-2.5">
                    <Link
                      href="/contact?service=bespoke-design&model=bespoke"
                      className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2 xl:gap-2.5 rounded-full bg-[#B9FA2D] py-2 pl-4 xl:pl-5 pr-2 text-xs xl:text-sm font-semibold text-[#131820] whitespace-nowrap transition-transform hover:scale-[1.03]"
                    >
                      <span>Start Bespoke Brief</span>
                      <span className="flex h-7 w-7 xl:h-8 xl:w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
                      </span>
                    </Link>
                    <Link
                      href="/homes"
                      className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2 xl:gap-2.5 rounded-full bg-white py-2 pl-4 xl:pl-5 pr-2 text-xs xl:text-sm font-semibold text-[#131820] whitespace-nowrap transition-transform hover:scale-[1.02]"
                    >
                      <span>Standard Kits</span>
                      <span className="flex h-7 w-7 xl:h-8 xl:w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
                      </span>
                    </Link>
                  </div>
                </HeroEntrance>
              </div>
            </div>

            {/* Frosted Metrics Bar */}
            <HeroEntrance delay={0.32}>
              <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 rounded-2xl border border-white/15 bg-[#0F1319]/75 p-3.5 sm:p-5 backdrop-blur-md">
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    Engineering
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-semibold text-white">Parametric Steel CAD</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    Lot Types
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-semibold text-white">Hillside, Coastal & Narrow</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    Multi-Unit
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-semibold text-white">Duplex & Eco-Resorts</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    Delivery Scope
                  </dt>
                  <dd className="mt-1 text-xs sm:text-base font-mono font-semibold text-[#B9FA2D]">
                    Design · Build · Ship · Assemble
                  </dd>
                </div>
              </dl>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* 2. Design / Build / Ship / Assemble 4-stage pipeline */}
      <section className="py-12 sm:py-16 lg:py-24 bg-[#F4F1EA]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-8 sm:mb-12">
              <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#C24127] mb-2">
                End-to-End Delivery
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                Design · Build · Ship ·{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  Assemble.
                </span>
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {BESPOKE_WORKFLOW.map((item) => (
              <StaggerItem key={item.step} className="flex">
                <HoverLiftCard className="w-full flex">
                  <div className="flex flex-1 flex-col justify-between rounded-[24px] sm:rounded-[28px] border border-black/8 bg-white p-5 sm:p-7 shadow-xs transition-shadow hover:shadow-md">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#131820] text-xs font-mono font-bold text-[#B9FA2D]">
                          {item.num}
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#C24127]">
                          {item.step}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-[#131820]">{item.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#525866]">{item.desc}</p>
                    </div>
                  </div>
                </HoverLiftCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Tailored Architecture Split (Light surface before dark footer) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 grid gap-8 sm:gap-10 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#C24127]">
              <Sparkles className="h-4 w-4" />
              Tailored Architecture
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820] leading-[1.06]">
              Custom Layouts, Sloped Lots &{" "}
              <span
                style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                className="italic font-semibold"
              >
                Hospitality Builds.
              </span>
            </h2>
            <p className="text-base leading-relaxed text-[#525866]">
              Because our cold-formed steel system is driven by parametric CAD software rather than fixed shipping containers, we are not limited to 8-foot box widths. Combine wide spans, two-story urban footprints, wrap-around decks, or clustered boutique cabins.
            </p>

            <div className="grid gap-3 sm:grid-cols-2 border-y border-black/10 py-6">
              {[
                "Custom 4+ bedroom & two-story plans",
                "Sloped hillside pier foundations",
                "Multi-unit Airbnb & eco-resort clusters",
                "Signature cedar, stone & metal claddings",
                "Plunge pool decks & outdoor kitchens",
                "Off-grid solar + rainwater autonomy",
              ].map((feat) => (
                <div key={feat} className="flex items-start gap-2.5 text-sm text-[#131820]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#131820] fill-[#B9FA2D]" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div>
              <Link
                href="/contact?service=bespoke-design&model=bespoke"
                className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-3 rounded-full bg-[#131820] py-2.5 pl-5 sm:pl-6 pr-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
              >
                <span>Book Architectural Consultation</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B9FA2D] text-[#131820] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] overflow-hidden rounded-[24px] sm:rounded-[32px] border border-black/10 bg-[#131820] shadow-xl">
              <Image
                src="/images/modora-tropical-villa.jpg"
                alt="Custom two-story tropical pre-fabricated residence surrounded by palms"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/80 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 rounded-2xl bg-[#0F1319]/85 p-3 sm:p-4 backdrop-blur-md border border-white/15 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <Layers className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#B9FA2D]" />
                  <span className="text-xs sm:text-sm font-medium leading-snug">
                    Send us your parish survey plan or rough sketch to begin
                  </span>
                </div>
                <Link
                  href="/contact?service=bespoke-design&model=bespoke"
                  className="text-[11px] sm:text-xs font-mono font-semibold text-[#B9FA2D] whitespace-nowrap hover:underline pl-6 sm:pl-0"
                >
                  BOOK STUDIO CALL →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
