import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, Ship, Hammer, CheckCircle2 } from "lucide-react";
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

const BUILD_ADVANTAGES = [
  {
    num: "01",
    title: "Predictable Build Windows",
    detail: "4–5 weeks factory fabrication plus 7–22 day on-site lock-up—avoiding traditional block delays.",
  },
  {
    num: "02",
    title: "Coastal & Termite Defense",
    detail: "Galvanized G550 steel chassis and moisture-sealed panels built for humid Caribbean climates.",
  },
  {
    num: "03",
    title: "Solar & Rainwater Autonomy",
    detail: "Standing-seam roofs pre-engineered for 3kW–8kW solar arrays and rainwater cistern tie-ins.",
  },
  {
    num: "04",
    title: "Remote Diaspora Transparency",
    detail: "Itemized fixed pricing, stamped CAD documentation, and clear milestone reporting from port to keys.",
  },
];

const CLIENT_PROFILES = [
  {
    num: "01",
    title: "Jamaican Families",
    desc: "1, 2 & 3-bedroom residences delivered cleanly on family plots without runaway material costs.",
  },
  {
    num: "02",
    title: "Returning Diaspora",
    desc: "Structured end-to-end delivery for UK, US & Canadian buyers building back home with confidence.",
  },
  {
    num: "03",
    title: "Landowners & Contractors",
    desc: "Barcoded flat-pack port kits supplied with full erection drawings for your local mason & crew.",
  },
  {
    num: "04",
    title: "Boutique Hospitality",
    desc: "Scalable cabin clusters and multi-bedroom villas designed for coastal Airbnb & eco-retreats.",
  },
];

