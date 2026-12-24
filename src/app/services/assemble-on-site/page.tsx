import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import {
  Reveal,
  HeroBackdropMotion,
  HeroEntrance,
  StaggerGrid,
  StaggerItem,
  HoverLiftCard,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Assemble Pre-Fabricated Kits On Site in Jamaica",
  description:
    "Professional on-site erection, foundation coordination, MEP installation, and post-build maintenance for pre-fabricated home kits across all 14 parishes of Jamaica.",
};

const ASSEMBLY_PHASES = [
  {
    num: "01",
    phase: "WEEK 1–2 (PRE-ARRIVAL)",
    title: "Site Prep & Pier/Slab Foundation",
    detail:
      "While your container sails, we coordinate with your mason or dispatch our crew to pour concrete piers or reinforced slab-on-grade to exact tolerances.",
  },
  {
    num: "02",
    phase: "DAY 1–3 ON-SITE",
    title: "Port Clearance, Haulage & Layout",
    detail:
      "Containers are trucked from Kingston or Montego Bay straight to your plot, offloaded by crane, and anchor plates are laser-leveled on the cured pad.",
  },
  {
    num: "03",
    phase: "DAY 4–14 ON-SITE",
    title: "Steel Frame & Weather-Tight Lock-Up",
    detail:
      "Numbered G550 steel cassettes, trusses, insulated wall panels, standing-seam roof sheets, and impact windows bolt into a storm-tight shell.",
  },
  {
    num: "04",
    phase: "WEEKS 3–6",
    title: "MEP Rough-In, Finishes & Handover",
    detail:
      "Licensed electricians and plumbers finish 110V/220V wiring, solar prep, bath wet-rooms, cabinetry, flooring, and veranda decking with full warranty.",
  },
];

