import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Ship, Hammer, Compass } from "lucide-react";
import { HOME_MODELS } from "@/data/homes";
import { CORE_SERVICES } from "@/data/services";
import { HeroSlider } from "@/components/HeroSlider";
import { AdaptableShowcase } from "@/components/AdaptableShowcase";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  HoverLiftCard,
  AnimatedNumber,
} from "@/components/motion/MotionPrimitives";

const HOME_SERVICE_CAPTIONS: Record<string, string> = {
  "supply-to-port": "1, 2 & 3-bed flat-pack kits shipped to Kingston or Montego Bay.",
  "assemble-on-site": "Islandwide steel erection, lock-up, finishes & maintenance.",
  "bespoke-design": "Custom Design, Build, Ship & Assemble for your lot.",
};

const COMPACT_STEPS = [
  { step: "01", title: "Pick Kit or Custom Brief" },
  { step: "02", title: "Factory Fabrication" },
  { step: "03", title: "Ship to Jamaica Port" },
  { step: "04", title: "Assemble & Maintain" },
];

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 1. Interactive Architectural Hero Slider */}
      <HeroSlider />

      {/* 2. Three Core Services — Clean Visual Cards */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#525866]">
                  <span className="h-2 w-2 rounded-full bg-[#C24127]" />
                  Services
                </div>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                  Three Ways We Build.
                </h2>
              </div>
              <Link
                href="/services"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#131820] hover:text-[#C24127]"
              >
                All Services & Maintenance
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
                      className="group flex flex-1 flex-col overflow-hidden rounded-[28px] border border-black/10 bg-[#F9F8F4] transition-shadow hover:shadow-xl"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE5DA]">
                        <Image
                          src={service.image}
                          alt={service.shortTitle}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 1024px) 100vw, 33vw"
                        />
                        <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[#131820]/90 px-3 py-1 text-xs font-mono font-semibold text-[#B9FA2D]">
                          <Icon className="h-3.5 w-3.5" />
                          {service.number}
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                        <div>
                          <h3 className="text-2xl font-semibold tracking-tight text-[#131820] group-hover:text-[#C24127] transition-colors">
                            {service.shortTitle}
                          </h3>
                          <p className="mt-2 text-sm text-[#525866]">
                            {HOME_SERVICE_CAPTIONS[service.slug]}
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

      {/* 3. 1 Bed / 2 Bed / 3 Bed Home Kit Gallery */}
      <section className="bg-[#131820] py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B9FA2D]">
                  <span className="h-2 w-2 rounded-full bg-[#B9FA2D] beacon-dot" />
                  Pre-Fabricated Kits
                </div>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                  1, 2 & 3 Bedroom Models.
                </h2>
              </div>
              <Link
                href="/homes"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors self-start"
              >
                Compare & Price Estimator
                <ArrowUpRight className="h-4 w-4 text-[#B9FA2D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-6 lg:grid-cols-3">
            {HOME_MODELS.map((model) => (
              <StaggerItem key={model.slug} className="flex">
                <HoverLiftCard className="w-full flex">
                  <Link
                    href={`/homes/${model.slug}`}
                    className="group flex flex-1 flex-col overflow-hidden rounded-[28px] border border-white/12 bg-[#1A212C] transition-colors hover:border-[#B9FA2D]/60"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#272D36]">
                      <Image
                        src={model.image}
                        alt={model.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                      <div className="absolute top-4 left-4 rounded-full bg-[#131820]/90 px-3.5 py-1 text-xs font-mono font-semibold text-[#B9FA2D]">
                        {model.bedrooms} BED · {model.areaSqFt} SQ FT
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 flex flex-1 flex-col justify-between">
                      <div>
                        <h3 className="text-2xl font-semibold text-white group-hover:text-[#B9FA2D] transition-colors">
                          {model.name}
                        </h3>
                        <p className="mt-1.5 text-sm text-white/65">
                          {model.bedrooms} Bed · {model.bathrooms} Bath · {model.verandaSqFt} sq ft Veranda
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                        <div className="text-base font-mono font-semibold text-[#B9FA2D]">
                          From ${model.supplyPortPriceUsd.toLocaleString()}
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-white group-hover:text-[#B9FA2D]">
                          Floor Plan
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </HoverLiftCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 4. Compact Interactive Exterior / Interior / Port Kit Switcher */}
      <AdaptableShowcase />

      {/* 5. Minimal Key Figures + 4-Step Strip */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-16">
          {/* Clean Typographic Metrics */}
          <Reveal>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-y border-black/10 py-10">
              <div>
                <div className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820] font-mono">
                  <AnimatedNumber value={160} suffix="+" />
                </div>
                <div className="mt-1.5 text-xs font-mono uppercase tracking-wider text-[#525866]">
                  MPH Cat-5 Wind Rating
                </div>
              </div>
              <div>
                <div className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820] font-mono">
                  7–22
                </div>
                <div className="mt-1.5 text-xs font-mono uppercase tracking-wider text-[#525866]">
                  Days On-Site Lock-Up
                </div>
              </div>
              <div>
                <div className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820] font-mono">
                  <AnimatedNumber value={14} />
                </div>
                <div className="mt-1.5 text-xs font-mono uppercase tracking-wider text-[#525866]">
                  Parishes Served
                </div>
              </div>
              <div>
                <div className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#C24127] font-mono">
                  10 YR
                </div>
                <div className="mt-1.5 text-xs font-mono uppercase tracking-wider text-[#525866]">
                  Structural Steel Warranty
                </div>
              </div>
            </div>
          </Reveal>

          {/* Compact 4-Step Horizontal Process */}
          <div>
            <Reveal>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
                <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-[#131820]">
                  Simple Process. Zero Guesswork.
                </h2>
                <Link
                  href="/about"
                  className="text-sm font-semibold text-[#525866] hover:text-[#131820]"
                >
                  Meet our team →
                </Link>
              </div>
            </Reveal>

            <StaggerGrid className="grid grid-cols-2 lg:grid-cols-4 gap-4" stagger={0.07}>
              {COMPACT_STEPS.map((item) => (
                <StaggerItem key={item.step}>
                  <div className="rounded-2xl border border-black/10 bg-[#F9F8F4] p-6">
                    <span className="text-xs font-mono font-semibold text-[#C24127]">
                      STEP {item.step}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-[#131820]">{item.title}</h3>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>
    </div>
  );
}
