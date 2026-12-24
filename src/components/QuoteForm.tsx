"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  ArrowUpRight,
  RotateCcw,
  Ship,
  Hammer,
  Compass,
  Wrench,
} from "lucide-react";
import { ARCHITECTURAL_EASE } from "@/components/motion/MotionPrimitives";

const JAMAICA_PARISHES = [
  "Kingston & St. Andrew",
  "St. Catherine",
  "Clarendon",
  "Manchester",
  "St. Elizabeth",
  "Westmoreland",
  "Hanover",
  "St. James (Montego Bay)",
  "Trelawny",
  "St. Ann (Ocho Rios)",
  "St. Mary",
  "Portland",
  "St. Thomas",
  "Not yet decided / Diaspora inquiry",
];

const ENQUIRY_OPTIONS = [
  {
    id: "supply-to-port",
    label: "Kit Supply to Port",
    sub: "CIF to Kingston or MoBay",
    Icon: Ship,
  },
  {
    id: "assemble-on-site",
    label: "Kit + On-Site Assembly",
    sub: "Full islandwide construction",
    Icon: Hammer,
  },
  {
    id: "bespoke-design",
    label: "Bespoke Design",
    sub: "Design / Build / Ship / Assemble",
    Icon: Compass,
  },
  {
    id: "general",
    label: "Maintenance & Care",
    sub: "Coastal & solar servicing",
    Icon: Wrench,
  },
] as const;

const MODEL_OPTIONS = [
  { id: "1-bed", title: "1 Bed · 520", sub: "$38.5k Port Kit" },
  { id: "2-bed", title: "2 Bed · 920", sub: "$64.5k Port Kit" },
  { id: "3-bed", title: "3 Bed · 1340", sub: "$92k Port Kit" },
  { id: "bespoke", title: "Bespoke", sub: "Custom / Multi" },
] as const;

const PORT_OPTIONS = [
  { id: "kingston", label: "Kingston" },
  { id: "montego-bay", label: "Montego Bay" },
  { id: "undecided", label: "Either Port" },
] as const;

const LAND_OPTIONS = [
  { id: "own-land", label: "Own Land" },
  { id: "acquiring", label: "Acquiring" },
  { id: "developer", label: "Multi-Unit" },
] as const;

