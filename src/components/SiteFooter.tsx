import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function SiteFooter() {
  return (
    <footer className="bg-[#0F1319] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-4 pt-12 pb-8 sm:px-8 sm:pt-16 sm:pb-10 lg:px-12 lg:pt-20">
        {/* Top Architectural Split CTA Card */}
        <Reveal>
          <div className="mb-12 sm:mb-16 overflow-hidden rounded-[24px] sm:rounded-[32px] border border-white/12 bg-[#161B23] p-5 sm:p-10 lg:p-12">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-5">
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

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <Link
                    href="/contact"
                    className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-3 rounded-full bg-[#B9FA2D] py-2.5 pl-6 pr-2.5 text-sm font-semibold text-[#131820] transition-transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <span>Start Your Project</span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                  <Link
                    href="/homes"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/12"
                  >
                    Compare 1–3 Bed Kits
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/12 bg-[#0F1319] shadow-lg">
                  <Image
                    src="/images/completed-solar.jpg"
                    alt="Modern Jamaican pre-fabricated modular home with veranda"
                    fill
                    className="object-cover object-center transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Structured Directory Ledger */}
        <div className="grid gap-10 border-y border-white/10 py-10 sm:py-14 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-block transition-transform hover:scale-[1.02]"
            >
              <Image
                src="/images/logo-dark.png"
                alt="Jamaica Low Cost Homes"
                width={256}
                height={85}
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-white/65">
              Designing, sourcing, shipping, building, and maintaining modern, hurricane-resilient pre-fabricated homes across all 14 parishes of Jamaica.
            </p>
          </div>

          <div className="lg:col-span-8 grid gap-8 sm:grid-cols-3">
            <div>
              <h3 className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#B9FA2D] mb-4">
                01 · Home Kits
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li>
                  <Link href="/homes/1-bed" className="hover:text-white transition-colors">
                    1 Bed · Blue Mountain 520
                  </Link>
                </li>
                <li>
                  <Link href="/homes/2-bed" className="hover:text-white transition-colors">
                    2 Bed · Ocho Rios 920
                  </Link>
                </li>
                <li>
                  <Link href="/homes/3-bed" className="hover:text-white transition-colors">
                    3 Bed · Negril 1340
                  </Link>
                </li>
                <li>
                  <Link href="/homes" className="hover:text-white transition-colors">
                    Compare Models & Estimator
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#B9FA2D] mb-4">
                02 · Services
              </h3>
              <ul className="space-y-2.5 text-sm text-white/75">
                <li>
                  <Link href="/services/supply-to-port" className="hover:text-white transition-colors">
                    Supply Kits to Port
                  </Link>
                </li>
                <li>
                  <Link href="/services/assemble-on-site" className="hover:text-white transition-colors">
                    Assemble Kits On-Site
                  </Link>
                </li>
                <li>
                  <Link href="/services/bespoke-design" className="hover:text-white transition-colors">
                    Bespoke Design Service
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white transition-colors">
                    All Services & Maintenance
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    About & Leadership
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#B9FA2D] mb-4">
                03 · Jamaica Desk
              </h3>
              <ul className="space-y-3 text-sm text-white/75">
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 shrink-0 text-[#B9FA2D] mt-0.5" />
                  <span>Kingston & Montego Bay Ports · All 14 Parishes</span>
                </li>
                <li className="flex items-center gap-2.5 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-[#B9FA2D]" />
                  <Link href="/contact" className="hover:text-white break-all sm:break-normal">
                    hello@jamaicalowcosthomes.com
                  </Link>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#B9FA2D]" />
                  <span>+1 (876) 555-0194</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Clean Bottom Legal Bar */}
        <div className="pt-7 sm:pt-8 flex flex-col gap-3 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Jamaica Pre-Fabricated Homes (JLCH). All rights reserved.</p>
          <p>Kingston & Montego Bay Port Delivery · Islandwide Assembly</p>
        </div>
      </div>
    </footer>
  );
}
