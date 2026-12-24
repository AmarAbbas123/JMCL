import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/MotionPrimitives";

export function SiteFooter() {
  return (
    <footer className="bg-[#0F1319] text-white border-t border-white/10">
      <div className="mx-auto max-w-[1440px] px-4 pt-12 pb-8 sm:px-8 sm:pt-16 sm:pb-10 lg:px-12 lg:pt-20">
        {/* Top Clean Editorial Header & Actions */}
        <Reveal>
          <div className="flex flex-col gap-6 pb-10 sm:pb-12 lg:flex-row lg:items-end lg:justify-between border-b border-white/10">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.08] text-white">
                Ready to build your home in{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold text-[#B9FA2D]"
                >
                  Jamaica?
                </span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-white/65">
                Order a 1, 2, or 3-bedroom kit delivered to port, schedule islandwide on-site assembly, or start a bespoke architectural brief.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-start gap-3 rounded-full bg-[#B9FA2D] py-2.5 pl-6 pr-2.5 text-sm font-semibold text-[#131820] transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Request a Quote</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
              <Link
                href="/homes"
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Explore Home Kits
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Main Navigation & Contact Directory */}
        <div className="grid gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-block transition-opacity hover:opacity-90"
            >
              <Image
                src="/images/logo-dark.png"
                alt="Jamaica Low Cost Homes"
                width={256}
                height={85}
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-white/60">
              Designing, sourcing, shipping, building, and maintaining modern pre-fabricated homes across all 14 parishes of Jamaica.
            </p>
          </div>

          {/* Structured Directory Columns */}
          <div className="lg:col-span-8 grid grid-cols-1 gap-8 sm:grid-cols-3 lg:gap-10">
            <div>
              <h3 className="text-[11px] font-mono uppercase tracking-[0.16em] text-white/45 mb-4">
                Home Kits
              </h3>
              <ul className="space-y-3 text-sm text-white/80">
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
                    Compare Models & Estimator
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-mono uppercase tracking-[0.16em] text-white/45 mb-4">
                Services
              </h3>
              <ul className="space-y-3 text-sm text-white/80">
                <li>
                  <Link href="/services/supply-to-port" className="hover:text-[#B9FA2D] transition-colors">
                    Supply Kits to Port
                  </Link>
                </li>
                <li>
                  <Link href="/services/assemble-on-site" className="hover:text-[#B9FA2D] transition-colors">
                    Assemble On-Site
                  </Link>
                </li>
                <li>
                  <Link href="/services/bespoke-design" className="hover:text-[#B9FA2D] transition-colors">
                    Bespoke Design Service
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-[#B9FA2D] transition-colors">
                    Maintenance & Overview
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#B9FA2D] transition-colors">
                    About & Leadership
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-mono uppercase tracking-[0.16em] text-white/45 mb-4">
                Jamaica & Diaspora Desk
              </h3>
              <dl className="space-y-3.5 text-sm">
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/40">
                    Arrival Ports
                  </dt>
                  <dd className="mt-0.5 text-white/85">Kingston & Montego Bay</dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/40">
                    Email
                  </dt>
                  <dd className="mt-0.5">
                    <Link
                      href="/contact"
                      className="text-white/85 hover:text-[#B9FA2D] transition-colors break-all sm:break-normal"
                    >
                      hello@jamaicalowcosthomes.com
                    </Link>
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-mono uppercase tracking-wider text-white/40">
                    Phone / WhatsApp
                  </dt>
                  <dd className="mt-0.5 text-white/85">+1 (876) 555-0194</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Utility Strip */}
        <div className="border-t border-white/10 pt-6 sm:pt-7 flex flex-col gap-3 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Jamaica Low Cost Homes (JLCH). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/homes" className="hover:text-white transition-colors">
              Models
            </Link>
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