export default function AssembleOnSitePage() {
  return (
    <div className="bg-white">
      {/* 1. Cinematic Full-Bleed Architectural Hero */}
      <section className="mx-auto max-w-[1440px] px-3 pt-2 pb-10 sm:px-8 sm:pt-3 sm:pb-12 lg:px-12 lg:pt-5">
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] lg:rounded-[36px] bg-[#0F1319] text-white min-h-[460px] sm:min-h-[550px] flex flex-col justify-between">
          <HeroBackdropMotion>
            <Image
              src="/images/framer-crane-sunset.jpg"
              alt="Crane lowering pre-fabricated home module onto prepared foundation at golden hour"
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
                Service 02 · Islandwide On-Site Assembly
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
                className="rounded-full bg-[#B9FA2D] px-2 py-1.5 sm:px-3.5 sm:py-1 text-center text-[10px] sm:text-xs font-mono font-semibold text-[#131820] whitespace-nowrap"
              >
                02 ASSEMBLY
              </Link>
              <Link
                href="/services/bespoke-design"
                className="rounded-full px-2 py-1.5 sm:px-3.5 sm:py-1 text-center text-[10px] sm:text-xs font-mono font-semibold text-white/75 hover:text-white transition-colors whitespace-nowrap"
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
                      ASSEMBLE KITS
                    </span>
                    <span
                      style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                      className="mt-1 block text-[30px] sm:text-5xl lg:text-[60px] font-semibold italic text-[#B9FA2D]"
                    >
                      On Site in Jamaica.
                    </span>
                  </h1>
                </HeroEntrance>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <HeroEntrance delay={0.2}>
                  <p className="text-sm sm:text-base leading-relaxed text-white/85">
                    Once your kit clears port, our specialized crews manage haulage, steel erection, roofing, utilities, interior finishes, and long-term maintenance across all 14 parishes.
                  </p>
                </HeroEntrance>

                <HeroEntrance delay={0.26}>
                  <div className="flex flex-col sm:flex-row sm:flex-nowrap items-stretch sm:items-center gap-2.5">
                    <Link
                      href="/contact?service=assemble-on-site"
                      className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2 xl:gap-2.5 rounded-full bg-[#B9FA2D] py-2 pl-4 xl:pl-5 pr-2 text-xs xl:text-sm font-semibold text-[#131820] whitespace-nowrap transition-transform hover:scale-[1.03]"
                    >
                      <span>Book Site Check</span>
                      <span className="flex h-7 w-7 xl:h-8 xl:w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
                      </span>
                    </Link>
                    <Link
                      href="/homes"
                      className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2 xl:gap-2.5 rounded-full bg-white py-2 pl-4 xl:pl-5 pr-2 text-xs xl:text-sm font-semibold text-[#131820] whitespace-nowrap transition-transform hover:scale-[1.02]"
                    >
                      <span>Turnkey Pricing</span>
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
                    Coverage
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-semibold text-white">All 14 Parishes</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    Shell Lock-Up
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-semibold text-white">7–22 Working Days</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    Build Options
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-semibold text-white">Lock-Up or Full Turnkey</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    Aftercare
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-mono font-semibold text-[#B9FA2D]">
                    10-Year Frame Warranty
                  </dd>
                </div>
              </dl>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* 2. Predictable Build Schedule */}
      <section className="py-12 sm:py-16 lg:py-24 bg-[#F4F1EA]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8 sm:mb-12">
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#C24127] mb-2">
                  Predictable Build Schedule
                </div>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                  From Container Delivery to{" "}
                  <span
                    style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                    className="italic font-semibold"
                  >
                    Move-In Ready.
                  </span>
                </h2>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#525866]">
                <Clock className="h-4 w-4 text-[#C24127]" />
                3× Faster Than Block Build
              </span>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-5 md:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {ASSEMBLY_PHASES.map((item) => (
              <StaggerItem key={item.title} className="flex">
                <HoverLiftCard className="w-full flex">
                  <div className="flex flex-1 flex-col justify-between rounded-[24px] sm:rounded-[28px] border border-black/8 bg-white p-5 sm:p-7 shadow-xs transition-shadow hover:shadow-md">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#131820] text-xs font-mono font-bold text-[#B9FA2D]">
                          {item.num}
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#C24127]">
                          {item.phase}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-[#131820]">{item.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#525866]">{item.detail}</p>
                    </div>
                  </div>
                </HoverLiftCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Two Assembly Packages (Clean Light & Dark Split on White Backdrop) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-8 sm:mb-12">
              <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#C24127] mb-2">
                Flexible Scope
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                Choose Lock-Up Only or Full{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  Turnkey Handover.
                </span>
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-6 lg:grid-cols-2">
            <StaggerItem className="flex">
              <HoverLiftCard className="w-full flex">
                <div className="flex flex-1 flex-col justify-between rounded-[24px] sm:rounded-[32px] border border-black/10 bg-[#F4F1EA] p-5 sm:p-10">
                  <div className="space-y-5">
                    <div className="text-xs font-mono uppercase tracking-widest text-[#C24127]">
                      Tier 01 · Structural Shell Erection
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-[#131820]">
                      Weather-Tight Lock-Up Package
                    </h3>
                    <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
                      Ideal if you have local finishing trades for tiling or cabinetry, but want factory-trained specialists to bolt and seal the hurricane-rated shell.
                    </p>
                    <ul className="space-y-3 border-t border-black/10 pt-5 text-sm text-[#131820]">
                      {[
                        "Port-to-plot container transport & crane offload",
                        "Full steel portal frame, roof trusses & hold-down anchoring",
                        "Insulated wall/roof panel installation & weather sealing",
                        "Exterior hurricane windows, sliding doors & standing-seam roof",
                      ].map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#131820] fill-[#B9FA2D]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-6 border-t border-black/10">
                    <Link
                      href="/contact?service=assemble-on-site"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#131820] hover:text-[#C24127]"
                    >
                      Request Shell Lock-Up Quote →
                    </Link>
                  </div>
                </div>
              </HoverLiftCard>
            </StaggerItem>

            <StaggerItem className="flex">
              <HoverLiftCard className="w-full flex">
                <div className="flex flex-1 flex-col justify-between rounded-[24px] sm:rounded-[32px] bg-[#131820] p-5 sm:p-10 text-white shadow-xl">
                  <div className="space-y-5">
                    <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B9FA2D]">
                      <ShieldCheck className="h-4 w-4" />
                      Tier 02 · Complete Turnkey Handover (Most Popular)
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-white">
                      Keys-in-Hand Islandwide Build
                    </h3>
                    <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                      Our end-to-end solution for Jamaican families and overseas diaspora investors. Step into a clean, commissioned home ready for furniture.
                    </p>
                    <ul className="space-y-3 border-t border-white/12 pt-5 text-sm text-white/90">
                      {[
                        "Everything in Tier 01 Structural Lock-Up",
                        "Licensed 110V/220V electrical, plumbing, septic & utility tie-in",
                        "Full kitchen installation, tiled bathrooms, flooring & interior trim",
                        "Veranda deck build, solar/cistern commissioning & 10-year warranty",
                      ].map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#B9FA2D]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 sm:mt-8 pt-6 border-t border-white/12">
                    <Link
                      href="/contact?service=assemble-on-site"
                      className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-3 rounded-full bg-[#B9FA2D] py-2.5 pl-5 sm:pl-6 pr-2.5 text-sm font-semibold text-[#131820] transition-transform hover:scale-[1.02]"
                    >
                      <span>Book Turnkey Consultation</span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>
                  </div>
                </div>
              </HoverLiftCard>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
}
