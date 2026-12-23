import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, Ship, Clock, CheckCircle2, ArrowUpRight } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import {
  Reveal,
  HeroBackdropMotion,
  HeroEntrance,
  HoverLiftCard,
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

      {/* 2. Quote Studio Band (#F4F1EA cleanly separates from dark footer) */}
      <section id="quote-studio" className="bg-[#F4F1EA] py-10 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-12 items-start">
            <Reveal className="lg:col-span-8">
              <QuoteForm />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              {/* Direct Advisory Card */}
              <HoverLiftCard>
                <div className="rounded-[24px] sm:rounded-[28px] bg-[#131820] p-5 sm:p-7 text-white space-y-5 shadow-lg">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B9FA2D]">
                    <span className="h-2 w-2 rounded-full bg-[#B9FA2D] beacon-dot" />
                    Direct Project Desk
                  </div>
                  <h2 className="text-2xl font-semibold">
                    Jamaica & Diaspora{" "}
                    <span
                      style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                      className="italic font-semibold text-[#B9FA2D]"
                    >
                      Support.
                    </span>
                  </h2>
                  <p className="text-sm text-white/75 leading-relaxed">
                    Whether you are on the island or coordinating your build from the UK, US, or Canada, we guide you from lot review to handover.
                  </p>

                  <ul className="space-y-3 border-t border-white/12 pt-5 text-sm">
                    {[
                      "01 · Review your parish lot or model brief",
                      "02 · Receive itemized CIF or turnkey pricing",
                      "03 · Optional video call with our build team",
                    ].map((step) => (
                      <li key={step} className="flex items-center gap-2.5 text-white/90">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B9FA2D]" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </HoverLiftCard>

              {/* Current Lead Times Card */}
              <div className="rounded-[24px] sm:rounded-[28px] border border-black/10 bg-white p-5 sm:p-7 space-y-4">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#131820]">
                  <Ship className="h-4 w-4 text-[#C24127]" />
                  Current Lead Times
                </div>
                <div className="divide-y divide-black/8 text-sm text-[#525866]">
                  <div className="flex justify-between py-2.5">
                    <span>Factory Fabrication</span>
                    <span className="font-mono font-semibold text-[#131820]">4–5 Weeks</span>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <span>Ocean Freight to Port</span>
                    <span className="font-mono font-semibold text-[#131820]">3–4 Weeks</span>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <span>On-Site Lock-Up</span>
                    <span className="font-mono font-semibold text-[#C24127]">7–22 Days</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 text-xs text-[#525866]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    24-hour quote turnaround
                  </span>
                  <Link
                    href="/homes"
                    className="inline-flex items-center gap-1 font-semibold text-[#131820] hover:text-[#C24127]"
                  >
                    Estimator
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
