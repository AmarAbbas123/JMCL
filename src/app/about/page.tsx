import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, Ship, Hammer } from "lucide-react";
import { TestimonialStage } from "@/components/TestimonialStage";
import {
  Reveal,
  HeroBackdropMotion,
  HeroEntrance,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn how Jamaica Low Cost Homes designs, sources, ships, builds, and maintains hurricane-resilient pre-fabricated homes across Jamaica.",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* 1. Cinematic Full-Bleed Architectural Hero */}
      <section className="mx-auto max-w-[1440px] px-3 pt-2 pb-10 sm:px-8 sm:pt-3 sm:pb-12 lg:px-12 lg:pt-5">
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] lg:rounded-[36px] bg-[#0F1319] text-white min-h-[460px] sm:min-h-[550px] flex flex-col justify-between">
          <HeroBackdropMotion>
            <Image
              src="/images/completed-solar.jpg"
              alt="Completed solar-ready pre-fabricated modular home in Jamaica"
              fill
              priority
              className="object-cover object-center opacity-70"
              sizes="100vw"
            />
          </HeroBackdropMotion>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F14]/92 via-[#0F1319]/60 to-[#0F1319]/65 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F14]/95 via-transparent to-[#0B0F14]/45 pointer-events-none" />

          {/* Top Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 sm:gap-4 px-5 pt-5 sm:px-12 sm:pt-9 lg:px-14">
            <HeroEntrance delay={0.05}>
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.16em] text-[#B9FA2D]">
                <span className="h-2 w-2 rounded-full bg-[#B9FA2D] beacon-dot" />
                About Us · Mission & Craft
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.1}>
              <a
                href="#mission"
                className="rounded-full border border-white/25 bg-[#0F1319]/65 px-4 py-1.5 text-xs font-mono uppercase tracking-wider text-white/90 backdrop-blur-md hover:bg-white hover:text-[#131820] transition-colors"
              >
                Our Mission ↓
              </a>
            </HeroEntrance>
          </div>

          {/* Asymmetric Hero Content */}
          <div className="relative z-10 px-5 pb-6 pt-8 sm:px-12 sm:pb-10 sm:pt-10 lg:px-14 lg:pb-12 space-y-6 sm:space-y-8">
            <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <HeroEntrance delay={0.12}>
                  <h1 className="text-white leading-[0.98] tracking-tight">
                    <span className="block text-[30px] sm:text-5xl lg:text-[60px] font-bold uppercase tracking-[-0.02em]">
                      BUILDING FOR JAMAICA
                    </span>
                    <span
                      style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                      className="mt-1 block text-[30px] sm:text-5xl lg:text-[60px] font-semibold italic text-[#B9FA2D]"
                    >
                      Jamaica Low Cost Homes.
                    </span>
                  </h1>
                </HeroEntrance>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <HeroEntrance delay={0.2}>
                  <p className="text-sm sm:text-base leading-relaxed text-white/85">
                    Dedicated to making hurricane-resilient, well-crafted pre-fabricated homeownership simpler, faster, and more transparent across every parish in Jamaica.
                  </p>
                </HeroEntrance>

                <HeroEntrance delay={0.26}>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                    <Link
                      href="/homes"
                      className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-3 rounded-full bg-[#B9FA2D] py-2.5 pl-5 sm:pl-6 pr-2.5 text-sm font-semibold text-[#131820] transition-transform hover:scale-[1.03]"
                    >
                      <span>Explore Home Kits</span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>
                    <Link
                      href="/contact"
                      className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-3 rounded-full bg-white py-2.5 pl-5 sm:pl-6 pr-2.5 text-sm font-semibold text-[#131820] transition-transform hover:scale-[1.02]"
                    >
                      <span>Speak With Us</span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" />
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
                    Port Hubs
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-semibold text-white">Kingston & MoBay</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    Build Coverage
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-semibold text-white">All 14 Parishes</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    Engineering
                  </dt>
                  <dd className="mt-1 text-sm sm:text-base font-semibold text-white">160+ mph Cat-5 Steel</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                    Guarantee
                  </dt>
                  <dd className="mt-1 text-xs sm:text-base font-mono font-semibold text-[#B9FA2D]">
                    10-Year Frame Warranty
                  </dd>
                </div>
              </dl>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* 2. Mission & Three Disciplines */}
      <section id="mission" className="bg-[#F4F1EA] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-14">
          <div className="grid gap-8 lg:grid-cols-12 items-start">
            <Reveal className="lg:col-span-5">
              <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#C24127] mb-2">
                Why We Exist
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820] leading-[1.06]">
                Practical Advice. Clear Choices.{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  Personal Service.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7 space-y-4 text-sm sm:text-base leading-relaxed text-[#525866]">
              <p>
                Our purpose is simple: to make quality, attractive, and hurricane-resilient homes more accessible to families, returning diaspora, and developers across Jamaica—without the delays and cost overruns of traditional construction.
              </p>
              <p>
                By pairing factory-engineered steel kits with transparent Kingston & Montego Bay shipping, islandwide assembly coordination, and long-term maintenance care, we deliver architectural certainty from blueprint to keys.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-[24px] border border-black/8 bg-white p-6 sm:p-7 space-y-3 shadow-xs">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#131820] text-[#B9FA2D]">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-[#131820]">01 · Architecture & CAD</h3>
                <p className="text-sm leading-relaxed text-[#525866]">
                  Tropical cross-ventilation, solar-ready roofs, and adaptable 1, 2, 3-bedroom and bespoke plans built for Jamaican lots.
                </p>
              </div>
              <div className="rounded-[24px] border border-black/8 bg-white p-6 sm:p-7 space-y-3 shadow-xs">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#131820] text-[#B9FA2D]">
                  <Ship className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-[#131820]">02 · Port & Customs Logistics</h3>
                <p className="text-sm leading-relaxed text-[#525866]">
                  CNC-barcoded container packing, marine transit, bills of lading, and structured clearing packs for Kingston & MoBay.
                </p>
              </div>
              <div className="rounded-[24px] border border-black/8 bg-white p-6 sm:p-7 space-y-3 shadow-xs">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#131820] text-[#B9FA2D]">
                  <Hammer className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-[#131820]">03 · Islandwide Build & Care</h3>
                <p className="text-sm leading-relaxed text-[#525866]">
                  Coordinated erection, MEP finishes, and scheduled coastal maintenance long after move-in across all 14 parishes.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Interactive Homeowner & Diaspora Testimonials */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 space-y-6 sm:space-y-10">
          <Reveal>
            <div className="max-w-2xl">
              <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#C24127] mb-2">
                Trusted by Homeowners
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                Built With Confidence{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  Across Jamaica.
                </span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <TestimonialStage />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
