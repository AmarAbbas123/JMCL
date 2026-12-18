import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Hammer, Clock, ShieldCheck } from "lucide-react";
import {
  Reveal,
  HeroEntrance,
  StaggerGrid,
  StaggerItem,
  HoverLiftCard,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Assemble Pre-Fabricated Kits On Site in Jamaica",
  description:
    "Professional on-site erection, foundation coordination, MEP installation, and post-build maintenance for pre-fabricated home kits across all 14 parishes of Jamaica.",
};

const ASSEMBLY_PHASES = [
  {
    phase: "Week 1–2 (Pre-Arrival)",
    title: "Site Prep & Pier/Slab Foundation",
    detail:
      "While your container is in transit, we coordinate with your local mason or dispatch our foundation crew to pour concrete piers or reinforced slab-on-grade to exact structural tolerances.",
  },
  {
    phase: "Day 1–3 On-Site",
    title: "Port Clearance, Haulage & Layout",
    detail:
      "Containers are trucked from Kingston or Montego Bay straight to your plot, unloaded by telehandler/crane, and anchor plates are laser-leveled onto your cured foundation.",
  },
  {
    phase: "Day 4–14 On-Site",
    title: "Steel Frame & Weather-Tight Lock-Up",
    detail:
      "Numbered G550 steel wall cassettes, trusses, insulated wall panels, standing-seam roof sheets, and impact windows are bolted in place—creating a storm-tight shell.",
  },
  {
    phase: "Weeks 3–6",
    title: "MEP Rough-In, Interior Finishes & Handover",
    detail:
      "Licensed electricians and plumbers complete 110V/220V wiring, solar prep, bath wet-rooms, cabinetry, flooring, and veranda decking—followed by walkthrough and warranty activation.",
  },
];

export default function AssembleOnSitePage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#F4F1EA] py-16 lg:py-24 border-b border-black/8">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <HeroEntrance delay={0.05}>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#131820] px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-[#B9FA2D]">
                <Hammer className="h-3.5 w-3.5" />
                Service 02 · Islandwide On-Site Assembly
              </div>
            </HeroEntrance>
            <HeroEntrance delay={0.13}>
              <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-[#131820] leading-[1.05]">
                Assemble Pre-Fabricated Kits{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  On Site.
                </span>
              </h1>
            </HeroEntrance>
            <HeroEntrance delay={0.21}>
              <p className="text-base sm:text-lg leading-relaxed text-[#525866]">
                Once your home arrives in Jamaica, our specialized erection crews take care of everything—from port haulage and structural bolting to roofing, utilities, interior finishes, and long-term maintenance across all 14 parishes.
              </p>
            </HeroEntrance>
            <HeroEntrance delay={0.28}>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/contact?service=assemble-on-site"
                  className="inline-flex items-center gap-2 rounded-full bg-[#131820] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#272D36] transition-transform hover:scale-[1.02]"
                >
                  Book Site Assessment & Assembly Quote
                  <ArrowUpRight className="h-4 w-4 text-[#B9FA2D]" />
                </Link>
                <Link
                  href="/homes"
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3.5 text-sm font-semibold text-[#131820] hover:bg-[#EAE5DA]"
                >
                  View 1–3 Bed Turnkey Prices
                </Link>
              </div>
            </HeroEntrance>
          </div>

          <HeroEntrance delay={0.16} className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-black/10 shadow-md">
              <Image
                src="/images/service-assembly.jpg"
                alt="Crew assembling a galvanized steel pre-fabricated home kit in Jamaica"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* Assembly Timeline */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <div className="text-xs font-mono uppercase tracking-widest text-[#C24127] mb-2">
                Predictable Build Schedule
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                From Container Delivery to{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  Move-In Ready.
                </span>
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-5 md:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {ASSEMBLY_PHASES.map((item) => (
              <StaggerItem key={item.title} className="flex">
                <HoverLiftCard className="w-full flex">
                  <div className="w-full rounded-3xl border border-black/10 bg-[#F9F8F4] p-7 flex flex-col justify-between transition-shadow hover:shadow-md">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#131820] px-3 py-1 text-xs font-mono font-semibold text-[#B9FA2D]">
                        <Clock className="h-3 w-3" />
                        {item.phase}
                      </span>
                      <h3 className="mt-5 text-xl font-semibold text-[#131820]">{item.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#525866]">{item.detail}</p>
                    </div>
                  </div>
                </HoverLiftCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Two Assembly Packages */}
      <section className="bg-[#131820] text-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <div className="text-xs font-mono uppercase tracking-widest text-[#B9FA2D] mb-2">
                Flexible Scope
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">
                Choose Lock-Up Only or Full{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold text-[#B9FA2D]"
                >
                  Turnkey Handover.
                </span>
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-6 lg:grid-cols-2">
            <StaggerItem>
              <HoverLiftCard className="h-full">
                <div className="h-full rounded-[28px] border border-white/15 bg-white/5 p-8 space-y-5">
                  <div className="text-xs font-mono uppercase tracking-widest text-[#B9FA2D]">
                    Tier 1 · Structural Shell Erection
                  </div>
                  <h3 className="text-2xl font-semibold">Weather-Tight Lock-Up Package</h3>
                  <p className="text-sm text-white/75 leading-relaxed">
                    Ideal if you already have trusted local finishing trades for tiling, painting, or custom cabinetry, but want factory-trained specialists to erect the hurricane-rated shell.
                  </p>
                  <ul className="space-y-2.5 text-sm pt-2">
                    {[
                      "Port-to-plot container transport & crane offload",
                      "Full steel portal frame, roof trusses & hold-down anchoring",
                      "Insulated wall/roof panel installation & weather sealing",
                      "Exterior hurricane windows, sliding doors & standing-seam roof",
                    ].map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B9FA2D] mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </HoverLiftCard>
            </StaggerItem>

            <StaggerItem>
              <HoverLiftCard className="h-full">
                <div className="h-full rounded-[28px] border border-[#B9FA2D]/50 bg-[#1B2330] p-8 space-y-5">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B9FA2D]">
                    <ShieldCheck className="h-4 w-4" />
                    Tier 2 · Complete Turnkey Handover (Most Popular)
                  </div>
                  <h3 className="text-2xl font-semibold">Keys-in-Hand Islandwide Build</h3>
                  <p className="text-sm text-white/75 leading-relaxed">
                    Our end-to-end solution for busy families and overseas diaspora investors. You step into a clean, commissioned home ready for furniture.
                  </p>
                  <ul className="space-y-2.5 text-sm pt-2">
                    {[
                      "Everything in Tier 1 Structural Lock-Up",
                      "Licensed 110V/220V electrical, plumbing, septic & JPS/NWC tie-in prep",
                      "Full kitchen installation, tiled bathrooms, flooring & interior trim",
                      "Veranda deck build, solar/cistern commissioning & 10-year warranty",
                    ].map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B9FA2D] mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </HoverLiftCard>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
}
