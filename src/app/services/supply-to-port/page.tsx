import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Ship, FileCheck2, Anchor } from "lucide-react";
import { HOME_MODELS } from "@/data/homes";
import { KitEstimator } from "@/components/KitEstimator";
import {
  Reveal,
  HeroEntrance,
  StaggerGrid,
  StaggerItem,
  HoverLiftCard,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Supply Pre-Fabricated Home Kits to Jamaica Port",
  description:
    "Order ready-to-assemble 1-Bed, 2-Bed, and 3-Bed pre-fabricated steel home kits shipped directly to Kingston Freeport or Port of Montego Bay.",
};

export default function SupplyToPortPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#131820] text-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <HeroEntrance delay={0.05}>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-mono uppercase tracking-widest text-[#B9FA2D]">
                <Ship className="h-3.5 w-3.5" />
                Service 01 · Port Kit Delivery
              </div>
            </HeroEntrance>
            <HeroEntrance delay={0.13}>
              <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.05]">
                Supply Pre-Fabricated Home Kits{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold text-[#B9FA2D]"
                >
                  to Jamaica Port.
                </span>
              </h1>
            </HeroEntrance>
            <HeroEntrance delay={0.21}>
              <p className="text-base sm:text-lg leading-relaxed text-white/80">
                We simplify sourcing and ocean logistics for Jamaican homeowners, contractors, and developers. Choose a{" "}
                <strong className="text-white">1 Bed, 2 Bed, or 3 Bed</strong> precision-manufactured kit packed inside shipping containers and delivered directly to{" "}
                <strong className="text-white">Kingston Freeport</strong> or{" "}
                <strong className="text-white">Port of Montego Bay</strong>.
              </p>
            </HeroEntrance>
            <HeroEntrance delay={0.28}>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/contact?service=supply-to-port"
                  className="inline-flex items-center gap-2 rounded-full bg-[#B9FA2D] px-6 py-3.5 text-sm font-semibold text-[#131820] transition-transform hover:scale-[1.03]"
                >
                  Request Port Kit Quote
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href="#port-kits"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Compare 1, 2 & 3 Bed Kits
                </a>
              </div>
            </HeroEntrance>
          </div>

          <HeroEntrance delay={0.16} className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border border-white/15">
              <Image
                src="/images/service-port.jpg"
                alt="Containerized pre-fabricated home kits at Caribbean port"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* 1 Bed / 2 Bed / 3 Bed Kit Cards */}
      <section id="port-kits" className="py-16 lg:py-24 bg-[#F4F1EA]">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <div className="text-xs font-mono uppercase tracking-widest text-[#C24127] mb-2">
                Available Port Configurations
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                Choose Your 1, 2, or 3{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  Bedroom Kit.
                </span>
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-6 lg:grid-cols-3">
            {HOME_MODELS.map((model) => (
              <StaggerItem key={model.slug} className="flex">
                <HoverLiftCard className="w-full flex">
                  <div className="group flex flex-1 flex-col justify-between overflow-hidden rounded-[28px] border border-black/10 bg-white transition-shadow hover:shadow-lg">
                    <div>
                      <div className="relative aspect-[4/3] bg-[#EAE5DA] overflow-hidden">
                        <Image
                          src={model.image}
                          alt={model.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 1024px) 100vw, 33vw"
                        />
                        <div className="absolute top-4 left-4 rounded-full bg-[#131820] px-3.5 py-1 text-xs font-mono font-semibold text-[#B9FA2D]">
                          {model.bedrooms} BEDROOM KIT
                        </div>
                      </div>
                      <div className="p-7">
                        <div className="text-xs font-mono uppercase text-[#525866]">
                          {model.containerFit}
                        </div>
                        <h3 className="mt-1 text-2xl font-semibold text-[#131820]">{model.name}</h3>
                        <p className="mt-2 text-sm text-[#525866]">{model.tagline}</p>

                        <ul className="mt-5 space-y-2 border-t border-black/8 pt-4 text-sm text-[#131820]">
                          {model.highlights.slice(0, 3).map((h) => (
                            <li key={h} className="flex items-start gap-2">
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#131820] fill-[#B9FA2D] mt-0.5" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="border-t border-black/8 bg-[#F9F8F4] px-7 py-5 flex items-center justify-between">
                      <div>
                        <div className="text-[11px] font-mono uppercase text-[#525866]">
                          CIF Port Price
                        </div>
                        <div className="text-xl font-mono font-semibold text-[#131820]">
                          ${model.supplyPortPriceUsd.toLocaleString()} USD
                        </div>
                      </div>
                      <Link
                        href={`/homes/${model.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#131820] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#272D36]"
                      >
                        Floor Plan & Manifest
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#B9FA2D]" />
                      </Link>
                    </div>
                  </div>
                </HoverLiftCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Port Logistics & Estimator */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <StaggerGrid className="grid gap-6 md:grid-cols-3 mb-16">
            <StaggerItem>
              <HoverLiftCard className="h-full">
                <div className="h-full rounded-3xl border border-black/10 bg-[#F9F8F4] p-7">
                  <Anchor className="h-7 w-7 text-[#C24127] mb-4" />
                  <h3 className="text-xl font-semibold text-[#131820]">Kingston & Montego Bay Ports</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                    We route containers to whichever port minimizes your inland trucking distance—serving south coast and east parishes via Kingston, and north/west parishes via Montego Bay.
                  </p>
                </div>
              </HoverLiftCard>
            </StaggerItem>
            <StaggerItem>
              <HoverLiftCard className="h-full">
                <div className="h-full rounded-3xl border border-black/10 bg-[#F9F8F4] p-7">
                  <FileCheck2 className="h-7 w-7 text-[#C24127] mb-4" />
                  <h3 className="text-xl font-semibold text-[#131820]">Customs & Engineering Pack</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                    Every shipment arrives with commercial invoice, itemized HS-coded packing list, Bill of Lading, and structural framing drawings ready for customs brokers and parish councils.
                  </p>
                </div>
              </HoverLiftCard>
            </StaggerItem>
            <StaggerItem>
              <HoverLiftCard className="h-full">
                <div className="h-full rounded-3xl border border-black/10 bg-[#F9F8F4] p-7">
                  <Ship className="h-7 w-7 text-[#C24127] mb-4" />
                  <h3 className="text-xl font-semibold text-[#131820]">Builder-Ready Labeling</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525866]">
                    If you are supplying a kit to your own Jamaican contractor, every steel stud, roof truss, fastener box, and panel is clearly numbered to match our step-by-step erection manual.
                  </p>
                </div>
              </HoverLiftCard>
            </StaggerItem>
          </StaggerGrid>

          <Reveal>
            <KitEstimator />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
