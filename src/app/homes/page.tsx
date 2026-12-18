import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { HOME_MODELS } from "@/data/homes";
import { KitEstimator } from "@/components/KitEstimator";
import { Reveal, HeroEntrance, HoverLiftCard } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "1, 2 & 3 Bedroom Pre-Fabricated Home Kits",
  description:
    "Explore our 1-bedroom, 2-bedroom, and 3-bedroom hurricane-resilient pre-fabricated home kits shipped to Jamaica port or assembled turnkey on-site.",
};

export default function HomesPage() {
  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="bg-[#F4F1EA] py-16 lg:py-24 border-b border-black/8">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <HeroEntrance delay={0.05}>
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C24127]">
                <span className="h-2 w-2 rounded-full bg-[#C24127]" />
                Standard Pre-Fab Kit Collection
              </div>
            </HeroEntrance>
            <HeroEntrance delay={0.14}>
              <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-[#131820] leading-[1.05]">
                1, 2 & 3 Bedroom Homes Engineered{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  for Jamaica.
                </span>
              </h1>
            </HeroEntrance>
            <HeroEntrance delay={0.22}>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#525866]">
                Every model is fabricated from galvanized light-gauge steel and insulated panels for rapid container shipping to Kingston or Montego Bay. Order as a{" "}
                <strong className="text-[#131820]">Supply-to-Port Kit</strong> or add{" "}
                <strong className="text-[#131820]">On-Site Assembly</strong> across any parish.
              </p>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* Detailed Cards */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-10">
          {HOME_MODELS.map((model, idx) => (
            <Reveal key={model.slug} delay={idx * 0.06}>
              <HoverLiftCard>
                <article className="group grid gap-8 lg:grid-cols-12 items-center rounded-[32px] border border-black/10 bg-[#F9F8F4] p-6 sm:p-8 lg:p-10 transition-shadow hover:shadow-lg">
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
                      {model.bedrooms} BEDROOM KIT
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

                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/8 pt-5">
                      <div className="flex gap-6">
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
                        className="inline-flex items-center gap-2 rounded-full bg-[#131820] px-6 py-3 text-sm font-semibold text-white hover:bg-[#272D36] transition-colors"
                      >
                        Inspect Floor Plan & Specs
                        <ArrowUpRight className="h-4 w-4 text-[#B9FA2D]" />
                      </Link>
                    </div>
                  </div>
                </article>
              </HoverLiftCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Interactive Estimator */}
      <section className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <KitEstimator />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
