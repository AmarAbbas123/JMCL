import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Minus, Wrench, Ship, Hammer, Compass } from "lucide-react";
import { CORE_SERVICES } from "@/data/services";
import {
  Reveal,
  HeroBackdropMotion,
  HeroEntrance,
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
      <section className="mx-auto max-w-[1440px] px-3 pt-2 pb-10 sm:px-8 sm:pt-3 sm:pb-12 lg:px-12 lg:pt-5">
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] lg:rounded-[36px] bg-[#0F1319] text-white min-h-[460px] sm:min-h-[550px] flex flex-col justify-between">
          <HeroBackdropMotion>
            <Image
              src="/images/framer-factory-build.jpg"
              alt="Precision factory manufacturing of pre-fabricated modular homes"
              fill
              priority
              className="object-cover object-center opacity-70"
              sizes="100vw"
            />
          </HeroBackdropMotion>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F14]/92 via-[#0F1319]/60 to-[#0F1319]/65 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/95 via-transparent to-[#0B0F14]/45 pointer-events-none" />

          {/* Top Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 sm:gap-4 px-5 pt-5 sm:px-12 sm:pt-9 lg:px-14">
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
          <div className="relative z-10 px-5 pb-6 pt-8 sm:px-12 sm:pb-10 sm:pt-10 lg:px-14 lg:pb-12 space-y-6 sm:space-y-8">
            <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <HeroEntrance delay={0.12}>
                  <h1 className="text-white leading-[0.98] tracking-tight">
                    <span className="block text-[30px] sm:text-5xl lg:text-[60px] font-bold uppercase tracking-[-0.02em]">
                      SUPPLY. ASSEMBLE.
                    </span>
                    <span
                      style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                      className="mt-1 block text-[30px] sm:text-5xl lg:text-[60px] font-semibold italic text-[#B9FA2D]"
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
                  <div className="flex flex-col sm:flex-row sm:flex-nowrap items-stretch sm:items-center gap-2.5">
                    <Link
                      href="/contact"
                      className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2 xl:gap-2.5 rounded-full bg-[#B9FA2D] py-2 pl-4 xl:pl-5 pr-2 text-xs xl:text-sm font-semibold text-[#131820] whitespace-nowrap transition-transform hover:scale-[1.03]"
                    >
                      <span>Start Your Project</span>
                      <span className="flex h-7 w-7 xl:h-8 xl:w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
                      </span>
                    </Link>
                    <Link
                      href="/homes"
                      className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2 xl:gap-2.5 rounded-full bg-white py-2 pl-4 xl:pl-5 pr-2 text-xs xl:text-sm font-semibold text-[#131820] whitespace-nowrap transition-transform hover:scale-[1.02]"
                    >
                      <span>Explore Kits</span>
                      <span className="flex h-7 w-7 xl:h-8 xl:w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
                      </span>
                    </Link>
                  </div>
                </HeroEntrance>
              </div>
            </div>

            {/* Quick Service Strip */}
            <HeroEntrance delay={0.32}>
              <div className="grid gap-2 sm:gap-3 sm:grid-cols-3 rounded-2xl border border-white/15 bg-[#0F1319]/75 p-2 sm:p-3 backdrop-blur-md">
                {CORE_SERVICES.map((s) => (
                  <Link
                    key={s.slug}
                    href={s.href}
                    className="group flex items-center justify-between rounded-xl px-3.5 sm:px-4 py-2 sm:py-2.5 transition-colors hover:bg-white/10"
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

      {/* 2. Three Core Services — Alternating 2-Column Architectural Showcase */}
      <section className="bg-[#F4F1EA] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 space-y-6 sm:space-y-10">
          {CORE_SERVICES.map((service, idx) => {
            const Icon = idx === 0 ? Ship : idx === 1 ? Hammer : Compass;
            return (
              <Reveal key={service.slug} delay={idx * 0.06}>
                <HoverLiftCard>
                  <article className="group grid gap-5 sm:gap-8 lg:grid-cols-12 items-center rounded-[24px] sm:rounded-[32px] border border-black/10 bg-white p-4 sm:p-8 lg:p-10 shadow-xs transition-shadow hover:shadow-lg">
                    <div
                      className={`lg:col-span-6 relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#EAE5DA] ${
                        idx % 2 === 1 ? "lg:order-2" : ""
                      }`}
                    >
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                      <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#131820] px-4 py-1.5 text-xs font-mono font-semibold text-[#B9FA2D]">
                        <Icon className="h-3.5 w-3.5" />
                        SERVICE {service.number}
                      </div>
                    </div>

                    <div className={`lg:col-span-6 space-y-4 sm:space-y-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                      <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#131820]">
                        {service.title}
                      </h2>
                      <p className="text-sm sm:text-base leading-relaxed text-[#525866]">{service.summary}</p>
                      <ul className="space-y-2.5 pt-2">
                        {service.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5 text-sm text-[#131820]">
                            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#131820] fill-[#B9FA2D]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-3 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                        <Link
                          href={service.href}
                          className="group/btn inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2.5 rounded-full bg-[#131820] py-2.5 pl-5 sm:pl-6 pr-2.5 text-sm font-semibold text-white hover:bg-[#272D36] transition-colors"
                        >
                          <span>{service.ctaLabel}</span>
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#B9FA2D] text-[#131820] transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </Link>
                        <Link
                          href={`/contact?service=${service.slug}`}
                          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-black/15 bg-[#F9F8F4] px-6 py-3 text-sm font-semibold text-[#131820] hover:bg-[#F4F1EA]"
                        >
                          Request Quote
                        </Link>
                      </div>
                    </div>
                  </article>
                </HoverLiftCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 3. Light Scope Comparison Matrix */}
      <section id="compare-services" className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-16">
          <Reveal>
            <div className="max-w-2xl mb-6 sm:mb-8">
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

            <div className="overflow-x-auto rounded-[20px] sm:rounded-[28px] border border-black/10 bg-[#F9F8F4]">
              <table className="w-full text-left text-xs sm:text-sm min-w-[560px]">
                <thead className="border-b border-black/10 bg-[#F4F1EA] text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#131820]">
                  <tr>
                    <th className="px-4 py-3 sm:px-6 sm:py-4">Deliverable</th>
                    <th className="px-4 py-3 sm:px-6 sm:py-4 text-center">01 · Supply to Port</th>
                    <th className="px-4 py-3 sm:px-6 sm:py-4 text-center">02 · Assemble On-Site</th>
                    <th className="px-4 py-3 sm:px-6 sm:py-4 text-center">03 · Bespoke Design</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/8">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature} className="hover:bg-white transition-colors">
                      <td className="px-4 py-3 sm:px-6 sm:py-4 font-semibold text-[#131820]">{row.feature}</td>
                      {[row.port, row.assembly, row.bespoke].map((included, i) => (
                        <td key={i} className="px-4 py-3 sm:px-6 sm:py-4 text-center">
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
            <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 items-center rounded-[24px] sm:rounded-[32px] border border-black/10 bg-[#F4F1EA] p-5 sm:p-10 lg:p-12">
              <div className="lg:col-span-6 relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#EAE5DA]">
                <Image
                  src="/images/modora-wide-interior.jpg"
                  alt="Double-height modular kitchen and living interior maintained for coastal living"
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
                    className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-3 rounded-full bg-[#131820] py-2.5 pl-5 sm:pl-6 pr-2.5 text-xs sm:text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
                  >
                    <span>Inquire About Maintenance Plans</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B9FA2D] text-[#131820] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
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