function QuoteFormInner() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") ?? "supply-to-port";
  const initialModel = searchParams.get("model") ?? "2-bed";
  const initialPort = searchParams.get("port") ?? "kingston";

  const [enquiryType, setEnquiryType] = useState(initialService);
  const [model, setModel] = useState(initialModel);
  const [port, setPort] = useState(initialPort);
  const [parish, setParish] = useState(JAMAICA_PARISHES[0]);
  const [landStatus, setLandStatus] = useState("own-land");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="submitted"
          initial={{ opacity: 0, scale: 0.98, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
          className="rounded-[24px] sm:rounded-[32px] border border-black/10 bg-[#131820] p-6 sm:p-10 lg:p-12 text-white shadow-xl"
        >
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B9FA2D] text-[#131820] mb-6">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h3 className="text-2xl sm:text-4xl font-semibold tracking-tight">
            Project Brief Received — Thank You,{" "}
            <span
              style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
              className="italic font-semibold text-[#B9FA2D]"
            >
              {name || "Friend"}.
            </span>
          </h3>
          <p className="mt-3 text-sm sm:text-base text-white/75 max-w-xl leading-relaxed">
            Our Jamaica & Port Logistics desk has prepared your inquiry summary below. A project advisor will follow up at{" "}
            <span className="font-semibold text-white break-all sm:break-normal">{email}</span> within 24 hours with port shipping dates, foundation guidance, and itemized pricing.
          </p>

          <div className="mt-6 sm:mt-8 grid gap-3 rounded-2xl border border-white/12 bg-white/5 p-4 sm:p-5 text-sm sm:grid-cols-2">
            <div>
              <span className="text-[11px] font-mono uppercase text-white/50">Service Requested</span>
              <div className="mt-1 font-semibold capitalize">{enquiryType.replaceAll("-", " ")}</div>
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase text-white/50">Home Model</span>
              <div className="mt-1 font-semibold uppercase">
                {model === "bespoke" ? "Bespoke Custom Plan" : model}
              </div>
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase text-white/50">Parish / Site</span>
              <div className="mt-1 font-semibold">{parish}</div>
            </div>
            <div>
              <span className="text-[11px] font-mono uppercase text-white/50">Preferred Port</span>
              <div className="mt-1 font-semibold capitalize">{port.replace("-", " ")}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Submit Another Inquiry
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: ARCHITECTURAL_EASE }}
          onSubmit={handleSubmit}
          className="rounded-[24px] sm:rounded-[32px] border border-black/10 bg-white p-5 sm:p-8 lg:p-10 shadow-sm space-y-6 sm:space-y-8"
        >
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 border-b border-black/8 pb-5 sm:pb-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-[0.16em] text-[#C24127]">
                Project Brief Studio
              </div>
              <h2 className="mt-1.5 text-2xl sm:text-4xl font-semibold tracking-tight text-[#131820]">
                Configure Your{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  Jamaica Build.
                </span>
              </h2>
            </div>
            <span className="inline-flex w-fit items-center rounded-full bg-[#F4F1EA] px-3.5 py-1 text-[11px] font-mono font-semibold text-[#525866]">
              24-Hr Quote Turnaround
            </span>
          </div>

          {/* 01 · Service Scope */}
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#525866] mb-3">
              01 · Select Service Path
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {ENQUIRY_OPTIONS.map(({ id, label, sub, Icon }) => {
                const active = enquiryType === id;
                return (
                  <motion.button
                    key={id}
                    type="button"
                    whileTap={{ scale: 0.985 }}
                    onClick={() => {
                      setEnquiryType(id);
                      if (id === "bespoke-design") setModel("bespoke");
                    }}
                    className={`relative z-10 flex items-start gap-3 rounded-2xl border p-3.5 sm:p-4 text-left transition-colors cursor-pointer ${
                      active
                        ? "border-[#131820] text-white"
                        : "border-black/10 bg-[#F9F8F4] text-[#131820] hover:border-black/25"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="quote-enquiry-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-2xl bg-[#131820]"
                      />
                    )}
                    <span
                      className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                        active ? "bg-[#B9FA2D] text-[#131820]" : "bg-white text-[#C24127] border border-black/8"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-sm font-semibold leading-snug">{label}</div>
                      <div
                        className={`text-xs mt-0.5 ${
                          active ? "text-white/70" : "text-[#525866]"
                        }`}
                      >
                        {sub}
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* 02 · Home Model Selector Chips */}
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#525866] mb-3">
              02 · Home Configuration
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {MODEL_OPTIONS.map((m) => {
                const active = model === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setModel(m.id)}
                    className={`rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                      active
                        ? "border-[#131820] bg-[#131820] text-white shadow-sm"
                        : "border-black/10 bg-[#F9F8F4] text-[#131820] hover:border-black/25"
                    }`}
                  >
                    <div
                      className={`text-xs sm:text-sm font-semibold ${
                        active ? "text-[#B9FA2D]" : "text-[#131820]"
                      }`}
                    >
                      {m.title}
                    </div>
                    <div className={`text-[11px] mt-0.5 ${active ? "text-white/70" : "text-[#525866]"}`}>
                      {m.sub}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 03 · Port & Land Segmented Pills */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#525866] mb-2.5">
                03 · Arrival Port
              </div>
              <div className="grid grid-cols-3 rounded-full border border-black/10 bg-[#F4F1EA] p-1">
                {PORT_OPTIONS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPort(p.id)}
                    className={`rounded-full px-1.5 py-2 text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer truncate ${
                      port === p.id ? "bg-[#131820] text-[#B9FA2D]" : "text-[#525866] hover:text-[#131820]"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-[#525866] mb-2.5">
                04 · Land Readiness
              </div>
              <div className="grid grid-cols-3 rounded-full border border-black/10 bg-[#F4F1EA] p-1">
                {LAND_OPTIONS.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setLandStatus(l.id)}
                    className={`rounded-full px-1.5 py-2 text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer truncate ${
                      landStatus === l.id
                        ? "bg-[#131820] text-[#B9FA2D]"
                        : "text-[#525866] hover:text-[#131820]"
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 05 · Parish & Contact Details */}
          <div className="grid gap-4 sm:grid-cols-2 border-t border-black/8 pt-5 sm:pt-6">
            <div>
              <label
                htmlFor="parish-select"
                className="block text-xs font-mono uppercase tracking-wider text-[#525866] mb-2"
              >
                Parish / Location
              </label>
              <select
                id="parish-select"
                value={parish}
                onChange={(e) => setParish(e.target.value)}
                className="w-full rounded-xl border border-black/12 bg-[#F9F8F4] px-3.5 py-3 text-sm font-medium text-[#131820] focus:border-[#131820] focus:bg-white focus:outline-none transition-colors"
              >
                {JAMAICA_PARISHES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="name-input"
                className="block text-xs font-mono uppercase tracking-wider text-[#525866] mb-2"
              >
                Full Name *
              </label>
              <input
                id="name-input"
                type="text"
                required
                placeholder="e.g. Andre Grant"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-black/12 bg-[#F9F8F4] px-3.5 py-3 text-sm text-[#131820] focus:border-[#131820] focus:bg-white focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="email-input"
                className="block text-xs font-mono uppercase tracking-wider text-[#525866] mb-2"
              >
                Email Address *
              </label>
              <input
                id="email-input"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-black/12 bg-[#F9F8F4] px-3.5 py-3 text-sm text-[#131820] focus:border-[#131820] focus:bg-white focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="phone-input"
                className="block text-xs font-mono uppercase tracking-wider text-[#525866] mb-2"
              >
                Phone / WhatsApp
              </label>
              <input
                id="phone-input"
                type="tel"
                placeholder="+1 (876) ..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-black/12 bg-[#F9F8F4] px-3.5 py-3 text-sm text-[#131820] focus:border-[#131820] focus:bg-white focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="notes-input"
              className="block text-xs font-mono uppercase tracking-wider text-[#525866] mb-2"
            >
              Project Vision & Site Notes
            </label>
            <textarea
              id="notes-input"
              rows={3}
              placeholder="Share your target build window, terrain (flat or sloped), solar/off-grid needs, or custom bedroom brief..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl border border-black/12 bg-[#F9F8F4] px-3.5 py-3 text-sm text-[#131820] focus:border-[#131820] focus:bg-white focus:outline-none transition-colors"
            />
          </div>

          {/* Submit Row */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center justify-between gap-3 sm:gap-4 pt-1">
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.985 }}
              className="group inline-flex w-full sm:w-auto items-center justify-between sm:justify-center gap-3 rounded-full bg-[#131820] py-2.5 sm:py-3 pl-5 sm:pl-7 pr-2.5 sm:pr-3 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#272D36] cursor-pointer"
            >
              <span>Send Brief & Request Itemized Quote</span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B9FA2D] text-[#131820] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </motion.button>

            <span className="text-xs font-mono text-[#525866]">
              Zero obligation · Itemized PDF quote
            </span>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

export function QuoteForm() {
  return (
    <Suspense
      fallback={
        <div className="rounded-[24px] sm:rounded-[32px] border border-black/10 bg-white p-6 sm:p-10 text-sm text-[#525866]">
          Loading project quote configurator…
        </div>
      }
    >
      <QuoteFormInner />
    </Suspense>
  );
}
