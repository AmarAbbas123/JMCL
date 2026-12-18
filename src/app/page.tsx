import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Ship,
  Hammer,
  Compass,
  ShieldCheck,
  SunMedium,
  Wrench,
  Quote,
} from "lucide-react";
import { HOME_MODELS } from "@/data/homes";
import { CORE_SERVICES, PROCESS_STEPS } from "@/data/services";
import { HeroSlider } from "@/components/HeroSlider";
import { AdaptableShowcase } from "@/components/AdaptableShowcase";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  HoverLiftCard,
  AnimatedNumber,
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

      {/* 2. Three Core Services — Balanced Editorial Cards */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-12">
              <div className="max-w-2xl">
                <div className="mb-2 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#525866]">
                  <span className="h-2 w-2 rounded-full bg-[#C24127]" />
                  Core Services
                </div>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                  Supply. Assemble. Bespoke Design.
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

      {/* 3. Modern Architectural Bento Grid — Why Pre-Fab in Jamaica */}
      <section className="pb-16 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <div className="mb-2 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C24127]">
                <span className="h-2 w-2 rounded-full bg-[#C24127]" />
                Modern Modular Advantage
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                Engineered for the Caribbean.
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Bento Card 1: Tall Dark Structural Card */}
            <Reveal className="lg:col-span-5">
              <HoverLiftCard className="h-full">
                <div className="flex h-full flex-col justify-between rounded-[32px] bg-[#131820] p-8 text-white">
                  <div>
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#B9FA2D] text-[#131820]">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <div className="mt-8 text-4xl sm:text-5xl font-mono font-semibold text-[#B9FA2D]">
                      <AnimatedNumber value={160} suffix="+ mph" />
                    </div>
                    <h3 className="mt-2 text-2xl font-semibold">
                      Cat-5 Hurricane Steel Frame
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/75">
                      Cold-formed G550 galvanized steel eliminates termite damage, timber rot, and months of weather delays—providing structural certainty from foundation to ridge.
                    </p>
                  </div>
                  <div className="mt-8 flex items-center justify-between border-t border-white/12 pt-5 text-xs font-mono text-white/65">
                    <span>10-YEAR STRUCTURAL WARRANTY</span>
                    <span className="text-[#B9FA2D]">TERMITE PROOF</span>
                  </div>
                </div>
              </HoverLiftCard>
            </Reveal>

            {/* Right Bento Column (3 cards) */}
            <div className="lg:col-span-7 grid gap-5 sm:grid-cols-2">
              {/* Bento Card 2: Speed & Build */}
              <Reveal delay={0.05}>
                <HoverLiftCard className="h-full">
                  <div className="flex h-full flex-col justify-between rounded-[32px] border border-black/10 bg-[#F4F1EA] p-7">
                    <div>
                      <div className="text-xs font-mono uppercase tracking-widest text-[#C24127]">
                        Rapid Lock-Up
                      </div>
                      <div className="mt-3 text-4xl font-mono font-semibold text-[#131820]">
                        7–22 Days
                      </div>
                      <h3 className="mt-2 text-xl font-semibold text-[#131820]">
                        3× Faster Than Block Build
                      </h3>
                      <p className="mt-2 text-sm text-[#525866] leading-relaxed">
                        Factory-punched panels bolt together cleanly on cured concrete piers or slabs without concrete wastage.
                      </p>
                    </div>
                    <Link
                      href="/services/assemble-on-site"
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#131820] hover:text-[#C24127]"
                    >
                      SEE ASSEMBLY TIMELINE →
                    </Link>
                  </div>
                </HoverLiftCard>
              </Reveal>

              {/* Bento Card 3: Solar & Off-Grid */}
              <Reveal delay={0.1}>
                <HoverLiftCard className="h-full">
                  <div className="flex h-full flex-col justify-between rounded-[32px] border border-black/10 bg-[#F9F8F4] p-7">
                    <div>
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#131820] text-[#B9FA2D]">
                        <SunMedium className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-xl font-semibold text-[#131820]">
                        Solar & Cistern Ready
                      </h3>
                      <p className="mt-2 text-sm text-[#525866] leading-relaxed">
                        Standing-seam roofs, high-R thermal insulation, and pre-chased 110V/220V conduits keep monthly energy bills low.
                      </p>
                    </div>
                    <div className="mt-5 text-xs font-mono text-[#525866]">
                      COOLER INDOOR LIVING · LOW RUNNING COST
                    </div>
                  </div>
                </HoverLiftCard>
              </Reveal>

              {/* Bento Card 4: Full-Width Visual + Maintenance Strip */}
              <Reveal delay={0.14} className="sm:col-span-2">
                <HoverLiftCard>
                  <div className="grid sm:grid-cols-12 items-center overflow-hidden rounded-[32px] border border-black/10 bg-[#EAE5DA]">
                    <div className="sm:col-span-5 relative aspect-[16/10] sm:aspect-auto sm:h-full min-h-[190px]">
                      <Image
                        src="/images/completed-solar.jpg"
                        alt="Finished Jamaican modular home with solar roof and maintenance care"
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, 30vw"
                      />
                    </div>
                    <div className="sm:col-span-7 p-7 space-y-2.5">
                      <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#C24127]">
                        <Wrench className="h-3.5 w-3.5" />
                        Design · Build · Ship · Maintain
                      </div>
                      <h3 className="text-xl font-semibold text-[#131820]">
                        Ongoing Islandwide Maintenance Care
                      </h3>
                      <p className="text-sm text-[#525866] leading-relaxed">
                        From port arrival across all 14 parishes to annual coastal fastener, seal, and solar checkups—we stay with your home long after handover.
                      </p>
                    </div>
                  </div>
                </HoverLiftCard>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 1 Bed / 2 Bed / 3 Bed Home Kits */}
      <section className="bg-[#131820] py-16 lg:py-24 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B9FA2D]">
                  <span className="h-2 w-2 rounded-full bg-[#B9FA2D] beacon-dot" />
                  Pre-Fabricated Kit Collection
                </div>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                  1, 2 & 3 Bedroom Homes.
                </h2>
              </div>
              <Link
                href="/homes"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors self-start"
              >
                Compare All & Cost Estimator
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

                    <div className="p-7 flex flex-1 flex-col justify-between">
                      <div>
                        <h3 className="text-2xl font-semibold text-white group-hover:text-[#B9FA2D] transition-colors">
                          {model.name}
                        </h3>
                        <p className="mt-2 text-sm text-white/70 leading-relaxed">
                          {model.tagline}
                        </p>
                      </div>

                      <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div className="rounded-xl bg-white/5 p-2.5">
                            <div className="text-white/50">Beds / Baths</div>
                            <div className="mt-0.5 font-semibold">
                              {model.bedrooms} / {model.bathrooms}
                            </div>
                          </div>
                          <div className="rounded-xl bg-white/5 p-2.5">
                            <div className="text-white/50">Veranda</div>
                            <div className="mt-0.5 font-semibold">{model.verandaSqFt} sq ft</div>
                          </div>
                          <div className="rounded-xl bg-white/5 p-2.5">
                            <div className="text-white/50">Lock-Up</div>
                            <div className="mt-0.5 font-semibold">{model.assemblyDays.split(" ")[0]}</div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <div>
                            <div className="text-[11px] font-mono uppercase text-white/50">
                              Port Kit From
                            </div>
                            <div className="text-lg font-mono font-semibold text-[#B9FA2D]">
                              ${model.supplyPortPriceUsd.toLocaleString()} USD
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white group-hover:bg-[#B9FA2D] group-hover:text-[#131820] transition-colors">
                            View Floor Plan
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </span>
                        </div>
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

      {/* 6. 4-Step Process + Studio/Diaspora Feature Split */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-20">
          {/* 4-Step Process */}
          <div>
            <Reveal>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
                <div>
                  <div className="mb-2 text-xs font-mono uppercase tracking-widest text-[#C24127]">
                    How It Works
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                    From Vision to Keys in Four Steps.
                  </h2>
                </div>
                <Link
                  href="/contact"
                  className="text-sm font-semibold text-[#131820] hover:text-[#C24127]"
                >
                  Start your project →
                </Link>
              </div>
            </Reveal>

            <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
              {PROCESS_STEPS.map((item) => (
                <StaggerItem key={item.step} className="flex">
                  <HoverLiftCard className="w-full flex">
                    <div className="w-full rounded-3xl border border-black/10 bg-[#F9F8F4] p-7">
                      <span className="inline-flex rounded-full bg-[#131820] px-3 py-1 text-xs font-mono font-semibold text-[#B9FA2D]">
                        STEP {item.step}
                      </span>
                      <h3 className="mt-5 text-xl font-semibold text-[#131820]">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#525866]">{item.detail}</p>
                    </div>
                  </HoverLiftCard>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>

          {/* Modern Architectural Studio & Diaspora Confidence Split */}
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 items-center rounded-[36px] border border-black/10 bg-[#F4F1EA] p-6 sm:p-10 lg:p-12">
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
