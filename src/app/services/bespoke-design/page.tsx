import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Compass, Layers, Sparkles } from "lucide-react";
import {
  Reveal,
  HeroEntrance,
  StaggerGrid,
  StaggerItem,
  HoverLiftCard,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Bespoke Design Service (Design / Build / Ship / Assemble)",
  description:
    "Custom pre-fabricated modular homes in Jamaica. End-to-end Design, Build, Ship, and Assemble tailored to your lot, lifestyle, and investment goals.",
};

const BESPOKE_WORKFLOW = [
  {
    step: "01 · DESIGN",
    title: "Architectural & Lot Study",
    desc: "We review your Jamaican survey diagram, hillside slope, trade-wind orientation, and room brief to produce custom 3D renders and floor plans.",
  },
  {
    step: "02 · BUILD",
    title: "Precision Factory Fabrication",
    desc: "Your custom floor plan is translated into CNC-punched G550 steel modules, tailored insulated panels, and bespoke kitchen & glazing packages.",
  },
  {
    step: "03 · SHIP",
    title: "Containerized Port Delivery",
    desc: "Custom components are barcoded, crated, insured, and shipped smoothly to Kingston Freeport or Montego Bay with full engineering documentation.",
  },
  {
    step: "04 · ASSEMBLE",
    title: "On-Site Erection & Maintenance",
    desc: "Our islandwide crew builds your bespoke residence on-site, installs off-grid solar or rainwater upgrades, and provides ongoing maintenance care.",
  },
];

export default function BespokeDesignPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#F4F1EA] py-16 lg:py-24 border-b border-black/8">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <HeroEntrance delay={0.05}>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#131820] px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-[#B9FA2D]">
                <Compass className="h-3.5 w-3.5" />
                Service 03 · Design / Build / Ship / Assemble
              </div>
            </HeroEntrance>
            <HeroEntrance delay={0.13}>
              <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-[#131820] leading-[1.05]">
                Bespoke Pre-Fab{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  Design Service.
                </span>
              </h1>
            </HeroEntrance>
            <HeroEntrance delay={0.21}>
              <p className="text-base sm:text-lg leading-relaxed text-[#525866]">
                Your home should reflect the way you want to live—not force you into a rigid catalog box. Work directly with our architects and structural engineers to design, manufacture, ship, and assemble a custom prefabricated home around your land and lifestyle in Jamaica.
              </p>
            </HeroEntrance>
            <HeroEntrance delay={0.28}>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/contact?service=bespoke-design&model=bespoke"
                  className="inline-flex items-center gap-2 rounded-full bg-[#131820] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#272D36] transition-transform hover:scale-[1.02]"
                >
                  Start a Bespoke Design Brief
                  <ArrowUpRight className="h-4 w-4 text-[#B9FA2D]" />
                </Link>
                <Link
                  href="/homes"
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3.5 text-sm font-semibold text-[#131820] hover:bg-[#EAE5DA]"
                >
                  See Standard 1–3 Bed Starting Points
                </Link>
              </div>
            </HeroEntrance>
          </div>

          <HeroEntrance delay={0.16} className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-black/10 shadow-md">
              <Image
                src="/images/service-bespoke.jpg"
                alt="Bespoke architectural plans, scale model, steel profile and timber swatches"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* Design / Build / Ship / Assemble 4-stage pipeline */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <div className="text-xs font-mono uppercase tracking-widest text-[#C24127] mb-2">
                End-to-End Delivery
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                Design · Build · Ship ·{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  Assemble.
                </span>
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {BESPOKE_WORKFLOW.map((item) => (
              <StaggerItem key={item.step} className="flex">
                <HoverLiftCard className="w-full flex">
                  <div className="w-full rounded-3xl border border-black/10 bg-[#F9F8F4] p-7 transition-shadow hover:shadow-md">
                    <span className="inline-flex rounded-full bg-[#131820] px-3 py-1 text-xs font-mono font-semibold text-[#B9FA2D]">
                      {item.step}
                    </span>
                    <h3 className="mt-5 text-xl font-semibold text-[#131820]">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#525866]">{item.desc}</p>
                  </div>
                </HoverLiftCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* What can be customized */}
      <section className="bg-[#131820] text-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid gap-10 lg:grid-cols-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B9FA2D]">
              <Sparkles className="h-4 w-4" />
              Tailored Architecture
            </div>
            <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
              Custom Layouts, Sloped Lots &{" "}
              <span
                style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                className="italic font-semibold text-[#B9FA2D]"
              >
                Hospitality Builds.
              </span>
            </h2>
            <p className="text-base leading-relaxed text-white/75">
              Because our cold-formed steel system is driven by parametric CAD software rather than fixed shipping containers, we are not limited to 8-foot box widths. Combine wide spans, two-story urban footprints, wrap-around decks, or clustered boutique cabins.
            </p>

            <div className="grid gap-3 sm:grid-cols-2 pt-2">
              {[
                "Custom 4+ bedroom & two-story plans",
                "Sloped hillside pier foundations",
                "Multi-unit Airbnb & eco-resort clusters",
                "Signature cedar, stone & metal claddings",
                "Plunge pool decks & outdoor kitchens",
                "Off-grid solar + rainwater autonomy",
              ].map((feat) => (
                <div key={feat} className="flex items-start gap-2.5 text-sm">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B9FA2D] mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] border border-white/15">
              <Image
                src="/images/hero.jpg"
                alt="Custom hillside modular home overlooking the Jamaican sea"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#0F1319]/85 p-4 backdrop-blur-md border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Layers className="h-5 w-5 text-[#B9FA2D]" />
                  <span className="text-xs sm:text-sm font-medium">
                    Send us your survey plan or rough sketch to begin
                  </span>
                </div>
                <Link
                  href="/contact?service=bespoke-design&model=bespoke"
                  className="text-xs font-mono font-semibold text-[#B9FA2D] whitespace-nowrap ml-3 hover:underline"
                >
                  BOOK STUDIO CALL →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
