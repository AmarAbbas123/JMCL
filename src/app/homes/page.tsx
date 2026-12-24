import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { HOME_MODELS } from "@/data/homes";
import { KitEstimator } from "@/components/KitEstimator";
import {
  Reveal,
  HeroBackdropMotion,
  HeroEntrance,
  HoverLiftCard,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "1, 2 & 3 Bedroom Pre-Fabricated Home Kits",
  description:
    "Explore our 1-bedroom, 2-bedroom, and 3-bedroom hurricane-resilient pre-fabricated home kits shipped to Jamaica port or assembled turnkey on-site.",
};

export default function HomesPage() {
  return (
    <div className="bg-white">
      {/* 1. Cinematic Full-Bleed Hero matching Home & Model Pages */}
      <section className="mx-auto max-w-[1440px] px-3 pt-2 pb-10 sm:px-8 sm:pt-3 sm:pb-12 lg:px-12 lg:pt-5">
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] lg:rounded-[36px] bg-[#0F1319] text-white min-h-[450px] sm:min-h-[520px] flex flex-col justify-between">
          <HeroBackdropMotion>
            <Image
              src="/images/modora-tropical-villa.jpg"
              alt="Tropical Caribbean pre-fabricated home kit surrounded by palms"
              fill
              priority
              className="object-cover object-center opacity-75"
              sizes="100vw"
            />
          </HeroBackdropMotion>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F14]/90 via-[#0F1319]/55 to-[#0F1319]/65 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/95 via-transparent to-[#0B0F14]/40 pointer-events-none" />

          {/* Top Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 sm:gap-4 px-5 pt-5 sm:px-12 sm:pt-9 lg:px-14">
            <HeroEntrance delay={0.05}>
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.16em] text-[#B9FA2D]">
                <span className="h-2 w-2 rounded-full bg-[#B9FA2D] beacon-dot" />
                Standard Pre-Fab Kit Collection
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.1}>
              <a
                href="#estimator"
                className="rounded-full border border-white/25 bg-[#0F1319]/65 px-4 py-1.5 text-xs font-mono uppercase tracking-wider text-white/90 backdrop-blur-md hover:bg-white hover:text-[#131820] transition-colors"
              >
                Jump to Cost Estimator ↓
              </a>
            </HeroEntrance>
          </div>

          {/* Asymmetric Hero Content */}
          <div className="relative z-10 px-5 pb-6 pt-8 sm:px-12 sm:pb-10 sm:pt-10 lg:px-14 lg:pb-12 space-y-6 sm:space-y-8">
            <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <HeroEntrance delay={0.12}>
                  <h1 className="text-white leading-[0.98] tracking-tight">
                    <span className="block text-[30px] sm:text-5xl lg:text-[62px] font-bold uppercase tracking-[-0.02em]">
                      1, 2 & 3 BEDROOM
                    </span>
                    <span
                      style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                      className="mt-1 block text-[30px] sm:text-5xl lg:text-[62px] font-semibold italic text-[#B9FA2D]"
                    >
                      Built for Jamaica.
                    </span>
                  </h1>
                </HeroEntrance>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <HeroEntrance delay={0.2}>
                  <p className="text-sm sm:text-base leading-relaxed text-white/85">
                    Every model is fabricated from G550 galvanized steel and insulated panels for container shipping to Kingston or Montego Bay—available as a Supply-to-Port kit or Turnkey Build.
                  </p>
                </HeroEntrance>

                <HeroEntrance delay={0.26}>
                  <div className="flex flex-col sm:flex-row sm:flex-nowrap items-stretch sm:items-center gap-2.5">
                    <a
                      href="#estimator"
                      className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2 xl:gap-2.5 rounded-full bg-[#B9FA2D] py-2 pl-4 xl:pl-5 pr-2 text-xs xl:text-sm font-semibold text-[#131820] whitespace-nowrap transition-transform hover:scale-[1.03]"
                    >
                      <span>Configure Package</span>
                      <span className="flex h-7 w-7 xl:h-8 xl:w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
                      </span>
                    </a>
                    <Link
                      href="/services/bespoke-design"
                      className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2 xl:gap-2.5 rounded-full bg-white py-2 pl-4 xl:pl-5 pr-2 text-xs xl:text-sm font-semibold text-[#131820] whitespace-nowrap transition-transform hover:scale-[1.02]"
                    >
                      <span>Bespoke Design</span>
                      <span className="flex h-7 w-7 xl:h-8 xl:w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
                      </span>
                    </Link>
                  </div>
                </HeroEntrance>
              </div>
            </div>

            {/* Horizontal Quick-Model Strip */}
            <HeroEntrance delay={0.32}>
              <div className="grid gap-3 sm:grid-cols-3 rounded-2xl border border-white/15 bg-[#0F1319]/75 p-3 backdrop-blur-md">
                {HOME_MODELS.map((m, idx) => (
                  <Link
                    key={m.slug}
                    href={`/homes/${m.slug}`}
                    className="group flex items-center justify-between rounded-xl px-4 py-2.5 transition-colors hover:bg-white/10"
                  >
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#B9FA2D]">
                        0{idx + 1} · {m.bedrooms} BEDROOM · {m.areaSqFt} SF
                      </div>
                      <div className="text-sm font-semibold text-white group-hover:text-[#B9FA2D] transition-colors">
                        {m.name}
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold text-white/85">
                      ${m.supplyPortPriceUsd.toLocaleString()} →
                    </span>
                  </Link>
                ))}
              </div>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* 2. Detailed Model Showcase Cards */}
      <section className="py-10 sm:py-12 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 space-y-6 sm:space-y-10">
          {HOME_MODELS.map((model, idx) => (
            <Reveal key={model.slug} delay={idx * 0.06}>
              <HoverLiftCard>
                <article className="group grid gap-5 sm:gap-8 lg:grid-cols-12 items-center rounded-[24px] sm:rounded-[32px] border border-black/10 bg-[#F9F8F4] p-4 sm:p-8 lg:p-10 transition-shadow hover:shadow-lg">
                  <div
                    className={`lg:col-span-6 relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#EAE5DA] ${
                      idx % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={model.image}
                      alt={model.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute top-4 left-4 rounded-full bg-[#131820] px-4 py-1.5 text-xs font-mono font-semibold text-[#B9FA2D]">
                      0{idx + 1} · {model.bedrooms} BEDROOM KIT
                    </div>
                  </div>

                  <div className={`lg:col-span-6 space-y-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                    <div>
                      <div className="text-xs font-mono uppercase tracking-widest text-[#C24127]">
                        {model.series}
                      </div>
                      <h2 className="mt-1 text-3xl sm:text-4xl font-semibold tracking-tight text-[#131820]">
                        {model.name}
                      </h2>
                      <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525866]">
                        {model.description}
                      </p>
                    </div>

                    <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                      <div className="rounded-2xl border border-black/8 bg-white p-3.5">
                        <dt className="text-[11px] font-mono uppercase text-[#525866]">Living Area</dt>
                        <dd className="mt-1 text-base font-semibold text-[#131820]">
                          {model.areaSqFt.toLocaleString()} sq ft
                        </dd>
                      </div>
                      <div className="rounded-2xl border border-black/8 bg-white p-3.5">
                        <dt className="text-[11px] font-mono uppercase text-[#525866]">Bed / Bath</dt>
                        <dd className="mt-1 text-base font-semibold text-[#131820]">
                          {model.bedrooms} Bed / {model.bathrooms}
                        </dd>
                      </div>
                      <div className="rounded-2xl border border-black/8 bg-white p-3.5">
                        <dt className="text-[11px] font-mono uppercase text-[#525866]">Veranda</dt>
                        <dd className="mt-1 text-base font-semibold text-[#131820]">
                          {model.verandaSqFt} sq ft
                        </dd>
                      </div>
                      <div className="rounded-2xl border border-black/8 bg-white p-3.5">
                        <dt className="text-[11px] font-mono uppercase text-[#525866]">Wind Spec</dt>
                        <dd className="mt-1 text-base font-semibold text-[#131820]">160+ mph</dd>
                      </div>
                    </dl>

                    <ul className="grid gap-2 sm:grid-cols-2 text-sm text-[#131820]">
                      {model.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#131820] fill-[#B9FA2D] mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-4 border-t border-black/8 pt-5">
                      <div className="flex items-center justify-between sm:justify-start gap-4 sm:gap-6">
                        <div>
                          <div className="text-[11px] font-mono uppercase text-[#525866]">
                            Supply to Port
                          </div>
                          <div className="text-xl font-mono font-semibold text-[#131820]">
                            ${model.supplyPortPriceUsd.toLocaleString()}
                          </div>
                        </div>
                        <div>
                          <div className="text-[11px] font-mono uppercase text-[#525866]">
                            Supply + Assemble
                          </div>
                          <div className="text-xl font-mono font-semibold text-[#C24127]">
                            ${model.assembledTurnkeyPriceUsd.toLocaleString()}
                          </div>
                        </div>
                      </div>

                      <Link
                        href={`/homes/${model.slug}`}
                        className="group/btn inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2.5 rounded-full bg-[#131820] py-2.5 pl-5 pr-2.5 text-sm font-semibold text-white hover:bg-[#272D36] transition-colors"
                      >
                        <span>Inspect Floor Plan</span>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#B9FA2D] text-[#131820] transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              </HoverLiftCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. Light Architectural Budget & Delivery Configurator */}
      <section id="estimator" className="pb-14 sm:pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <Reveal>
            <KitEstimator />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
