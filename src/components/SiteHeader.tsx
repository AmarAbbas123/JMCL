"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { ARCHITECTURAL_EASE } from "@/components/motion/MotionPrimitives";

const NAV_LINKS = [
  { href: "/homes", label: "Home Kits", hasSub: true },
  { href: "/services/supply-to-port", label: "Supply to Port" },
  { href: "/services/assemble-on-site", label: "On-Site Assembly" },
  { href: "/services/bespoke-design", label: "Bespoke Design" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [kitsOpen, setKitsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/8 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-3.5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="flex items-center gap-3 group"
          onClick={() => setMobileOpen(false)}
        >
          <motion.span
            whileHover={{ scale: 1.06, rotate: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#131820] text-xs font-mono font-semibold tracking-wider text-[#B9FA2D]"
          >
            JLCH
          </motion.span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold tracking-tight text-[#131820]">
              Jamaica Pre-Fab Homes
            </span>
            <span className="text-[11px] font-medium text-[#525866]">
              Design · Ship · Build · Maintain
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));

            if (item.hasSub) {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setKitsOpen(true)}
                  onMouseLeave={() => setKitsOpen(false)}
                >
                  <Link
                    href={item.href}
                    className={`relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                      active
                        ? "text-[#131820]"
                        : "text-[#525866] hover:text-[#131820]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="header-active-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full bg-[#F4F1EA]"
                      />
                    )}
                    {item.label}
                    <ChevronDown
                      className={`h-3.5 w-3.5 opacity-70 transition-transform duration-200 ${
                        kitsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </Link>

                  <AnimatePresence>
                    {kitsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
                        className="absolute left-0 top-full pt-2 w-68"
                      >
                        <div className="rounded-2xl border border-black/10 bg-white p-2 shadow-xl">
                          <Link
                            href="/homes/1-bed"
                            onClick={() => setKitsOpen(false)}
                            className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm hover:bg-[#F4F1EA] transition-colors"
                          >
                            <div>
                              <div className="font-semibold text-[#131820]">1 Bed · Blue Mountain</div>
                              <div className="text-xs text-[#525866]">520 sq ft · Compact Villa</div>
                            </div>
                            <span className="font-mono text-xs text-[#525866]">$38.5k</span>
                          </Link>
                          <Link
                            href="/homes/2-bed"
                            onClick={() => setKitsOpen(false)}
                            className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm hover:bg-[#F4F1EA] transition-colors"
                          >
                            <div>
                              <div className="font-semibold text-[#131820]">2 Bed · Ocho Rios</div>
                              <div className="text-xs text-[#525866]">920 sq ft · L-Plan Home</div>
                            </div>
                            <span className="font-mono text-xs text-[#525866]">$64.5k</span>
                          </Link>
                          <Link
                            href="/homes/3-bed"
                            onClick={() => setKitsOpen(false)}
                            className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm hover:bg-[#F4F1EA] transition-colors"
                          >
                            <div>
                              <div className="font-semibold text-[#131820]">3 Bed · Negril</div>
                              <div className="text-xs text-[#525866]">1,340 sq ft · Twin Pavilion</div>
                            </div>
                            <span className="font-mono text-xs text-[#525866]">$92k</span>
                          </Link>
                          <div className="mt-1 border-t border-black/8 pt-1">
                            <Link
                              href="/homes"
                              onClick={() => setKitsOpen(false)}
                              className="flex items-center justify-between rounded-xl px-3.5 py-2 text-xs font-semibold text-[#C24127] hover:bg-[#F4F1EA]"
                            >
                              Compare All Models & Estimator
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-[#131820]"
                    : "text-[#525866] hover:text-[#131820]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="header-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#F4F1EA]"
                  />
                )}
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/services"
            className="text-sm font-medium text-[#525866] hover:text-[#131820] px-2 py-1.5"
          >
            All Services
          </Link>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[#131820] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#272D36]"
            >
              Request a Quote
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#B9FA2D] text-[#131820] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex lg:hidden items-center justify-center rounded-xl border border-black/10 p-2 text-[#131820]"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
            className="overflow-hidden lg:hidden border-t border-black/8 bg-white"
          >
            <div className="px-5 py-5 space-y-4">
              <div className="grid gap-1">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3.5 py-2.5 text-base font-medium text-[#131820] hover:bg-[#F4F1EA]"
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="pl-4 space-y-1 border-l border-black/10 ml-3 my-1">
                  <Link
                    href="/homes/1-bed"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-1.5 text-sm text-[#525866] hover:text-[#131820]"
                  >
                    1 Bed — Blue Mountain 520
                  </Link>
                  <Link
                    href="/homes/2-bed"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-1.5 text-sm text-[#525866] hover:text-[#131820]"
                  >
                    2 Bed — Ocho Rios 920
                  </Link>
                  <Link
                    href="/homes/3-bed"
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-1.5 text-sm text-[#525866] hover:text-[#131820]"
                  >
                    3 Bed — Negril 1340
                  </Link>
                </div>
                <Link
                  href="/services"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-base font-medium text-[#131820] hover:bg-[#F4F1EA]"
                >
                  All Services Overview
                </Link>
              </div>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#131820] px-5 py-3 text-sm font-semibold text-white"
              >
                Request a Quote
                <ArrowUpRight className="h-4 w-4 text-[#B9FA2D]" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
