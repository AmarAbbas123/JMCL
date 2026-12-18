import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2, ArrowLeft, Ship, Hammer } from "lucide-react";
import { HOME_MODELS, getHomeBySlug } from "@/data/homes";
import { FloorPlanViewer } from "@/components/FloorPlanViewer";
import { SpecMatrix, FaqAccordion } from "@/components/SpecAccordion";
import { Reveal, HeroEntrance, HoverLiftCard } from "@/components/motion/MotionPrimitives";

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
      {/* Breadcrumb + Hero Split */}
      <section className="bg-[#F4F1EA] pt-8 pb-16 lg:pb-24 border-b border-black/8">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/homes"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#525866] hover:text-[#131820] mb-8"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to All Home Kits
          </Link>

          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <HeroEntrance delay={0.05}>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#131820] px-4 py-1.5 text-xs font-mono uppercase tracking-wider text-[#B9FA2D]">
                  {model.series} · {model.bedrooms} Bedroom Kit
                </div>
              </HeroEntrance>
              <HeroEntrance delay={0.12}>
                <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-[#131820] leading-[1.04]">
                  {model.name}
                </h1>
              </HeroEntrance>
              <HeroEntrance delay={0.18}>
                <p className="text-base sm:text-lg leading-relaxed text-[#525866]">
                  {model.tagline}
                </p>
              </HeroEntrance>

              <HeroEntrance delay={0.24}>
                <dl className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="rounded-2xl border border-black/10 bg-white p-3.5">
                    <dt className="text-[11px] font-mono uppercase text-[#525866]">Bedrooms</dt>
                    <dd className="mt-1 text-lg font-semibold text-[#131820]">{model.bedrooms}</dd>
                  </div>
                  <div className="rounded-2xl border border-black/10 bg-white p-3.5">
                    <dt className="text-[11px] font-mono uppercase text-[#525866]">Bathrooms</dt>
                    <dd className="mt-1 text-lg font-semibold text-[#131820]">{model.bathrooms}</dd>
                  </div>
                  <div className="rounded-2xl border border-black/10 bg-white p-3.5">
                    <dt className="text-[11px] font-mono uppercase text-[#525866]">Living Area</dt>
                    <dd className="mt-1 text-lg font-semibold text-[#131820]">
                      {model.areaSqFt.toLocaleString()} sf
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-black/10 bg-white p-3.5">
                    <dt className="text-[11px] font-mono uppercase text-[#525866]">Veranda</dt>
                    <dd className="mt-1 text-lg font-semibold text-[#131820]">
                      {model.verandaSqFt} sf
                    </dd>
                  </div>
                  <div className="rounded-2xl border border-black/10 bg-white p-3.5 col-span-2">
                    <dt className="text-[11px] font-mono uppercase text-[#525866]">Container Fit</dt>
                    <dd className="mt-1 text-sm font-semibold text-[#131820]">{model.containerFit}</dd>
                  </div>
                  <div className="rounded-2xl border border-black/10 bg-white p-3.5 col-span-2">
                    <dt className="text-[11px] font-mono uppercase text-[#525866]">Wind Rating</dt>
                    <dd className="mt-1 text-sm font-semibold text-[#131820]">{model.windRating}</dd>
                  </div>
                </dl>
              </HeroEntrance>

              <HeroEntrance delay={0.3}>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href={`/contact?service=supply-to-port&model=${model.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#131820] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#272D36] transition-transform hover:scale-[1.02]"
                  >
                    Order Port Kit (${model.supplyPortPriceUsd.toLocaleString()})
                    <ArrowUpRight className="h-4 w-4 text-[#B9FA2D]" />
                  </Link>
                  <Link
                    href={`/contact?service=assemble-on-site&model=${model.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#131820]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#131820] hover:bg-[#EAE5DA] transition-colors"
                  >
                    Request Turnkey Build (${model.assembledTurnkeyPriceUsd.toLocaleString()})
                  </Link>
                </div>
              </HeroEntrance>
            </div>

            <HeroEntrance delay={0.16} className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-black/10 bg-[#EAE5DA] shadow-lg">
                <Image
                  src={model.image}
                  alt={model.name}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* The Home Overview & Ideal For */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid gap-10 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-7 space-y-5">
            <div className="text-xs font-mono uppercase tracking-widest text-[#C24127]">
              The Home
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#131820]">
              Engineered for Tropical Comfort & Rapid Delivery.
            </h2>
            <p className="text-base leading-relaxed text-[#525866]">{model.description}</p>
            <ul className="grid gap-3 sm:grid-cols-2 pt-3">
              {model.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 rounded-2xl border border-black/8 bg-[#F9F8F4] p-4 text-sm text-[#131820]"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#131820] fill-[#B9FA2D]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 grid gap-4">
            <HoverLiftCard>
              <div className="rounded-3xl border border-black/10 bg-[#131820] p-7 text-white">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#B9FA2D]">
                    Option A · Supply to Port
                  </span>
                  <Ship className="h-5 w-5 text-[#B9FA2D]" />
                </div>
                <div className="mt-3 text-3xl font-mono font-semibold">
                  ${model.supplyPortPriceUsd.toLocaleString()} USD
                </div>
                <p className="mt-2 text-sm text-white/70">
                  Includes full steel chassis, insulated panels, windows, roofing, kitchen/bath kit & CIF ocean freight to Kingston or Montego Bay.
                </p>
              </div>
            </HoverLiftCard>

            <HoverLiftCard>
              <div className="rounded-3xl border border-black/10 bg-[#F4F1EA] p-7">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#C24127]">
                    Option B · Supply + On-Site Assembly
                  </span>
                  <Hammer className="h-5 w-5 text-[#C24127]" />
                </div>
                <div className="mt-3 text-3xl font-mono font-semibold text-[#131820]">
                  ${model.assembledTurnkeyPriceUsd.toLocaleString()} USD
                </div>
                <p className="mt-2 text-sm text-[#525866]">
                  Adds port-to-site haulage, crane erection, structural lock-up ({model.assemblyDays}), interior fit-out, and MEP commissioning.
                </p>
              </div>
            </HoverLiftCard>
          </Reveal>
        </div>
      </section>

      {/* Interactive Floor Plan & Container Manifest Viewer */}
      <section className="bg-[#F4F1EA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <FloorPlanViewer model={model} />
          </Reveal>
        </div>
      </section>

      {/* Everything Your Kit Comes With */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-8">
          <Reveal>
            <div className="max-w-2xl">
              <div className="text-xs font-mono uppercase tracking-widest text-[#C24127] mb-2">
                Standard Kit Inclusions
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#131820]">
                Everything Your Home Comes With.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <SpecMatrix categories={model.includedSpecs} />
          </Reveal>
        </div>
      </section>

      {/* FAQ + Related Homes */}
      <section className="bg-[#F9F8F4] py-16 lg:py-24 border-t border-black/8">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-16">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            <Reveal className="lg:col-span-4">
              <div className="text-xs font-mono uppercase tracking-widest text-[#C24127] mb-2">
                Questions, Answered
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-[#131820]">
                {model.name} FAQs
              </h2>
              <p className="mt-3 text-sm text-[#525866]">
                Need custom tweaks like a wider deck, extra half-bath, or hillside pier engineering? Explore our{" "}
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

          <Reveal>
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#131820] mb-8">
                More Pre-Fab Kits Like This One
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                {related.map((rel) => (
                  <HoverLiftCard key={rel.slug}>
                    <Link
                      href={`/homes/${rel.slug}`}
                      className="group flex flex-col sm:flex-row overflow-hidden rounded-3xl border border-black/10 bg-white hover:shadow-md transition-shadow"
                    >
                      <div className="relative aspect-[4/3] sm:w-56 shrink-0 bg-[#EAE5DA]">
                        <Image
                          src={rel.image}
                          alt={rel.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, 224px"
                        />
                      </div>
                      <div className="p-6 flex flex-col justify-between">
                        <div>
                          <div className="text-xs font-mono uppercase text-[#C24127]">
                            {rel.bedrooms} Bed · {rel.areaSqFt} sq ft
                          </div>
                          <h3 className="mt-1 text-xl font-semibold text-[#131820]">{rel.name}</h3>
                          <p className="mt-2 text-sm text-[#525866] line-clamp-2">{rel.tagline}</p>
                        </div>
                        <div className="mt-4 text-sm font-mono font-semibold text-[#131820]">
                          Port Kit From ${rel.supplyPortPriceUsd.toLocaleString()} USD →
                        </div>
                      </div>
                    </Link>
                  </HoverLiftCard>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
