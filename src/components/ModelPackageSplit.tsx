"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Ship, Hammer } from "lucide-react";
import type { HomeModel } from "@/data/homes";
import { ARCHITECTURAL_EASE } from "@/components/motion/MotionPrimitives";

export function ModelPackageSplit({ model }: { model: HomeModel }) {
  const [tier, setTier] = useState<"port" | "turnkey">("port");

  const isPort = tier === "port";
  const price = isPort ? model.supplyPortPriceUsd : model.assembledTurnkeyPriceUsd;
  const serviceHref = isPort
    ? `/contact?service=supply-to-port&model=${model.slug}`
    : `/contact?service=assemble-on-site&model=${model.slug}`;

  const deliverables = isPort
    ? [
        "G550 galvanized steel frame & numbered trusses",
        "Insulated structural wall & standing-seam roof panels",
        "Hurricane impact glazing, kitchen cabinetry & bath pack",
        `CIF ocean freight (${model.containerFit}) to Kingston or MoBay`,
      ]
    : [
        "Complete Supply-to-Port kit & ocean freight included",
        "Port clearance haulage & crane erection on your plot",
        `Full structural lock-up in ${model.assemblyDays}`,
        "110V/220V electrical, plumbing, tiling & handover warranty",
      ];

  return (
    <div className="grid gap-8 lg:grid-cols-12 items-stretch">
      {/* Left Column: Editorial Story + Interior Preview */}
      <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-[#C24127]">
            <span className="h-2 w-2 rounded-full bg-[#C24127]" />
            The Architecture
          </div>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820] leading-[1.06]">
            Built for{" "}
            <span
              style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
              className="italic font-semibold"
            >
              Island Living.
            </span>
          </h2>
          <p className="text-base leading-relaxed text-[#525866]">{model.description}</p>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] border border-black/10 bg-[#EAE5DA]">
          <Image
            src={model.interiorImage}
            alt={`${model.name} interior view`}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
            {model.idealFor.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#131820]/85 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right Column: Sleek Interactive Package Switcher */}
      <div className="lg:col-span-6">
        <div className="flex h-full flex-col justify-between rounded-[24px] sm:rounded-[32px] bg-[#131820] p-5 sm:p-10 text-white shadow-xl">
          <div>
            {/* Pill Toggle */}
            <div className="inline-flex w-full rounded-full border border-white/15 bg-white/5 p-1 sm:p-1.5 mb-6 sm:mb-8">
              <button
                type="button"
                onClick={() => setTier("port")}
                className={`relative z-10 flex flex-1 items-center justify-center gap-1.5 sm:gap-2 rounded-full px-2 py-2 sm:py-2.5 text-[11px] sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isPort ? "text-[#131820]" : "text-white/75 hover:text-white"
                }`}
              >
                {isPort && (
                  <motion.span
                    layoutId="model-tier-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#B9FA2D]"
                  />
                )}
                <Ship className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                Supply to Port
              </button>

              <button
                type="button"
                onClick={() => setTier("turnkey")}
                className={`relative z-10 flex flex-1 items-center justify-center gap-1.5 sm:gap-2 rounded-full px-2 py-2 sm:py-2.5 text-[11px] sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  !isPort ? "text-[#131820]" : "text-white/75 hover:text-white"
                }`}
              >
                {!isPort && (
                  <motion.span
                    layoutId="model-tier-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#B9FA2D]"
                  />
                )}
                <Hammer className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                Supply + On-Site Build
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={tier}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: ARCHITECTURAL_EASE }}
                className="space-y-6"
              >
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest text-[#B9FA2D]">
                    {isPort ? "Option A · Port Delivery Only" : "Option B · Turnkey Assembly"}
                  </div>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-3xl sm:text-5xl font-mono font-semibold text-white">
                      ${price.toLocaleString()}
                    </span>
                    <span className="text-xs sm:text-sm font-mono text-white/60">USD ESTIMATE</span>
                  </div>
                </div>

                <ul className="space-y-3 border-t border-white/12 pt-6">
                  {deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-white/85">
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-[#B9FA2D] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 sm:mt-8 pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-4">
            <Link
              href={serviceHref}
              className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-center gap-3 rounded-full bg-[#B9FA2D] py-3 pl-6 pr-3 text-sm font-semibold text-[#131820] transition-transform hover:scale-[1.02]"
            >
              <span>{isPort ? "Reserve Port Kit" : "Book Turnkey Build"}</span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#131820] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </Link>

            <span className="text-xs font-mono text-white/55">
              {model.windRating}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
