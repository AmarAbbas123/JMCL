import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldCheck, Ship, Hammer, Compass, Wrench } from "lucide-react";
import { HOME_MODELS } from "@/data/homes";
import { CORE_SERVICES, ENGINEERING_PILLARS, PROCESS_STEPS } from "@/data/services";
import { AdaptableShowcase } from "@/components/AdaptableShowcase";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  HeroBackdropMotion,
  HeroEntrance,
  HoverLiftCard,
  AnimatedNumber,
} from "@/components/motion/MotionPrimitives";

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 1. Architectural Hero Section with Parallax Backdrop & Staggered Entrance */}
      <section className="mx-auto max-w-[1440px] px-4 pt-4 pb-16 sm:px-8 lg:px-12 lg:pt-6">
        <div className="relative overflow-hidden rounded-[32px] lg:rounded-[40px] bg-[#131820] text-white min-h-[600px] lg:min-h-[680px] flex items-end">
          <HeroBackdropMotion>
            <Image
              src="/images/hero.jpg"
              alt="Contemporary pre-fabricated modular home overlooking the Jamaican coastline"
              fill
              priority
              className="object-cover object-center opacity-75"
              sizes="100vw"
            />
          </HeroBackdropMotion>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1319] via-[#131820]/65 to-transparent pointer-events-none" />

          <div className="relative z-10 w-full p-7 sm:p-12 lg:p-16">
            <div className="max-w-3xl space-y-6">
              <HeroEntrance delay={0.05}>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-[#B9FA2D] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#B9FA2D] beacon-dot" />
                  Designs · Sources · Ships · Builds · Maintains in Jamaica
                </div>
              </HeroEntrance>

              <HeroEntrance delay={0.14}>
                <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-semibold tracking-tight leading-[1.04] text-white">
                  Affordable Homes.
                  <br />
                  Built for Jamaica.
                </h1>
              </HeroEntrance>

              <HeroEntrance delay={0.22}>
                <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-white/85">
                  Quality hurricane-engineered pre-fabricated homes offering a faster, smarter way to own in Jamaica. Choose from ready-to-ship{" "}
                  <span className="text-white font-semibold">1, 2, and 3-bedroom kits</span> delivered to port, add full{" "}
                  <span className="text-white font-semibold">on-site assembly</span>, or commission a{" "}
                  <span className="text-white font-semibold">bespoke architectural build</span>.
                </p>
              </HeroEntrance>

              <HeroEntrance delay={0.3}>
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    href="/homes"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#B9FA2D] px-6 py-3.5 text-sm font-semibold text-[#131820] transition-transform hover:scale-[1.03] active:scale-[0.98]"
                  >
                    Explore 1–3 Bed Home Kits
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link
                    href="/services/bespoke-design"
                    className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20 hover:scale-[1.02]"
                  >
                    Bespoke Design Service
                  </Link>
                </div>
              </HeroEntrance>
            </div>

            <HeroEntrance delay={0.38}>
              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-4">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-white/55">
                    Kit Options
                  </div>
                  <div className="mt-1 text-base sm:text-lg font-semibold">1, 2 & 3 Bed + Custom</div>
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-white/55">
                    Wind Engineering
                  </div>
                  <div className="mt-1 text-base sm:text-lg font-semibold">
                    <AnimatedNumber value={160} suffix="+ mph" /> Cat-5 Steel
                  </div>
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-white/55">
                    Port Delivery
                  </div>
                  <div className="mt-1 text-base sm:text-lg font-semibold">Kingston & Montego Bay</div>
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-white/55">
                    Kit Starting Price
                  </div>
                  <div className="mt-1 text-base sm:text-lg font-semibold font-mono text-[#B9FA2D]">
                    From <AnimatedNumber value={38500} prefix="$" /> USD
                  </div>
                </div>
              </div>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* 2. Three Core Services Section */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between mb-12">
              <div className="max-w-2xl">
                <div className="mb-3 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#525866]">
                  <span className="h-2 w-2 rounded-full bg-[#C24127]" />
                  Our Core Services
                </div>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                  Supply to Port. Assemble On-Site. Bespoke Design.
                </h2>
              </div>
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#131820] hover:text-[#C24127] transition-colors"
              >
                View full service & maintenance breakdown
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
                    <article className="group flex flex-1 flex-col overflow-hidden rounded-[28px] border border-black/10 bg-[#F9F8F4] transition-shadow hover:shadow-xl">
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE5DA]">
                        <Image
                          src={service.image}
                          alt={service.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 1024px) 100vw, 33vw"
                        />
                        <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#131820]/90 px-3.5 py-1.5 text-xs font-mono font-semibold text-[#B9FA2D] backdrop-blur-sm">
                          <Icon className="h-3.5 w-3.5" />
                          SERVICE {service.number}
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-7">
                        <div>
                          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#131820]">
                            {service.title}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-[#525866]">
                            {service.summary}
                          </p>

                          <ul className="mt-5 space-y-2.5 border-t border-black/8 pt-5">
                            {service.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-2.5 text-sm text-[#131820]">
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#131820] fill-[#B9FA2D] mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-7 pt-2">
                          <Link
                            href={service.href}
                            className="inline-flex w-full items-center justify-between rounded-full bg-[#131820] px-5 py-3 text-sm font-semibold text-white transition-colors group-hover:bg-[#C24127]"
                          >
                            {service.ctaLabel}
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  </HoverLiftCard>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. 1 Bed / 2 Bed / 3 Bed Home Kit Showcase */}
      <section className="bg-[#131820] py-20 lg:py-28 text-white">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between mb-12">
              <div className="max-w-2xl">
                <div className="mb-3 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B9FA2D]">
                  <span className="h-2 w-2 rounded-full bg-[#B9FA2D] beacon-dot" />
                  Supply to Port · 1, 2 & 3 Bedroom Models
                </div>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                  Pre-Fabricated Home Kits Ready for Jamaica.
                </h2>
              </div>
              <Link
                href="/homes"
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors self-start"
              >
                Compare & Estimate All Kits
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
                        alt={`${model.name} - ${model.bedrooms} bedroom pre-fabricated home in Jamaica`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                      />
                      <div className="absolute top-4 left-4 rounded-full bg-[#131820]/90 px-3.5 py-1 text-xs font-mono font-semibold text-[#B9FA2D] backdrop-blur-sm">
                        {model.bedrooms} BEDROOM · {model.areaSqFt} SQ FT
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-7">
                      <div>
                        <div className="text-xs font-mono uppercase tracking-wider text-white/55">
                          {model.series}
                        </div>
                        <h3 className="mt-1 text-2xl font-semibold text-white group-hover:text-[#B9FA2D] transition-colors">
                          {model.name}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-white/70">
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
                            View Plan & Specs
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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

      {/* 4. Interactive "Designed to Adapt — Inside and Out" */}
      <AdaptableShowcase />

      {/* 5. Engineering Pillars + Maintenance Care */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <Reveal className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C24127]">
                <ShieldCheck className="h-4 w-4" />
                Built for Caribbean Standards
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                Low Cost Never Means Low Standard.
              </h2>
              <p className="text-base leading-relaxed text-[#525866]">
                Traditional concrete construction in Jamaica often suffers from material waste, unpredictable contractor timelines, and exposed reinforcement corrosion. Our precision steel modular system keeps costs disciplined while upgrading hurricane and thermal resilience.
              </p>
              <div className="rounded-2xl border border-black/10 bg-[#F4F1EA] p-5 flex items-start gap-3.5">
                <Wrench className="h-5 w-5 shrink-0 text-[#C24127] mt-0.5" />
                <div className="text-sm text-[#131820]">
                  <span className="font-semibold">End-to-End Maintenance:</span> Our commitment does not end at handover. We provide optional scheduled roof, fastener, seal, and solar checkups across Jamaica.
                </div>
              </div>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#131820] px-6 py-3 text-sm font-semibold text-white hover:bg-[#272D36] transition-colors"
                >
                  Meet Our Engineering & Leadership Team
                  <ArrowUpRight className="h-4 w-4 text-[#B9FA2D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </Reveal>

            <StaggerGrid className="lg:col-span-7 grid gap-4 sm:grid-cols-2" stagger={0.07}>
              {ENGINEERING_PILLARS.map((pillar) => (
                <StaggerItem key={pillar.title}>
                  <HoverLiftCard className="h-full">
                    <div className="h-full rounded-3xl border border-black/10 bg-[#F9F8F4] p-6 sm:p-7 transition-shadow hover:shadow-md">
                      <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#131820] text-[#B9FA2D]">
                        <CheckCircle2 className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-semibold text-[#131820]">{pillar.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                        {pillar.description}
                      </p>
                    </div>
                  </HoverLiftCard>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 6. Simple Steps to Build Better */}
      <section className="bg-[#F4F1EA] py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#525866]">
                <span className="h-2 w-2 rounded-full bg-[#131820]" />
                How It Works
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                From Vision to Keys in Four Clear Steps.
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {PROCESS_STEPS.map((item) => (
              <StaggerItem key={item.step} className="flex">
                <HoverLiftCard className="w-full flex">
                  <div className="flex flex-1 flex-col justify-between rounded-3xl border border-black/10 bg-white p-7 transition-shadow hover:shadow-md">
                    <div>
                      <span className="inline-flex rounded-full bg-[#131820] px-3 py-1 text-xs font-mono font-semibold text-[#B9FA2D]">
                        STEP {item.step}
                      </span>
                      <h3 className="mt-5 text-xl font-semibold text-[#131820]">{item.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#525866]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </HoverLiftCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
}
