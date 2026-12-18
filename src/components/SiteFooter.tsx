import Link from "next/link";
import { ArrowUpRight, MapPin, Mail, Phone, ShieldCheck } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-[#0F1319] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        {/* Top CTA strip */}
        <div className="mb-14 flex flex-col gap-6 rounded-3xl border border-white/12 bg-[#161D27] p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B9FA2D]">
              <span className="h-2 w-2 rounded-full bg-[#B9FA2D]" />
              Move in faster · Stand the test of time
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Ready to build your pre-fabricated home in Jamaica?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-white/70">
              Choose a 1, 2, or 3-bedroom kit delivered to port, add full on-site assembly, or commission a bespoke tropical design.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#B9FA2D] px-6 py-3.5 text-sm font-semibold text-[#131820] transition-transform hover:scale-[1.02]"
            >
              Start Your Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/homes"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Compare 1–3 Bed Kits
            </Link>
          </div>
        </div>

        {/* Links grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-xs font-mono font-bold text-[#131820]">
                JLCH
              </span>
              <div>
                <div className="text-sm font-semibold">Jamaica Pre-Fab Homes</div>
                <div className="text-xs text-white/55">JamaicaLowCostHomes.com</div>
              </div>
            </div>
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
