"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Ship, Hammer, SunMedium } from "lucide-react";
import { HOME_MODELS } from "@/data/homes";
import { ARCHITECTURAL_EASE } from "@/components/motion/MotionPrimitives";

export function KitEstimator() {
  const [selectedSlug, setSelectedSlug] = useState<"1-bed" | "2-bed" | "3-bed">("2-bed");
  const [scope, setScope] = useState<"port" | "turnkey">("turnkey");
  const [port, setPort] = useState<"kingston" | "montego-bay">("kingston");
  const [solarUpgrade, setSolarUpgrade] = useState<boolean>(true);

  const model = HOME_MODELS.find((m) => m.slug === selectedSlug) ?? HOME_MODELS[1];
  const baseUsd =
    scope === "port" ? model.supplyPortPriceUsd : model.assembledTurnkeyPriceUsd;
  const solarAddUsd = solarUpgrade
    ? model.bedrooms === 1
      ? 4500
      : model.bedrooms === 2
      ? 6800
      : 9200
    : 0;
  const totalUsd = baseUsd + solarAddUsd;

  const serviceParam = scope === "port" ? "supply-to-port" : "assemble-on-site";
  const quoteHref = `/contact?service=${serviceParam}&model=${model.slug}&port=${port}`;

  return (
    <div className="rounded-[32px] border border-black/10 bg-[#131820] p-6 sm:p-8 lg:p-12 text-white shadow-xl">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between border-b border-white/12 pb-8 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B9FA2D]">
            <span className="h-2 w-2 rounded-full bg-[#B9FA2D] beacon-dot" />
            Interactive Budget & Delivery Estimator
          </div>
          <h3 className="mt-2 text-2xl sm:text-4xl font-semibold tracking-tight">
            Configure your Jamaica{" "}
            <span
              style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
              className="italic font-semibold text-[#B9FA2D]"
            >
              Pre-Fab Package.
            </span>
          </h3>
        </div>
        <p className="text-sm text-white/65 max-w-md">
          Indicative USD guide pricing. Final quotations reflect your parish location, site slope, and foundation specification.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="lg:col-span-7 space-y-6">
          {/* 1. Bedroom Kit */}
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-white/60 mb-3">
              1. Select Bedroom Configuration
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {HOME_MODELS.map((m) => {
                const active = m.slug === selectedSlug;
                return (
                  <motion.button
                    key={m.slug}
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedSlug(m.slug)}
                    className={`rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                      active
                        ? "border-[#B9FA2D] bg-white/10"
                        : "border-white/12 bg-white/5 hover:border-white/30"
                    }`}
                  >
                    <div className="text-xs font-mono text-[#B9FA2D]">{m.bedrooms} BEDROOM</div>
                    <div className="mt-1 text-base font-semibold">{m.name}</div>
                    <div className="mt-1 text-xs text-white/60">{m.areaSqFt} sq ft</div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* 2. Delivery Scope */}
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-white/60 mb-3">
              2. Service Scope
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => setScope("port")}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                  scope === "port"
                    ? "border-[#B9FA2D] bg-white/10"
                    : "border-white/12 bg-white/5 hover:border-white/30"
                }`}
              >
                <Ship className="h-5 w-5 shrink-0 text-[#B9FA2D] mt-0.5" />
                <div>
                  <div className="text-sm font-semibold">Supply to Jamaica Port</div>
                  <div className="text-xs text-white/65 mt-1">
                    Containerized steel kit + panels + fixtures delivered CIF to port.
                  </div>
                </div>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => setScope("turnkey")}
                className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                  scope === "turnkey"
                    ? "border-[#B9FA2D] bg-white/10"
                    : "border-white/12 bg-white/5 hover:border-white/30"
                }`}
              >
                <Hammer className="h-5 w-5 shrink-0 text-[#B9FA2D] mt-0.5" />
                <div>
                  <div className="text-sm font-semibold">Kit + On-Site Assembly</div>
                  <div className="text-xs text-white/65 mt-1">
                    Port delivery plus inland haulage, crane erection, and structural lock-up.
                  </div>
                </div>
              </motion.button>
            </div>
          </div>

          {/* 3. Port & Solar */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-white/60 mb-2.5">
                3. Preferred Jamaica Port
              </div>
              <div className="inline-flex w-full rounded-xl border border-white/12 bg-white/5 p-1">
                <button
                  type="button"
                  onClick={() => setPort("kingston")}
                  className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    port === "kingston" ? "bg-[#B9FA2D] text-[#131820]" : "text-white/75"
                  }`}
                >
                  Kingston Freeport
                </button>
                <button
                  type="button"
                  onClick={() => setPort("montego-bay")}
                  className={`flex-1 rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    port === "montego-bay" ? "bg-[#B9FA2D] text-[#131820]" : "text-white/75"
                  }`}
                >
                  Montego Bay
                </button>
              </div>
            </div>

            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-white/60 mb-2.5">
                4. Off-Grid Resilience Add-On
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => setSolarUpgrade((v) => !v)}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  solarUpgrade
                    ? "border-[#B9FA2D] bg-[#B9FA2D]/15 text-white"
                    : "border-white/12 bg-white/5 text-white/75"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <SunMedium className="h-4 w-4 text-[#B9FA2D]" />
                  Hybrid Solar + Cistern Kit
                </span>
                <span className="font-mono text-[#B9FA2D]">
                  {solarUpgrade ? "INCLUDED" : "OPTIONAL"}
                </span>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Summary Output */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-white/12 bg-[#1A222E] p-6 sm:p-8">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-white/55">
              Estimated Package Total
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={totalUsd}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: ARCHITECTURAL_EASE }}
                className="mt-2 text-4xl sm:text-5xl font-semibold tracking-tight text-[#B9FA2D] font-mono"
              >
                ${totalUsd.toLocaleString()}
                <span className="ml-2 text-base font-sans font-normal text-white/60">USD</span>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
              <div className="flex justify-between text-white/80">
                <span>Model</span>
                <span className="font-semibold text-white">
                  {model.name} ({model.bedrooms} Bed)
                </span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Service</span>
                <span className="font-semibold text-white">
                  {scope === "port" ? "Supply to Port CIF" : "Supply + On-Site Assembly"}
                </span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Arrival Port</span>
                <span className="font-semibold text-white">
                  {port === "kingston" ? "Kingston Freeport" : "Port of Montego Bay"}
                </span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Container Allocation</span>
                <span className="font-mono text-xs text-white/90">{model.containerFit}</span>
              </div>
              <div className="flex justify-between text-white/80">
                <span>Target Lock-Up</span>
                <span className="font-mono text-xs text-[#B9FA2D]">{model.assemblyDays}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <motion.div whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.985 }}>
              <Link
                href={quoteHref}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B9FA2D] px-6 py-3.5 text-sm font-semibold text-[#131820]"
              >
                Lock In Formal Quote for This Setup
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.div>
            <p className="text-[11px] text-center text-white/50">
              Excludes local customs duties & site foundation works unless specified in turnkey scope.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