const PARISHES = [
  "Kingston & St. Andrew",
  "St. Catherine",
  "Clarendon",
  "Manchester",
  "St. Elizabeth",
  "Westmoreland",
  "Hanover",
  "St. James",
  "Trelawny",
  "St. Ann",
  "St. Mary",
  "Portland",
  "St. Thomas",
];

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
                  <div className="flex flex-col sm:flex-row sm:flex-nowrap items-stretch sm:items-center gap-2.5">
                    <Link
                      href="/homes"
                      className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2 xl:gap-2.5 rounded-full bg-[#B9FA2D] py-2 pl-4 xl:pl-5 pr-2 text-xs xl:text-sm font-semibold text-[#131820] whitespace-nowrap transition-transform hover:scale-[1.03]"
                    >
                      <span>Explore Home Kits</span>
                      <span className="flex h-7 w-7 xl:h-8 xl:w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
                      </span>
                    </Link>
                    <Link
                      href="/contact"
                      className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-2 xl:gap-2.5 rounded-full bg-white py-2 pl-4 xl:pl-5 pr-2 text-xs xl:text-sm font-semibold text-[#131820] whitespace-nowrap transition-transform hover:scale-[1.02]"
                    >
                      <span>Speak With Us</span>
                      <span className="flex h-7 w-7 xl:h-8 xl:w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-3.5 w-3.5 xl:h-4 xl:w-4" />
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

      {/* 3. Architectural Factory Precision Split */}
      <section className="bg-white py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:gap-12 lg:grid-cols-12 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] sm:rounded-[32px] border border-black/10 bg-[#EAE5DA] shadow-md">
                <Image
                  src="/images/framer-factory-build.jpg"
                  alt="Precision modular framing inside controlled fabrication bay"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute bottom-4 left-4 rounded-full bg-[#131820]/90 px-4 py-1.5 text-[11px] font-mono font-semibold text-[#B9FA2D] backdrop-blur-md">
                  CONTROLLED FACTORY FABRICATION
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 space-y-6">
              <div>
                <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#C24127] mb-2">
                  Built Differently
                </div>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820] leading-[1.06]">
                  Engineered in the Factory.{" "}
                  <span
                    style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                    className="italic font-semibold"
                  >
                    Finished for Island Life.
                  </span>
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#525866]">
                  Traditional site-built homes face weather halts, fluctuating material bills, and uneven finishes. Our pre-fabricated modules are CNC-cut under controlled factory tolerances before shipping to Jamaica.
                </p>
              </div>

              <div className="divide-y divide-black/10 border-y border-black/10">
                {BUILD_ADVANTAGES.map((item) => (
                  <div key={item.num} className="py-3.5 sm:py-4 flex items-start gap-4">
                    <span className="mt-0.5 text-xs font-mono font-bold text-[#C24127]">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-base font-semibold text-[#131820]">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs sm:text-sm text-[#525866] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <Link
                  href="/homes"
                  className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-3 rounded-full bg-[#131820] py-2.5 pl-6 pr-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
                >
                  <span>Compare 1–3 Bed Kits</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B9FA2D] text-[#131820] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Islandwide Ports & Who We Serve */}
      <section className="bg-[#F4F1EA] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-12">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#C24127] mb-2">
                  Islandwide Reach
                </div>
                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                  Two Arrival Ports.{" "}
                  <span
                    style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                    className="italic font-semibold"
                  >
                    All 14 Parishes.
                  </span>
                </h2>
              </div>
              <Link
                href="/contact"
                className="text-sm font-semibold text-[#131820] hover:text-[#C24127] transition-colors"
              >
                Ask about your parish lot →
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-12 items-stretch">
            {/* Left Dark Logistics Hub Card */}
            <Reveal className="lg:col-span-5 flex">
              <div className="flex flex-1 flex-col justify-between rounded-[24px] sm:rounded-[32px] bg-[#131820] p-5 sm:p-8 text-white shadow-lg space-y-6">
                <div className="space-y-4">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#0F1319] border border-white/10">
                    <Image
                      src="/images/service-port.jpg"
                      alt="Containerized modular kits staged at Jamaican shipping terminal"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold">
                    Kingston & Montego Bay Port Routing
                  </h3>
                  <p className="text-sm leading-relaxed text-white/75">
                    Every shipment is routed to whichever Jamaican port minimizes inland trucking to your plot, complete with commercial invoices, bills of lading, and stamped framing drawings.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-white/12 pt-5 text-xs">
                  <div className="rounded-xl bg-white/5 p-3.5 border border-white/10">
                    <div className="font-mono text-[#B9FA2D] uppercase">Kingston Freeport</div>
                    <div className="mt-1 text-white/75">South & East Parishes</div>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3.5 border border-white/10">
                    <div className="font-mono text-[#B9FA2D] uppercase">Montego Bay</div>
                    <div className="mt-1 text-white/75">North & West Parishes</div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Client Profiles + Parish Matrix */}
            <Reveal delay={0.08} className="lg:col-span-7 flex">
              <div className="flex flex-1 flex-col justify-between rounded-[24px] sm:rounded-[32px] border border-black/10 bg-white p-5 sm:p-8 space-y-6">
                <div>
                  <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#C24127] mb-4">
                    Who We Build For
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {CLIENT_PROFILES.map((p) => (
                      <div
                        key={p.num}
                        className="rounded-2xl border border-black/8 bg-[#F9F8F4] p-4 sm:p-5 space-y-1.5"
                      >
                        <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#C24127]">
                          <CheckCircle2 className="h-4 w-4 text-[#131820] fill-[#B9FA2D]" />
                          <span>{p.num}</span>
                        </div>
                        <h3 className="text-base font-semibold text-[#131820]">{p.title}</h3>
                        <p className="text-xs sm:text-sm text-[#525866] leading-relaxed">
                          {p.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-black/10 pt-5">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#525866] mb-3">
                    Active Delivery & Assembly Across Jamaica
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {PARISHES.map((parish) => (
                      <span
                        key={parish}
                        className="rounded-full border border-black/10 bg-[#F4F1EA] px-3 py-1 text-[11px] font-medium text-[#131820]"
                      >
                        {parish}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Interactive Homeowner & Diaspora Testimonials */}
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
