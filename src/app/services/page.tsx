import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Minus, Wrench, Ship, Hammer, Compass } from "lucide-react";
import { CORE_SERVICES } from "@/data/services";
import {
  Reveal,
  HeroBackdropMotion,
  HeroEntrance,
  StaggerGrid,
  StaggerItem,
  HoverLiftCard,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Services — Port Kit Supply, On-Site Assembly & Bespoke Design",
  description:
    "Explore our three core services in Jamaica: supplying 1, 2 & 3-bed pre-fabricated home kits to port, assembling kits on site, and bespoke Design/Build/Ship/Assemble homes.",
};

const COMPARISON_ROWS = [
  {
    feature: "G550 Steel Frame & Insulated Panels",
    port: true,
    assembly: true,
    bespoke: true,
  },
  {
    feature: "CIF Ocean Freight to Kingston / MoBay",
    port: true,
    assembly: true,
    bespoke: true,
  },
  {
    feature: "Stamped Foundation & Framing Drawings",
    port: true,
    assembly: true,
    bespoke: true,
  },
  {
    feature: "Port-to-Plot Haulage & Crane Offload",
    port: false,
    assembly: true,
    bespoke: true,
  },
  {
    feature: "On-Site Erection, MEP & Interior Finishes",
    port: false,
    assembly: true,
    bespoke: true,
  },
  {
    feature: "Custom Floor Plan & Sloped Lot Engineering",
    port: false,
    assembly: false,
    bespoke: true,
  },
];

