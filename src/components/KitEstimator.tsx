"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Ship, Hammer, SunMedium, CheckCircle2 } from "lucide-react";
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
    <div className="rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] border border-black/10 bg-[#F4F1EA] p-4 sm:p-10 lg:p-12 text-[#131820]">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-black/10 pb-8 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#C24127]">
            <span className="h-2 w-2 rounded-full bg-[#C24127]" />
            Interactive Budget & Delivery Estimator
          </div>
          <h2 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
            Configure your Jamaica{" "}
            <span
              style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
              className="italic font-semibold"
            >
              Pre-Fab Package.
            </span>
          </h2>
        </div>
        <p className="text-sm text-[#525866] max-w-md">
          Indicative USD guide pricing. Final quotations reflect your parish terrain, foundation choice, and finishing schedule.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 items-stretch">
        {/* Left: Light White Interactive Controls */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-6">
          {/* 1. Bedroom Kit */}
          <div className="rounded-2xl sm:rounded-3xl border border-black/8 bg-white p-4 sm:p-6">
            <div className="text-xs font-mono uppercase tracking-wider text-[#525866] mb-3.5">
              01 · Select Home Model
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {HOME_MODELS.map((m) => {
                const active = m.slug === selectedSlug;
                return (
                  <motion.button
                    key={m.slug}
                    type="button"
                    whileTap={{ scale: 0.985 }}
                    onClick={() => setSelectedSlug(m.slug)}
                    className={`relative z-10 rounded-2xl border p-3.5 sm:p-4 text-left transition-colors cursor-pointer ${
                      active
                        ? "border-[#131820] text-white"
                        : "border-black/10 bg-[#F9F8F4] text-[#131820] hover:border-black/25"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="estimator-model-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-2xl bg-[#131820]"
                      />
                    )}
                    <div
                      className={`text-[11px] font-mono font-semibold ${
                        active ? "text-[#B9FA2D]" : "text-[#C24127]"
                      }`}
                    >
                      {m.bedrooms} BEDROOM
                    </div>
                    <div className="mt-1 text-base font-semibold leading-snug">{m.name}</div>
                    <div className={`mt-1 text-xs ${active ? "text-white/70" : "text-[#525866]"}`}>
                      {m.areaSqFt.toLocaleString()} sq ft
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* 2. Delivery Scope */}
          <div className="rounded-2xl sm:rounded-3xl border border-black/8 bg-white p-4 sm:p-6">
            <div className="text-xs font-mono uppercase tracking-wider text-[#525866] mb-3.5">
              02 · Service Scope
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <motion.button
                type="button"
                whileTap={{ scale: 0.985 }}
                onClick={() => setScope("port")}
                className={`relative z-10 flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                  scope === "port"
                    ? "border-[#131820] text-white"
                    : "border-black/10 bg-[#F9F8F4] text-[#131820] hover:border-black/25"
                }`}
              >
                {scope === "port" && (
                  <motion.span
                    layoutId="estimator-scope-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-2xl bg-[#131820]"
                  />
                )}
                <Ship
                  className={`h-5 w-5 shrink-0 mt-0.5 ${
                    scope === "port" ? "text-[#B9FA2D]" : "text-[#C24127]"
                  }`}
                />
                <div>
                  <div className="text-sm font-semibold">Supply to Jamaica Port</div>
                  <div className={`text-xs mt-1 ${scope === "port" ? "text-white/75" : "text-[#525866]"}`}>
                    Containerized steel kit + panels + fixtures delivered CIF.
                  </div>
                </div>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.985 }}
                onClick={() => setScope("turnkey")}
                className={`relative z-10 flex items-start gap-3 rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                  scope === "turnkey"
                    ? "border-[#131820] text-white"
                    : "border-black/10 bg-[#F9F8F4] text-[#131820] hover:border-black/25"
                }`}
              >
                {scope === "turnkey" && (
                  <motion.span
                    layoutId="estimator-scope-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-2xl bg-[#131820]"
                  />
                )}
                <Hammer
                  className={`h-5 w-5 shrink-0 mt-0.5 ${
                    scope === "turnkey" ? "text-[#B9FA2D]" : "text-[#C24127]"
                  }`}
                />
                <div>
                  <div className="text-sm font-semibold">Kit + On-Site Assembly</div>
                  <div className={`text-xs mt-1 ${scope === "turnkey" ? "text-white/75" : "text-[#525866]"}`}>
                    Port delivery plus haulage, crane erection, and lock-up.
                  </div>
                </div>
              </motion.button>
            </div>
          </div>

          {/* 3. Port & Solar Add-On */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl sm:rounded-3xl border border-black/8 bg-white p-4 sm:p-5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#525866] mb-3">
                03 · Arrival Port
              </div>
              <div className="inline-flex w-full rounded-full border border-black/10 bg-[#F4F1EA] p-1">
                <button
                  type="button"
                  onClick={() => setPort("kingston")}
                  className={`flex-1 rounded-full px-2 py-2 text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer ${
                    port === "kingston" ? "bg-[#131820] text-[#B9FA2D]" : "text-[#525866]"
                  }`}
                >
                  Kingston Freeport
                </button>
                <button
                  type="button"
                  onClick={() => setPort("montego-bay")}
                  className={`flex-1 rounded-full px-2 py-2 text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer ${
                    port === "montego-bay" ? "bg-[#131820] text-[#B9FA2D]" : "text-[#525866]"
                  }`}
                >
                  Montego Bay
                </button>
              </div>
            </div>

            <div className="rounded-2xl sm:rounded-3xl border border-black/8 bg-white p-4 sm:p-5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#525866] mb-3">
                04 · Off-Grid Resilience
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.985 }}
                onClick={() => setSolarUpgrade((v) => !v)}
                className={`flex w-full items-center justify-between rounded-full border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  solarUpgrade
                    ? "border-[#131820] bg-[#131820] text-white"
                    : "border-black/10 bg-[#F4F1EA] text-[#525866]"
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  <SunMedium className={`h-4 w-4 ${solarUpgrade ? "text-[#B9FA2D]" : "text-[#525866]"}`} />
                  Solar + Cistern Kit
                </span>
                <span className={`font-mono ${solarUpgrade ? "text-[#B9FA2D]" : "text-[#525866]"}`}>
                  {solarUpgrade ? `+$${solarAddUsd.toLocaleString()}` : "OFF"}
                </span>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Right: Visual Model Preview + Clean Architectural Summary */}
        <div className="lg:col-span-5 flex flex-col justify-between overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-md">
          {/* Dynamic Model Photo Header */}
          <div className="relative h-48 w-full bg-[#131820] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={model.slug}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                className="absolute inset-0"
              >
                <Image
                  src={model.image}
                  alt={model.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1319]/90 via-[#0F1319]/30 to-transparent" />
              </motion.div>
            </AnimatePresence>

            <div className="relative z-10 flex h-full flex-col justify-end p-6 text-white">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#B9FA2D]">
                {model.series}
              </div>
              <div className="text-xl font-semibold">{model.name}</div>
            </div>
          </div>

          {/* Summary Body */}
          <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#525866]">
                Estimated Package Total
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={totalUsd}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: ARCHITECTURAL_EASE }}
                  className="mt-1.5 flex items-baseline gap-2"
                >
                  <span className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820] font-mono">
                    ${totalUsd.toLocaleString()}
                  </span>
                  <span className="text-sm font-mono text-[#525866]">USD</span>
                </motion.div>
              </AnimatePresence>

              <div className="mt-5 divide-y divide-black/8 border-t border-black/10 text-sm">
                <div className="flex justify-between py-2.5">
                  <span className="text-[#525866]">Base Package</span>
                  <span className="font-mono font-semibold text-[#131820]">
                    ${baseUsd.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-[#525866]">Service</span>
                  <span className="font-semibold text-[#131820]">
                    {scope === "port" ? "Supply to Port CIF" : "Supply + On-Site Assembly"}
                  </span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-[#525866]">Arrival Port</span>
                  <span className="font-semibold text-[#131820]">
                    {port === "kingston" ? "Kingston Freeport" : "Port of Montego Bay"}
                  </span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-[#525866]">Container Fit</span>
                  <span className="font-mono text-xs text-[#131820]">{model.containerFit}</span>
                </div>
                <div className="flex justify-between py-2.5">
                  <span className="text-[#525866]">Target Lock-Up</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#C24127]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {model.assemblyDays}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <Link
                href={quoteHref}
                className="group flex w-full items-center justify-between gap-2 rounded-full bg-[#131820] py-2.5 pl-5 sm:pl-6 pr-2.5 text-xs sm:text-sm font-semibold text-white transition-transform hover:scale-[1.01]"
              >
                <span>Lock In Formal Quote for This Setup</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#B9FA2D] text-[#131820] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
              <p className="text-[11px] text-center text-[#525866]">
                Excludes local customs duties & foundation pad unless specified in turnkey scope.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
