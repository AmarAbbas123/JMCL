"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ZoomIn, ZoomOut, Layers, PackageCheck, Eye } from "lucide-react";
import type { HomeModel } from "@/data/homes";
import { ARCHITECTURAL_EASE } from "@/components/motion/MotionPrimitives";

interface FloorPlanViewerProps {
  model: HomeModel;
}

const VIEW_MODES = [
  { id: "floorplan", label: "Floor Plan", Icon: Layers },
  { id: "manifest", label: "Container Manifest", Icon: PackageCheck },
  { id: "interior", label: "Interior Feel", Icon: Eye },
] as const;

export function FloorPlanViewer({ model }: FloorPlanViewerProps) {
  const [viewMode, setViewMode] = useState<"floorplan" | "manifest" | "interior">("floorplan");
  const [selectedRoomId, setSelectedRoomId] = useState<string>(model.rooms[0]?.id ?? "");
  const [zoom, setZoom] = useState<number>(1);

  const selectedRoom = model.rooms.find((r) => r.id === selectedRoomId) ?? model.rooms[0];

  return (
    <div className="rounded-[24px] sm:rounded-[32px] border border-black/10 bg-white p-4 sm:p-8 lg:p-10 shadow-sm">
      {/* Header Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-black/8 pb-5 sm:pb-6 mb-6 sm:mb-8">
        <div>
          <div className="text-xs font-mono uppercase tracking-widest text-[#C24127]">
            Interactive Plan & Kit Breakdown
          </div>
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#131820] mt-1">
            Every square foot,{" "}
            <span
              style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
              className="italic font-semibold"
            >
              considered.
            </span>
          </h3>
          <p className="text-xs text-[#525866] mt-1">
            {model.areaSqFt.toLocaleString()} sq ft Interior + {model.verandaSqFt} sq ft Veranda · Footprint {model.footprint}
          </p>
        </div>

        <div className="w-full sm:w-auto">
          <div className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto rounded-full border border-black/10 bg-[#F4F1EA] p-1">
            {VIEW_MODES.map(({ id, label, Icon }) => {
              const active = viewMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setViewMode(id)}
                  className={`relative z-10 inline-flex items-center justify-center gap-1 sm:gap-1.5 rounded-full px-2 py-2 sm:px-3.5 sm:py-1.5 text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active ? "text-[#B9FA2D]" : "text-[#525866] hover:text-[#131820]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="fp-mode-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#131820]"
                    />
                  )}
                  <Icon className="h-3.5 w-3.5" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* Mode 1: Interactive Architectural SVG Blueprint */}
        {viewMode === "floorplan" && (
          <motion.div
            key="floorplan"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
            className="grid gap-8 lg:grid-cols-12 items-start"
          >
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl border border-black/10 blueprint-grid p-3 sm:p-6">
                {/* Zoom controls */}
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs font-mono text-[#525866]">
                  <span>SCHEMATIC PLAN · CLICK ANY ZONE TO INSPECT</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Zoom out floor plan"
                      onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.1).toFixed(2))))}
                      className="rounded-lg border border-black/10 bg-white p-1.5 hover:bg-[#F4F1EA] cursor-pointer"
                    >
                      <ZoomOut className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-11 text-center">{Math.round(zoom * 100)}%</span>
                    <button
                      type="button"
                      aria-label="Zoom in floor plan"
                      onClick={() => setZoom((z) => Math.min(1.25, Number((z + 0.1).toFixed(2))))}
                      className="rounded-lg border border-black/10 bg-white p-1.5 hover:bg-[#F4F1EA] cursor-pointer"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="overflow-auto">
                  <motion.svg
                    animate={{ scale: zoom }}
                    transition={{ type: "spring", stiffness: 260, damping: 24 }}
                    style={{ transformOrigin: "top center" }}
                    viewBox="0 0 460 335"
                    className="w-full h-auto"
                    role="img"
                    aria-label={`${model.name} interactive floor plan`}
                  >
                    <rect
                      x="16"
                      y="16"
                      width="428"
                      height="304"
                      rx="6"
                      fill="none"
                      stroke="#131820"
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                      opacity="0.3"
                    />

                    {model.rooms.map((room) => {
                      const active = room.id === selectedRoom?.id;
                      return (
                        <g
                          key={room.id}
                          onClick={() => setSelectedRoomId(room.id)}
                          className="cursor-pointer"
                        >
                          <rect
                            x={room.x}
                            y={room.y}
                            width={room.w}
                            height={room.h}
                            rx="4"
                            fill={active ? "#131820" : room.fill ?? "#F4F1EA"}
                            stroke="#131820"
                            strokeWidth={active ? "2.5" : "1.5"}
                            className="transition-colors duration-200"
                          />
                          <text
                            x={room.x + room.w / 2}
                            y={room.y + room.h / 2 - 6}
                            textAnchor="middle"
                            fill={active ? "#B9FA2D" : "#131820"}
                            fontSize="11"
                            fontWeight="600"
                            fontFamily="sans-serif"
                          >
                            {room.name.length > 26 ? `${room.name.slice(0, 24)}…` : room.name}
                          </text>
                          <text
                            x={room.x + room.w / 2}
                            y={room.y + room.h / 2 + 12}
                            textAnchor="middle"
                            fill={active ? "#FFFFFF" : "#525866"}
                            fontSize="10"
                            fontFamily="monospace"
                          >
                            {room.dimensions} · {room.areaSqFt} sf
                          </text>
                        </g>
                      );
                    })}

                    <g transform="translate(418, 296)">
                      <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke="#131820" strokeWidth="1" />
                      <path d="M0 -9 L4 4 L0 1 L-4 4 Z" fill="#C24127" />
                    </g>
                  </motion.svg>
                </div>
                <p className="mt-3 text-[11px] text-[#525866]">
                  Dimensions shown are approximate. Layout orientation can be mirrored or customized via our Bespoke Design service.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedRoom?.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: ARCHITECTURAL_EASE }}
                  className="rounded-2xl border border-black/10 bg-[#131820] p-6 text-white"
                >
                  <div className="text-[11px] font-mono uppercase tracking-widest text-[#B9FA2D]">
                    Selected Zone
                  </div>
                  <h4 className="mt-1 text-xl font-semibold">{selectedRoom?.name}</h4>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs font-mono text-white/80">
                    <span className="rounded-full bg-white/10 px-3 py-1">
                      {selectedRoom?.dimensions}
                    </span>
                    <span className="rounded-full bg-white/10 px-3 py-1">
                      {selectedRoom?.areaSqFt} sq ft
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-white/75">
                    {selectedRoom?.notes}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-widest text-[#525866] px-1">
                  All Spaces in This Kit
                </div>
                {model.rooms.map((room) => {
                  const active = room.id === selectedRoom?.id;
                  return (
                    <motion.button
                      key={room.id}
                      type="button"
                      whileTap={{ scale: 0.99 }}
                      onClick={() => setSelectedRoomId(room.id)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                        active
                          ? "border-[#131820] bg-[#F4F1EA]"
                          : "border-black/8 bg-white hover:bg-[#F9F8F4]"
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#131820]">{room.name}</div>
                        <div className="text-xs font-mono text-[#525866]">{room.dimensions}</div>
                      </div>
                      <span className="text-xs font-mono font-semibold text-[#131820]">
                        {room.areaSqFt} sq ft
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}

        {/* Mode 2: Container Shipping Manifest */}
        {viewMode === "manifest" && (
          <motion.div
            key="manifest"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
            className="space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 rounded-2xl bg-[#F4F1EA] p-4 sm:p-5">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-[#525866]">
                  Container Packing Allocation
                </div>
                <div className="text-base sm:text-lg font-semibold text-[#131820] mt-0.5">
                  {model.containerFit} · Delivered to Kingston or Montego Bay Port
                </div>
              </div>
              <span className="rounded-full bg-[#131820] px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-mono text-[#B9FA2D]">
                CNC Labeled & Weather Sealed
              </span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-black/10">
              <table className="w-full min-w-[540px] text-left text-xs sm:text-sm">
                <thead className="bg-[#F9F8F4] text-xs font-mono uppercase tracking-wider text-[#525866] border-b border-black/8">
                  <tr>
                    <th className="px-5 py-3.5">Kit Component</th>
                    <th className="px-5 py-3.5">Quantity</th>
                    <th className="px-5 py-3.5">Engineering & Packing Spec</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/8">
                  {model.shippingManifest.map((row) => (
                    <tr key={row.item} className="hover:bg-[#F9F8F4]/70">
                      <td className="px-5 py-4 font-semibold text-[#131820]">{row.item}</td>
                      <td className="px-5 py-4 font-mono text-xs text-[#C24127]">{row.qty}</td>
                      <td className="px-5 py-4 text-[#525866]">{row.spec}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* Mode 3: Interior Architectural Photo */}
        {viewMode === "interior" && (
          <motion.div
            key="interior"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
            className="grid gap-6 lg:grid-cols-12 items-center"
          >
            <div className="lg:col-span-8 relative aspect-[16/9] overflow-hidden rounded-2xl bg-[#EAE5DA]">
              <Image
                src={model.interiorImage}
                alt={`${model.name} interior architectural view`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
            </div>
            <div className="lg:col-span-4 space-y-4">
              <div className="text-xs font-mono uppercase tracking-widest text-[#C24127]">
                Interior Atmosphere
              </div>
              <h4 className="text-2xl font-semibold text-[#131820]">
                Tropical minimalism with durable coastal finishes.
              </h4>
              <p className="text-sm leading-relaxed text-[#525866]">
                Every {model.name} includes high ceilings, light-reflecting matte interior linings, moisture-resistant cabinetry, and oversized veranda sliders designed for Caribbean breezes.
              </p>
              <ul className="space-y-2 text-sm text-[#131820]">
                {model.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#B9FA2D] ring-1 ring-[#131820]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
