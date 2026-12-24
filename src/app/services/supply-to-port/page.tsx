import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Ship, FileCheck2, Anchor } from "lucide-react";
import { HOME_MODELS } from "@/data/homes";
import { KitEstimator } from "@/components/KitEstimator";
import {
  Reveal,
  HeroBackdropMotion,
  HeroEntrance,
  StaggerGrid,
  StaggerItem,
  HoverLiftCard,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Supply Pre-Fabricated Home Kits to Jamaica Port",
  description:
    "Order ready-to-assemble 1-Bed, 2-Bed, and 3-Bed pre-fabricated steel home kits shipped directly to Kingston Freeport or Port of Montego Bay.",
};

export default function SupplyToPortPage() {
  return (
    <div className="bg-white">
      {/* 1. Cinematic Full-Bleed Architectural Hero */}
      <section className="mx-auto max-w-[1440px] px-3 pt-2 pb-10 sm:px-8 sm:pt-3 sm:pb-12 lg:px-12 lg:pt-5">
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] lg:rounded-[36px] bg-[#0F1319] text-white min-h-[460px] sm:min-h-[550px] flex flex-col justify-between">
          <HeroBackdropMotion>
            <Image
              src="/images/service-port.jpg"
              alt="Containerized pre-fabricated home kits at Caribbean port"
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
                Service 01 · Port Kit Delivery
              </div>
            </HeroEntrance>

            <div className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto rounded-full border border-white/20 bg-[#0F1319]/65 p-1 backdrop-blur-md">
              <Link
                href="/services/supply-to-port"
                className="rounded-full bg-[#B9FA2D] px-2 py-1.5 sm:px-3.5 sm:py-1 text-center text-[10px] sm:text-xs font-mono font-semibold text-[#131820] whitespace-nowrap"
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
                      PRE-FAB HOME KITS
                    </span>
                    <span
                      style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                      className="mt-1 block text-[30px] sm:text-5xl lg:text-[60px] font-semibold italic text-[#B9FA2D]"
                    >
                      Shipped to Jamaica Port.
                    </span>
                  </h1>
                </HeroEntrance>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <HeroEntrance delay={0.2}>
                  <p className="text-sm sm:text-base leading-relaxed text-white/85">
                    Precision-manufactured 1, 2, and 3-bedroom steel kits flat-packed inside 40ft containers and delivered CIF directly to Kingston Freeport or Port of Montego Bay.
                  </p>
                </HeroEntrance>

                <HeroEntrance delay={0.26}>
                  <div className="flex flex-col sm:flex-row sm:flex-nowrap items-stretch sm:items-center gap-2.5">
                    <Link
                      href="/contact?service=supply-to-port"
                      className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2 xl:gap-2.5 rounded-full bg-[#B9FA2D] py-2 pl-4 xl:pl-5 pr-2 text-xs xl:text-sm font-semibold text-[#131820] whitespace-nowrap transition-transform hover:scale-[1.03]"
                    >
                      <span>Request Port Quote</span>
                      <span className="flex h-7 w-7 xl:h-8 xl:w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
                      </span>
                    </Link>
                    <a
                      href="#port-kits"
                      className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2 xl:gap-2.5 rounded-full bg-white py-2 pl-4 xl:pl-5 pr-2 text-xs xl:text-sm font-semibold text-[#131820] whitespace-nowrap transition-transform hover:scale-[1.02]"
                    >
                      <span>Compare Kits</span>
                      <span className="flex h-7 w-7 xl:h-8 xl:w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
                      </span>
                    </a>
                  </div>
                </HeroEntrance>
              </div>
            </div>

            {/* Frosted Metrics Bar */}
            <HeroEntrance delay={0.32}>
              <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 rounded-2xl border border-white/15 bg-[#0F1319]/75 p-3.5 sm:p-5 backdrop-blur-md">
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    Arrival Ports
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-semibold text-white">
                    Kingston & Montego Bay
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    Container Packing
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-semibold text-white">1–2 × 40ft High-Cube</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    Transit Lead Time
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-semibold text-white">7–9 Weeks Door-to-Port</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    CIF Kit Starting
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-mono font-semibold text-[#B9FA2D]">
                    From $38,500 USD
                  </dd>
                </div>
              </dl>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* 2. 1 Bed / 2 Bed / 3 Bed Architectural Poster Cards */}
      <section id="port-kits" className="py-12 sm:py-16 lg:py-24 bg-[#F4F1EA]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8 sm:mb-12">
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#C24127] mb-2">
                  Available Port Configurations
                </div>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                  Choose Your 1, 2, or 3{" "}
                  <span
                    style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                    className="italic font-semibold"
                  >
                    Bedroom Kit.
                  </span>
                </h2>
              </div>
              <Link
                href="/homes"
                className="text-sm font-semibold text-[#131820] hover:text-[#C24127] transition-colors"
              >
                Full model comparison →
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-6 lg:grid-cols-3">
            {HOME_MODELS.map((model, idx) => (
              <StaggerItem key={model.slug} className="flex">
                <HoverLiftCard className="w-full flex">
                  <Link
                    href={`/homes/${model.slug}`}
                    className="group relative flex flex-1 min-h-[360px] sm:min-h-[450px] flex-col justify-between overflow-hidden rounded-[24px] sm:rounded-[28px] border border-black/10 bg-[#0F1319] p-4 sm:p-5 shadow-md transition-all hover:shadow-xl"
                  >
                    <Image
                      src={model.image}
                      alt={model.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/95 via-[#0F1319]/25 to-[#0B0F14]/45" />

                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-white/20 bg-[#0F1319]/75 px-3 py-1 sm:px-3.5 sm:py-1.5 text-[10px] sm:text-[11px] font-mono font-semibold text-white backdrop-blur-md">
                        0{idx + 1} · {model.bedrooms} BEDROOM KIT
                      </span>
                      <span className="rounded-full bg-[#B9FA2D] px-3 py-1 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-mono font-bold text-[#131820]">
                        ${model.supplyPortPriceUsd.toLocaleString()} CIF
                      </span>
                    </div>

                    <div className="relative z-10 rounded-2xl border border-white/15 bg-[#0F1319]/82 p-4 sm:p-5 backdrop-blur-md transition-all duration-300 group-hover:border-[#B9FA2D]/50">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-[11px] font-mono uppercase tracking-widest text-white/65">
                            {model.containerFit}
                          </div>
                          <h3 className="mt-1 text-xl sm:text-2xl font-semibold text-white group-hover:text-[#B9FA2D] transition-colors">
                            {model.name}
                          </h3>
                        </div>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 group-hover:bg-[#B9FA2D] group-hover:text-[#131820] group-hover:rotate-12">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/12 pt-3.5 text-xs font-mono text-white/80">
                        <span>{model.areaSqFt.toLocaleString()} SQ FT</span>
                        <span className="text-white/30">·</span>
                        <span>{model.bathrooms} BATH</span>
                        <span className="text-white/30">·</span>
                        <span className="text-[#B9FA2D]">FLOOR PLAN & MANIFEST</span>
                      </div>
                    </div>
                  </Link>
                </HoverLiftCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Port Logistics & Light Estimator */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-16">
          <Reveal>
            <div className="grid gap-8 md:grid-cols-3 border-y border-black/10 py-10">
              <div className="space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#131820] text-[#B9FA2D]">
                  <Anchor className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-[#131820]">Kingston & Montego Bay Ports</h3>
                <p className="text-sm leading-relaxed text-[#525866]">
                  We route containers to whichever port minimizes your inland haulage—serving south & east parishes via Kingston, and north/west parishes via Montego Bay.
                </p>
              </div>
              <div className="space-y-3 md:border-l md:border-black/10 md:pl-8">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#131820] text-[#B9FA2D]">
                  <FileCheck2 className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-[#131820]">Customs & Engineering Pack</h3>
                <p className="text-sm leading-relaxed text-[#525866]">
                  Every shipment includes commercial invoice, itemized HS-coded packing list, Bill of Lading, and structural framing drawings for parish councils & brokers.
                </p>
              </div>
              <div className="space-y-3 md:border-l md:border-black/10 md:pl-8">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#131820] text-[#B9FA2D]">
                  <Ship className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-[#131820]">Builder-Ready Labeling</h3>
                <p className="text-sm leading-relaxed text-[#525866]">
                  Supplying a kit to your own Jamaican contractor? Every steel beam, truss, fastener box, and panel is numbered to match our step-by-step erection manual.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <KitEstimator />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
