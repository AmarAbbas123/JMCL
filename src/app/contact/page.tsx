import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import {
  Reveal,
  HeroBackdropMotion,
  HeroEntrance,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Request a quote for a 1-Bed, 2-Bed, or 3-Bed pre-fabricated home kit delivered to Jamaica port, on-site assembly, or bespoke architectural design.",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* 1. Cinematic Full-Bleed Contact Hero */}
      <section className="mx-auto max-w-[1440px] px-3 pt-2 pb-10 sm:px-8 sm:pt-3 sm:pb-12 lg:px-12 lg:pt-5">
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[28px] lg:rounded-[36px] bg-[#0F1319] text-white min-h-[400px] sm:min-h-[480px] flex flex-col justify-between">
          <HeroBackdropMotion>
            <Image
              src="/images/modora-coastal-glass.jpg"
              alt="Modern oceanfront modular glass pavilion perched over Caribbean water"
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
                Start Your Build · Jamaica & Diaspora Desk
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.1}>
              <a
                href="#quote-studio"
                className="rounded-full border border-white/25 bg-[#0F1319]/65 px-4 py-1.5 text-xs font-mono uppercase tracking-wider text-white/90 backdrop-blur-md hover:bg-white hover:text-[#131820] transition-colors"
              >
                24-Hour Quote Turnaround ↓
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
                      DREAMS TO REALITY
                    </span>
                    <span
                      style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                      className="mt-1 block text-[30px] sm:text-5xl lg:text-[60px] font-semibold italic text-[#B9FA2D]"
                    >
                      Start With a Conversation.
                    </span>
                  </h1>
                </HeroEntrance>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <HeroEntrance delay={0.2}>
                  <p className="text-sm sm:text-base leading-relaxed text-white/85">
                    Select a 1, 2, or 3-bedroom kit delivered to port, request on-site assembly across Jamaica, or share your survey plan for a bespoke design consultation.
                  </p>
                </HeroEntrance>
              </div>
            </div>

            {/* Frosted Contact Channels Bar */}
            <HeroEntrance delay={0.28}>
              <div className="grid gap-3.5 sm:gap-4 sm:grid-cols-3 rounded-2xl border border-white/15 bg-[#0F1319]/75 p-4 sm:p-5 backdrop-blur-md text-sm">
                <div className="flex items-center gap-3 min-w-0">
                  <MapPin className="h-5 w-5 shrink-0 text-[#B9FA2D]" />
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                      Logistics Hubs
                    </div>
                    <div className="font-semibold text-white text-xs sm:text-sm">Kingston & Montego Bay</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-5 w-5 shrink-0 text-[#B9FA2D]" />
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                      Email Advisory
                    </div>
                    <div className="font-semibold text-white text-xs sm:text-sm break-all sm:break-normal">hello@jamaicalowcosthomes.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 min-w-0">
                  <Phone className="h-5 w-5 shrink-0 text-[#B9FA2D]" />
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-white/55">
                      Phone & WhatsApp
                    </div>
                    <div className="font-semibold text-white text-xs sm:text-sm">+1 (876) 555-0194</div>
                  </div>
                </div>
              </div>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* 2. Unified Quote Studio Band */}
      <section id="quote-studio" className="bg-[#F4F1EA] py-12 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 items-start">
            <Reveal className="lg:col-span-7">
              <QuoteForm />
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5 lg:sticky lg:top-24">
              <div className="overflow-hidden rounded-[24px] sm:rounded-[32px] border border-black/10 bg-[#131820] text-white shadow-xl">
                {/* Architectural Studio Preview Image */}
                <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-[#0F1319]">
                  <Image
                    src="/images/framer-blueprint-model.jpg"
                    alt="Architectural floor plan, modular scale model and material samples"
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131820] via-[#131820]/30 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0F1319]/80 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.16em] text-[#B9FA2D] backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#B9FA2D] beacon-dot" />
                      Jamaica & Diaspora Desk
                    </span>
                  </div>
                </div>

                {/* Cohesive Studio Advisory & Lead-Time Ledger */}
                <div className="p-5 sm:p-8 space-y-6">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-tight">
                      From Survey Plan to{" "}
                      <span
                        style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                        className="italic font-semibold text-[#B9FA2D]"
                      >
                        Keys in Hand.
                      </span>
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                      Whether you are building on family land locally or coordinating remotely from the UK, US, or Canada, our engineers and port coordinators handle every detail.
                    </p>
                  </div>

                  {/* 3-Step Advisory Flow */}
                  <div className="divide-y divide-white/10 border-y border-white/10 text-sm">
                    <div className="flex items-center justify-between gap-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-[#B9FA2D]">01</span>
                        <span className="font-medium text-white">Parish Lot & Brief Review</span>
                      </div>
                      <span className="text-xs font-mono text-white/50">Within 24h</span>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-[#B9FA2D]">02</span>
                        <span className="font-medium text-white">Itemized CIF or Turnkey Quote</span>
                      </div>
                      <span className="text-xs font-mono text-white/50">Fixed Scope</span>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-[#B9FA2D]">03</span>
                        <span className="font-medium text-white">Engineer & Director Call</span>
                      </div>
                      <span className="text-xs font-mono text-white/50">Video / Site</span>
                    </div>
                  </div>

                  {/* Integrated Lead Times Box */}
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5 space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-white/60">
                      <span>Current Delivery Schedule</span>
                      <Clock className="h-3.5 w-3.5 text-[#B9FA2D]" />
                    </div>
                    <div className="grid grid-cols-3 gap-2 pt-1 text-center sm:text-left">
                      <div>
                        <div className="text-[10px] font-mono uppercase text-white/50">Factory</div>
                        <div className="mt-0.5 text-sm font-mono font-semibold text-white">4–5 Wks</div>
                      </div>
                      <div className="border-x border-white/10 px-2">
                        <div className="text-[10px] font-mono uppercase text-white/50">Ocean CIF</div>
                        <div className="mt-0.5 text-sm font-mono font-semibold text-white">3–4 Wks</div>
                      </div>
                      <div className="pl-1 sm:pl-2">
                        <div className="text-[10px] font-mono uppercase text-white/50">Lock-Up</div>
                        <div className="mt-0.5 text-sm font-mono font-semibold text-[#B9FA2D]">7–22 Days</div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Direct Action Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
                    <span className="font-mono text-white/60">+1 (876) 555-0194 · All 14 Parishes</span>
                    <Link
                      href="/homes#estimator"
                      className="inline-flex items-center gap-1 font-semibold text-[#B9FA2D] hover:underline"
                    >
                      Cost Estimator
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
