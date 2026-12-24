import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { HOME_MODELS, getHomeBySlug } from "@/data/homes";
import { FloorPlanViewer } from "@/components/FloorPlanViewer";
import { ModelPackageSplit } from "@/components/ModelPackageSplit";
import { SpecMatrix, FaqAccordion } from "@/components/SpecAccordion";
import {
  Reveal,
  HeroBackdropMotion,
  HeroEntrance,
  HoverLiftCard,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export function generateStaticParams() {
  return HOME_MODELS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/homes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const model = getHomeBySlug(slug);
  if (!model) return { title: "Home Kit Not Found" };
  return {
    title: `${model.bedrooms} Bed · ${model.name}`,
    description: model.tagline,
  };
}

export default async function HomeModelDetailPage({
  params,
}: PageProps<"/homes/[slug]">) {
  const { slug } = await params;
  const model = getHomeBySlug(slug);
  if (!model) notFound();

  const related = HOME_MODELS.filter((m) => m.slug !== model.slug);

  return (
    <div className="bg-white">
      {/* 1. Cinematic Full-Bleed Architectural Hero */}
      <section className="mx-auto max-w-[1440px] px-3 pt-2 pb-10 sm:px-8 sm:pt-3 sm:pb-12 lg:px-12 lg:pt-5">
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] lg:rounded-[36px] bg-[#0F1319] text-white min-h-[480px] sm:min-h-[600px] flex flex-col justify-between">
          <HeroBackdropMotion>
            <Image
              src={model.image}
              alt={model.name}
              fill
              priority
              className="object-cover object-center opacity-75"
              sizes="100vw"
            />
          </HeroBackdropMotion>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F14]/90 via-[#0F1319]/50 to-[#0F1319]/65 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/95 via-transparent to-[#0B0F14]/45 pointer-events-none" />

          {/* Top Bar: Back Link + 1/2/3 Bed Quick Switcher */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 sm:gap-4 px-5 pt-5 sm:px-12 sm:pt-9 lg:px-14">
            <Link
              href="/homes"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0F1319]/60 px-4 py-1.5 text-xs font-mono uppercase tracking-wider text-white/90 backdrop-blur-md hover:bg-white hover:text-[#131820] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Kits
            </Link>

            <div className="inline-flex rounded-full border border-white/20 bg-[#0F1319]/65 p-1 backdrop-blur-md">
              {HOME_MODELS.map((m) => {
                const active = m.slug === model.slug;
                return (
                  <Link
                    key={m.slug}
                    href={`/homes/${m.slug}`}
                    className={`rounded-full px-3.5 py-1 text-xs font-mono font-semibold transition-colors ${
                      active
                        ? "bg-[#B9FA2D] text-[#131820]"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    {m.bedrooms} BED
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Main Asymmetric Hero Content */}
          <div className="relative z-10 px-5 pb-6 pt-8 sm:px-12 sm:pb-10 sm:pt-12 lg:px-14 lg:pb-12 space-y-6 sm:space-y-8">
            <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <HeroEntrance delay={0.05}>
                  <div className="mb-3 inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.16em] text-[#B9FA2D]">
                    <span className="h-2 w-2 rounded-full bg-[#B9FA2D] beacon-dot" />
                    {model.series} · {model.bedrooms} Bedroom Model
                  </div>
                </HeroEntrance>

                <HeroEntrance delay={0.12}>
                  <h1 className="text-white leading-[0.98] tracking-tight">
                    <span className="block text-[30px] sm:text-5xl lg:text-[64px] font-bold uppercase tracking-[-0.02em]">
                      {model.name.replace(/\s+\d+$/, "")}
                    </span>
                    <span
                      style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                      className="mt-1 block text-[30px] sm:text-5xl lg:text-[64px] font-semibold italic text-[#B9FA2D]"
                    >
                      {model.areaSqFt.toLocaleString()} Sq Ft · {model.bedrooms} Bed.
                    </span>
                  </h1>
                </HeroEntrance>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <HeroEntrance delay={0.2}>
                  <p className="text-sm sm:text-base leading-relaxed text-white/85">
                    {model.tagline}
                  </p>
                </HeroEntrance>

                <HeroEntrance delay={0.26}>
                  <div className="flex flex-col sm:flex-row sm:flex-nowrap items-stretch sm:items-center gap-2.5">
                    <Link
                      href={`/contact?service=supply-to-port&model=${model.slug}`}
                      className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2 xl:gap-2.5 rounded-full bg-[#B9FA2D] py-2 pl-4 xl:pl-5 pr-2 text-xs xl:text-sm font-semibold text-[#131820] whitespace-nowrap transition-transform hover:scale-[1.03]"
                    >
                      <span>Port Kit (${model.supplyPortPriceUsd.toLocaleString()})</span>
                      <span className="flex h-7 w-7 xl:h-8 xl:w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
                      </span>
                    </Link>

                    <Link
                      href={`/contact?service=assemble-on-site&model=${model.slug}`}
                      className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2 xl:gap-2.5 rounded-full bg-white py-2 pl-4 xl:pl-5 pr-2 text-xs xl:text-sm font-semibold text-[#131820] whitespace-nowrap transition-transform hover:scale-[1.02]"
                    >
                      <span>Turnkey (${model.assembledTurnkeyPriceUsd.toLocaleString()})</span>
                      <span className="flex h-7 w-7 xl:h-8 xl:w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
                      </span>
                    </Link>
                  </div>
                </HeroEntrance>
              </div>
            </div>

            {/* Sleek Horizontal Frosted Quick-Spec Bar */}
            <HeroEntrance delay={0.32}>
              <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 rounded-2xl border border-white/15 bg-[#0F1319]/75 p-3.5 sm:p-5 backdrop-blur-md">
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    Bed / Bath
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-semibold text-white">
                    {model.bedrooms} Bed / {model.bathrooms} Bath
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    Living Area
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-semibold text-white">
                    {model.areaSqFt.toLocaleString()} sq ft
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    Veranda Deck
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-semibold text-white">
                    +{model.verandaSqFt} sq ft
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    Footprint
                  </dt>
                  <dd className="mt-1 text-xs sm:text-sm font-semibold text-white">{model.footprint}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    Shipping Fit
                  </dt>
                  <dd className="mt-1 text-xs sm:text-sm font-semibold text-white">{model.containerFit}</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    On-Site Lock-Up
                  </dt>
                  <dd className="mt-1 text-xs sm:text-sm font-mono font-semibold text-[#B9FA2D]">
                    {model.assemblyDays}
                  </dd>
                </div>
              </dl>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* 2. Interactive Floor Plan & Measurement Viewer (Kept cleanly per user feedback) */}
      <section className="bg-[#F4F1EA] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <Reveal>
            <FloorPlanViewer model={model} />
          </Reveal>
        </div>
      </section>

      {/* 3. Architecture & Interactive Supply vs Turnkey Package Split */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <Reveal>
            <ModelPackageSplit model={model} />
          </Reveal>
        </div>
      </section>

      {/* 4. Everything Your Kit Comes With */}
      <section className="bg-[#F4F1EA] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 space-y-6 sm:space-y-8">
          <Reveal>
            <div className="max-w-2xl">
              <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#C24127] mb-2">
                Standard Kit Inclusions
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                Everything Your Home{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  Comes With.
                </span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <SpecMatrix categories={model.includedSpecs} />
          </Reveal>
        </div>
      </section>

      {/* 5. FAQs */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <Reveal className="lg:col-span-4">
              <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#C24127] mb-2">
                Questions, Answered
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#131820]">
                {model.name}{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  FAQs.
                </span>
              </h2>
              <p className="mt-3 text-sm text-[#525866]">
                Want a custom deck, hillside piers, or solar upgrade? Explore our{" "}
                <Link href="/services/bespoke-design" className="font-semibold text-[#131820] underline">
                  Bespoke Design service
                </Link>
                .
              </p>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-8">
              <FaqAccordion faqs={model.faqs} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. Related Models — Full-Bleed Poster Cards on #F4F1EA */}
      <section className="bg-[#F4F1EA] py-12 sm:py-16 lg:py-24 text-[#131820]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#C24127] mb-2">
                  Explore Other Sizes
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#131820]">
                  More Pre-Fab{" "}
                  <span
                    style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                    className="italic font-semibold text-[#131820]"
                  >
                    Home Kits.
                  </span>
                </h2>
              </div>
              <Link
                href="/homes"
                className="text-sm font-semibold text-[#131820] hover:text-[#C24127] transition-colors"
              >
                Compare all 3 models →
              </Link>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-6 md:grid-cols-2">
            {related.map((rel) => (
              <StaggerItem key={rel.slug} className="flex">
                <HoverLiftCard className="w-full flex">
                  <Link
                    href={`/homes/${rel.slug}`}
                    className="group relative flex flex-1 min-h-[320px] sm:min-h-[380px] flex-col justify-between overflow-hidden rounded-[24px] sm:rounded-[28px] border border-black/10 bg-[#0F1319] p-4 sm:p-5 shadow-md transition-all hover:border-[#131820]/40 hover:shadow-xl"
                  >
                    <Image
                      src={rel.image}
                      alt={rel.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/95 via-[#0F1319]/25 to-[#0B0F14]/45" />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span className="rounded-full border border-white/20 bg-[#0F1319]/75 px-3.5 py-1.5 text-[11px] font-mono font-semibold text-white backdrop-blur-md">
                        {rel.bedrooms} BEDROOM · {rel.areaSqFt.toLocaleString()} SQ FT
                      </span>
                      <span className="rounded-full bg-[#B9FA2D] px-3.5 py-1.5 text-xs font-mono font-bold text-[#131820]">
                        ${rel.supplyPortPriceUsd.toLocaleString()}
                      </span>
                    </div>

                    <div className="relative z-10 rounded-2xl border border-white/15 bg-[#0F1319]/80 p-5 backdrop-blur-md transition-all duration-300 group-hover:border-[#B9FA2D]/50">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <div className="text-[11px] font-mono uppercase tracking-widest text-white/60">
                            {rel.series}
                          </div>
                          <h3 className="mt-1 text-2xl font-semibold text-white group-hover:text-[#B9FA2D] transition-colors">
                            {rel.name}
                          </h3>
                        </div>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white transition-all duration-300 group-hover:bg-[#B9FA2D] group-hover:text-[#131820] group-hover:rotate-12">
                          <ArrowUpRight className="h-4 w-4" />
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
    </div>
  );
}
