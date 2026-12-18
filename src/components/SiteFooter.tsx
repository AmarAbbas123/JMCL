import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Mail, Phone, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function SiteFooter() {
  return (
    <footer className="bg-[#0F1319] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-5 pt-14 pb-12 sm:px-8 lg:px-12 lg:pt-20">
        {/* Architectural Visual CTA Showcase */}
        <Reveal>
          <div className="group relative mb-16 overflow-hidden rounded-[32px] lg:rounded-[40px] border border-white/15 bg-[#131820]">
            <Image
              src="/images/completed-solar.jpg"
              alt="Modern Jamaican pre-fabricated modular home at dusk"
              fill
              className="object-cover object-center opacity-50 transition-transform duration-700 group-hover:scale-105"
              sizes="100vw"
            />
            {/* Atmospheric Architectural Scrim */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0F1319] via-[#0F1319]/85 to-[#0F1319]/45" />
            <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#B9FA2D]/10 blur-3xl pointer-events-none" />

            <div className="relative z-10 grid gap-8 p-8 sm:p-12 lg:grid-cols-12 lg:items-end lg:p-16">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[11px] font-mono uppercase tracking-widest text-[#B9FA2D] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#B9FA2D] beacon-dot" />
                  Move In Faster · Stand the Test of Time
                </div>

                <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.06] text-white">
                  Let’s Build Your Home{" "}
                  <span
                    style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                    className="italic font-semibold text-[#B9FA2D]"
                  >
                    in Jamaica.
                  </span>
                </h2>

                <p className="max-w-xl text-sm sm:text-base leading-relaxed text-white/75">
                  Order a 1, 2, or 3-bedroom kit delivered to Kingston or Montego Bay port, add our islandwide erection crew, or start a bespoke architectural plan.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:items-end lg:justify-end gap-3">
                <Link
                  href="/contact"
                  className="group/btn inline-flex items-center justify-center gap-2.5 rounded-full bg-[#B9FA2D] px-7 py-4 text-sm font-semibold text-[#131820] shadow-lg transition-transform hover:scale-[1.03] active:scale-[0.98]"
                >
                  Start Your Project
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </Link>
                <Link
                  href="/homes"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  Compare 1–3 Bed Kits
                </Link>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Links grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex rounded-2xl bg-white px-4 py-2.5 shadow-sm transition-transform hover:scale-[1.02]"
            >
              <Image
                src="/images/logo.png"
                alt="Jamaica Low Cost Homes"
                width={200}
                height={67}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-white/65">
              Designing, sourcing, shipping, building, and maintaining affordable, hurricane-engineered pre-fabricated homes across all 14 parishes of Jamaica.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-xs text-white/80">
              <ShieldCheck className="h-4 w-4 text-[#B9FA2D]" />
              160+ mph Cat-5 Steel Engineering
            </div>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-white/50 mb-4">
              Pre-Fab Home Kits
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/homes/1-bed" className="hover:text-[#B9FA2D] transition-colors">
                  1 Bed · Blue Mountain 520
                </Link>
              </li>
              <li>
                <Link href="/homes/2-bed" className="hover:text-[#B9FA2D] transition-colors">
                  2 Bed · Ocho Rios 920
                </Link>
              </li>
              <li>
                <Link href="/homes/3-bed" className="hover:text-[#B9FA2D] transition-colors">
                  3 Bed · Negril 1340
                </Link>
              </li>
              <li>
                <Link href="/homes" className="hover:text-[#B9FA2D] transition-colors">
                  Compare Models & Cost Estimator
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-white/50 mb-4">
              Core Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/services/supply-to-port" className="hover:text-[#B9FA2D] transition-colors">
                  Supply Kits to Jamaica Port
                </Link>
              </li>
              <li>
                <Link href="/services/assemble-on-site" className="hover:text-[#B9FA2D] transition-colors">
                  Assemble Kits On-Site
                </Link>
              </li>
              <li>
                <Link href="/services/bespoke-design" className="hover:text-[#B9FA2D] transition-colors">
                  Bespoke Design Service
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#B9FA2D] transition-colors">
                  Maintenance & Service Overview
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#B9FA2D] transition-colors">
                  About & Leadership Team
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-white/50 mb-4">
              Jamaica Ports & Office
            </h3>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#B9FA2D] mt-0.5" />
                <span>
                  New Kingston & Montego Bay Port Logistics · Serving all 14 Parishes
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#B9FA2D]" />
                <Link href="/contact" className="hover:text-white">
                  hello@jamaicalowcosthomes.com
                </Link>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#B9FA2D]" />
                <span>+1 (876) 555-0194 · UK/Diaspora Desk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Jamaica Pre-Fabricated Homes (JLCH). All rights reserved.</p>
          <p>Designed for Caribbean Resilience · Kingston & Montego Bay Port Delivery</p>
        </div>
      </div>
    </footer>
  );
}
