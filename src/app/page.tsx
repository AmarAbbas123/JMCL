import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Ship, Hammer, Compass, Quote } from "lucide-react";
import { HOME_MODELS } from "@/data/homes";
import { CORE_SERVICES } from "@/data/services";
import { HeroSlider } from "@/components/HeroSlider";
import { CaribbeanAdvantage } from "@/components/CaribbeanAdvantage";
import { AdaptableShowcase } from "@/components/AdaptableShowcase";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  HoverLiftCard,
} from "@/components/motion/MotionPrimitives";

const SERVICE_SUMMARIES: Record<string, { copy: string; tag: string }> = {
  "supply-to-port": {
    copy: "Ready-to-assemble 1, 2 & 3-bedroom steel kits flat-packed and delivered CIF to Kingston or Montego Bay port.",
    tag: "Kingston & MoBay Ports",
  },
  "assemble-on-site": {
    copy: "Experienced Jamaican crews handle port haulage, foundation coordination, structural lock-up, and full turnkey finishing.",
    tag: "All 14 Parishes",
  },
  "bespoke-design": {
    copy: "End-to-end Design, Build, Ship & Assemble tailored for sloped hillside lots, coastal villas, or multi-unit builds.",
    tag: "Custom Architecture",
  },
};

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 1. Interactive Hero Slider */}
      <HeroSlider />

      {/* 2. Three Core Services */}
      <section className="py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-12">
              <div className="max-w-2xl">
                <div className="mb-2 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#525866]">
                  <span className="h-2 w-2 rounded-full bg-[#C24127]" />
                  Core Services
                </div>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                  Supply. Assemble.{" "}
                  <span
                    style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                    className="italic font-semibold"
                  >
                    Bespoke Design.
                  </span>
                </h2>
              </div>
              <p className="max-w-md text-sm sm:text-base text-[#525866]">
                Order a port-ready kit for your contractor, hire our islandwide erection crew, or commission a custom build from scratch.
              </p>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-6 lg:grid-cols-3">
            {CORE_SERVICES.map((service, idx) => {
              const Icon = idx === 0 ? Ship : idx === 1 ? Hammer : Compass;
              const info = SERVICE_SUMMARIES[service.slug];
              return (
                <StaggerItem key={service.slug} className="flex">
                  <HoverLiftCard className="w-full flex">
                    <Link
                      href={service.href}
                      className="group flex flex-1 flex-col overflow-hidden rounded-[28px] border border-black/10 bg-[#F9F8F4] transition-shadow hover:shadow-xl"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE5DA]">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 1024px) 100vw, 33vw"
                        />
                        <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#131820]/90 px-3.5 py-1.5 text-xs font-mono font-semibold text-[#B9FA2D] backdrop-blur-sm">
                          <Icon className="h-3.5 w-3.5" />
                          {service.number} · {info.tag}
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-7">
                        <div>
                          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#131820] group-hover:text-[#C24127] transition-colors">
                            {service.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-[#525866]">
                            {info.copy}
                          </p>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-black/8 pt-4 text-sm font-semibold text-[#131820]">
                          <span>{service.ctaLabel}</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>
                    </Link>
                  </HoverLiftCard>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Sleek Interactive Architectural Advantage Split */}
      <CaribbeanAdvantage />

      {/* 4. 1 Bed / 2 Bed / 3 Bed Home Kits */}
      <section className="bg-white py-12 sm:py-16 lg:py-24 text-[#131820]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#C24127]">
                  <span className="h-2 w-2 rounded-full bg-[#C24127]" />
                  Pre-Fabricated Kit Collection
                </div>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                  1, 2 & 3 Bedroom{" "}
                  <span
                    style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                    className="italic font-semibold text-[#131820]"
                  >
                    Homes.
                  </span>
                </h2>
              </div>
              <Link
                href="/homes"
                className="group inline-flex items-center gap-2.5 rounded-full border border-black/15 bg-[#F9F8F4] px-5 py-2.5 text-sm font-semibold text-[#131820] hover:bg-[#131820] hover:text-white transition-colors self-start"
              >
                <span>Compare All & Cost Estimator</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-6 lg:grid-cols-3">
            {HOME_MODELS.map((model, idx) => (
              <StaggerItem key={model.slug} className="flex">
                <HoverLiftCard className="w-full flex">
                  <Link
                    href={`/homes/${model.slug}`}
                    className="group relative flex flex-1 min-h-[390px] sm:min-h-[460px] lg:min-h-[500px] flex-col justify-between overflow-hidden rounded-[24px] sm:rounded-[28px] border border-black/10 bg-[#0F1319] p-4 sm:p-5 shadow-md transition-all hover:shadow-xl"
                  >
                    {/* Full-bleed Architectural Photo */}
                    <Image
                      src={model.image}
                      alt={model.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/95 via-[#0F1319]/25 to-[#0B0F14]/45 transition-opacity duration-300" />

                    {/* Top Floating Tags */}
                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-white/20 bg-[#0F1319]/75 px-3.5 py-1.5 text-[11px] font-mono font-semibold tracking-wider text-white backdrop-blur-md">
                        0{idx + 1} · {model.bedrooms} BEDROOM
                      </span>
                      <span className="rounded-full bg-[#B9FA2D] px-3.5 py-1.5 text-xs font-mono font-bold text-[#131820] shadow-sm">
                        ${model.supplyPortPriceUsd.toLocaleString()}
                      </span>
                    </div>

                    {/* Bottom Frosted Architectural Dock */}
                    <div className="relative z-10 rounded-2xl border border-white/15 bg-[#0F1319]/80 p-4 sm:p-5 backdrop-blur-md transition-all duration-300 group-hover:border-[#B9FA2D]/50 group-hover:bg-[#0F1319]/90">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-[11px] font-mono uppercase tracking-widest text-white/60">
                            {model.series}
                          </div>
                          <h3 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-white group-hover:text-[#B9FA2D] transition-colors">
                            {model.name}
                          </h3>
                        </div>

                        <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 group-hover:bg-[#B9FA2D] group-hover:text-[#131820] group-hover:rotate-12">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>

                      <div className="mt-3.5 sm:mt-4 flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-1 border-t border-white/12 pt-3 text-[11px] sm:text-xs font-mono text-white/80">
                        <span>{model.areaSqFt.toLocaleString()} SQ FT</span>
                        <span className="text-white/30">·</span>
                        <span>{model.bathrooms} BATH</span>
                        <span className="text-white/30">·</span>
                        <span>+{model.verandaSqFt} SF DECK</span>
                        <span className="text-white/30">·</span>
                        <span className="text-[#B9FA2D]">{model.assemblyDays.split(" ")[0]} DAYS</span>
                      </div>
                    </div>
                  </Link>
                </HoverLiftCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. Interactive Exterior / Interior / Port Kit Switcher */}
      <AdaptableShowcase />

      {/* 6. Interactive Animated 4-Step Process + Studio/Diaspora Feature Split */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 space-y-14 sm:space-y-20">
          <ProcessTimeline />

          <Reveal>
            <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 items-center rounded-[28px] sm:rounded-[36px] border border-black/10 bg-[#F4F1EA] p-5 sm:p-10 lg:p-12">
              <div className="lg:col-span-6 relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#EAE5DA]">
                <Image
                  src="/images/leadership-studio.jpg"
                  alt="Jamaica Pre-Fabricated Homes engineering and architecture team"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              <div className="lg:col-span-6 space-y-5 lg:pl-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C24127]">
                  <Quote className="h-4 w-4" />
                  Built for Homeowners & Diaspora
                </div>
                <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#131820] leading-[1.12]">
                  “Having our 2-bedroom kit arrive at Kingston port on schedule and bolted onto piers within two weeks saved us months of stress.”
                </h2>
                <p className="text-sm text-[#525866]">
                  — Marlon & Tanya W., Homeowners in St. Ann (Ocho Rios 920)
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full bg-[#131820] px-6 py-3 text-sm font-semibold text-white hover:bg-[#272D36] transition-colors"
                  >
                    Meet Our Team
                    <ArrowUpRight className="h-4 w-4 text-[#B9FA2D]" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3 text-sm font-semibold text-[#131820] hover:bg-[#EAE5DA]"
                  >
                    Book Free Consultation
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