export default function ServicesOverviewPage() {
  return (
    <div className="bg-white">
      {/* 1. Cinematic Full-Bleed Architectural Hero */}
      <section className="mx-auto max-w-[1440px] px-4 pt-3 pb-12 sm:px-8 lg:px-12 lg:pt-5">
        <div className="relative overflow-hidden rounded-[28px] lg:rounded-[36px] bg-[#0F1319] text-white min-h-[500px] sm:min-h-[550px] flex flex-col justify-between">
          <HeroBackdropMotion>
            <Image
              src="/images/completed-solar.jpg"
              alt="Pre-fabricated modular home services in Jamaica"
              fill
              priority
              className="object-cover object-center opacity-70"
              sizes="100vw"
            />
          </HeroBackdropMotion>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F14]/92 via-[#0F1319]/60 to-[#0F1319]/65 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/95 via-transparent to-[#0B0F14]/45 pointer-events-none" />

          {/* Top Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-6 pt-7 sm:px-12 sm:pt-9 lg:px-14">
            <HeroEntrance delay={0.05}>
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.16em] text-[#B9FA2D]">
                <span className="h-2 w-2 rounded-full bg-[#B9FA2D] beacon-dot" />
                Complete Lifecycle Housing Services
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.1}>
              <a
                href="#compare-services"
                className="rounded-full border border-white/25 bg-[#0F1319]/65 px-4 py-1.5 text-xs font-mono uppercase tracking-wider text-white/90 backdrop-blur-md hover:bg-white hover:text-[#131820] transition-colors"
              >
                Compare Scope ↓
              </a>
            </HeroEntrance>
          </div>

          {/* Main Asymmetric Content */}
          <div className="relative z-10 px-6 pb-8 pt-10 sm:px-12 sm:pb-10 lg:px-14 lg:pb-12 space-y-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <HeroEntrance delay={0.12}>
                  <h1 className="text-white leading-[0.98] tracking-tight">
                    <span className="block text-4xl sm:text-6xl lg:text-[60px] font-bold uppercase tracking-[-0.02em]">
                      SUPPLY. ASSEMBLE.
                    </span>
                    <span
                      style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                      className="mt-1 block text-4xl sm:text-6xl lg:text-[60px] font-semibold italic text-[#B9FA2D]"
                    >
                      Bespoke & Maintain.
                    </span>
                  </h1>
                </HeroEntrance>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <HeroEntrance delay={0.2}>
                  <p className="text-sm sm:text-base leading-relaxed text-white/85">
                    Order a containerized kit to Kingston or Montego Bay, hire our Jamaican erection crew for turnkey assembly, or commission a bespoke build from blueprint to handover.
                  </p>
                </HeroEntrance>

                <HeroEntrance delay={0.26}>
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href="/contact"
                      className="group inline-flex items-center gap-3 rounded-full bg-[#B9FA2D] py-2.5 pl-6 pr-2.5 text-sm font-semibold text-[#131820] transition-transform hover:scale-[1.03]"
                    >
                      <span>Start Your Project</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>
                    <Link
                      href="/homes"
                      className="group inline-flex items-center gap-3 rounded-full bg-white py-2.5 pl-6 pr-2.5 text-sm font-semibold text-[#131820] transition-transform hover:scale-[1.02]"
                    >
                      <span>Explore 1–3 Bed Kits</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>
                  </div>
                </HeroEntrance>
              </div>
            </div>

            {/* Quick Service Strip */}
            <HeroEntrance delay={0.32}>
              <div className="grid gap-3 sm:grid-cols-3 rounded-2xl border border-white/15 bg-[#0F1319]/75 p-3 backdrop-blur-md">
                {CORE_SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    href={s.href}
                    className="group flex items-center justify-between rounded-xl px-4 py-2.5 transition-colors hover:bg-white/10"
                  >
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#B9FA2D]">
                        SERVICE {s.number}
                      </div>
                      <div className="text-sm font-semibold text-white group-hover:text-[#B9FA2D] transition-colors">
                        {s.shortTitle}
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-white/70 group-hover:text-[#B9FA2D]" />
                  </Link>
                ))}
              </div>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* 2. Three Core Services — Full-Bleed Architectural Poster Cards */}
      <section className="bg-[#F4F1EA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12">
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#C24127] mb-2">
                  Choose Your Service Path
                </div>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                  Three Ways We{" "}
                  <span
                    style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                    className="italic font-semibold"
                  >
                    Deliver.
                  </span>
                </h2>
              </div>
              <Link
                href="/homes"
                className="text-sm font-semibold text-[#131820] hover:text-[#C24127] transition-colors"
              >
                See 1–3 Bed pricing →
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-6 lg:grid-cols-3">
            {CORE_SERVICES.map((service, idx) => {
              const Icon = idx === 0 ? Ship : idx === 1 ? Hammer : Compass;
              return (
                <StaggerItem key={service.slug} className="flex">
                  <HoverLiftCard className="w-full flex">
                    <Link
                      href={service.href}
                      className="group relative flex flex-1 min-h-[480px] flex-col justify-between overflow-hidden rounded-[28px] border border-black/10 bg-[#0F1319] p-5 shadow-md transition-all hover:shadow-xl"
                    >
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/95 via-[#0F1319]/30 to-[#0B0F14]/45" />

                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0F1319]/75 px-3.5 py-1.5 text-[11px] font-mono font-semibold text-white backdrop-blur-md">
                          <Icon className="h-3.5 w-3.5 text-[#B9FA2D]" />
                          SERVICE {service.number}
                        </span>
                        <span className="rounded-full bg-[#B9FA2D] px-3 py-1 text-[11px] font-mono font-bold text-[#131820]">
                          EXPLORE
                        </span>
                      </div>

                      <div className="relative z-10 rounded-2xl border border-white/15 bg-[#0F1319]/82 p-5 backdrop-blur-md transition-all duration-300 group-hover:border-[#B9FA2D]/50">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-xl sm:text-2xl font-semibold text-white group-hover:text-[#B9FA2D] transition-colors leading-snug">
                            {service.shortTitle}
                          </h3>
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 group-hover:bg-[#B9FA2D] group-hover:text-[#131820] group-hover:rotate-12">
                            <ArrowUpRight className="h-4 w-4" />
                          </span>
                        </div>
                        <p className="mt-2.5 text-sm text-white/75 leading-relaxed line-clamp-3">
                          {service.summary}
                        </p>
                      </div>
                    </Link>
                  </HoverLiftCard>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Light Scope Comparison Matrix */}
      <section id="compare-services" className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-16">
          <Reveal>
            <div className="max-w-2xl mb-8">
              <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#C24127] mb-2">
                Scope Breakdown
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                Compare What’s{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  Included.
                </span>
              </h2>
            </div>

            <div className="overflow-x-auto rounded-[28px] border border-black/10 bg-[#F9F8F4]">
              <table className="w-full text-left text-sm min-w-[640px]">
                <thead className="border-b border-black/10 bg-[#F4F1EA] text-xs font-mono uppercase tracking-wider text-[#131820]">
                  <tr>
                    <th className="px-6 py-4">Deliverable</th>
                    <th className="px-6 py-4 text-center">01 · Supply to Port</th>
                    <th className="px-6 py-4 text-center">02 · Assemble On-Site</th>
                    <th className="px-6 py-4 text-center">03 · Bespoke Design</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/8">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="hover:bg-white transition-colors">
                      <td className="px-6 py-4 font-semibold text-[#131820]">{row.feature}</td>
                      {[row.port, row.assembly, row.bespoke].map((included, i) => (
                        <td key={i} className="px-6 py-4 text-center">
                          {included ? (
                            <CheckCircle2 className="mx-auto h-5 w-5 text-[#131820] fill-[#B9FA2D]" />
                          ) : (
                            <Minus className="mx-auto h-4 w-4 text-[#525866]/50" />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          {/* 4. Ongoing Maintenance Architectural Split (Light surface before dark footer) */}
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 items-center rounded-[32px] border border-black/10 bg-[#F4F1EA] p-6 sm:p-10 lg:p-12">
              <div className="lg:col-span-6 relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#EAE5DA]">
                <Image
                  src="/images/interior-living.jpg"
                  alt="Maintained modern modular home interior in Jamaica"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              <div className="lg:col-span-6 space-y-5 lg:pl-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#C24127]">
                  <Wrench className="h-4 w-4" />
                  Ongoing Islandwide Maintenance
                </div>
                <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#131820] leading-[1.08]">
                  Pre- & Post-Hurricane Care, Coatings &{" "}
                  <span
                    style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                    className="italic font-semibold"
                  >
                    Solar Servicing.
                  </span>
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#525866]">
                  Every JLCH home can be paired with annual coastal seal checks, roof anchor inspections, hardwood veranda re-oiling, and solar battery maintenance across all 14 parishes.
                </p>
                <div className="pt-1">
                  <Link
                    href="/contact?service=general"
                    className="group inline-flex items-center gap-3 rounded-full bg-[#131820] py-2.5 pl-6 pr-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
                  >
                    <span>Inquire About Maintenance Plans</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B9FA2D] text-[#131820] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
