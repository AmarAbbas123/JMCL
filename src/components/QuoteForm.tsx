"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ArrowRight, RotateCcw } from "lucide-react";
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
          className="rounded-[28px] border border-black/10 bg-[#131820] p-8 sm:p-10 text-white"
        >
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B9FA2D] text-[#131820] mb-6">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Project Brief Received — Thank You, {name || "Friend"}.
          </h3>
          <p className="mt-3 text-sm sm:text-base text-white/75 max-w-xl leading-relaxed">
            Our Jamaica & Port Logistics desk has prepared your inquiry summary below. A project advisor will follow up at{" "}
            <span className="font-semibold text-white">{email}</span> within one business day with port shipping dates, foundation guidance, and itemized pricing.
          </p>

          <div className="mt-8 grid gap-3 rounded-2xl border border-white/12 bg-white/5 p-5 text-sm sm:grid-cols-2">
            <div>
              <span className="text-xs font-mono uppercase text-white/50">Service Requested</span>
              <div className="mt-1 font-semibold capitalize">{enquiryType.replaceAll("-", " ")}</div>
            </div>
            <div>
              <span className="text-xs font-mono uppercase text-white/50">Home Model</span>
              <div className="mt-1 font-semibold uppercase">
                {model === "bespoke" ? "Bespoke Custom Plan" : model}
              </div>
            </div>
            <div>
              <span className="text-xs font-mono uppercase text-white/50">Parish / Site</span>
              <div className="mt-1 font-semibold">{parish}</div>
            </div>
            <div>
              <span className="text-xs font-mono uppercase text-white/50">Preferred Port</span>
              <div className="mt-1 font-semibold capitalize">{port.replace("-", " ")}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10 cursor-pointer"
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
          className="rounded-[28px] border border-black/10 bg-white p-6 sm:p-8 lg:p-10 shadow-sm space-y-6"
        >
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-[#C24127]">
              Let’s Start Building
            </div>
            <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-[#131820]">
              Tell us about your{" "}
              <span
                style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                className="italic font-semibold"
              >
                Jamaica home project.
              </span>
            </h2>
          </div>

          {/* Enquiry Type */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#525866] mb-2">
              Enquiry Type
            </label>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {[
                { id: "supply-to-port", label: "House Kit Supply to Port" },
                { id: "assemble-on-site", label: "House Kit + On-Site Assembly" },
                { id: "bespoke-design", label: "Bespoke Design (Design/Build/Ship)" },
                { id: "general", label: "Maintenance / General Enquiry" },
              ].map((opt) => (
                <motion.button
                  key={opt.id}
                  type="button"
                  whileTap={{ scale: 0.985 }}
                  onClick={() => {
                    setEnquiryType(opt.id);
                    if (opt.id === "bespoke-design") setModel("bespoke");
                  }}
                  className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                    enquiryType === opt.id
                      ? "border-[#131820] bg-[#131820] text-[#B9FA2D]"
                      : "border-black/10 bg-[#F9F8F4] text-[#131820] hover:border-black/30"
                  }`}
                >
                  {opt.label}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Model & Port */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="model-select" className="block text-xs font-mono uppercase tracking-wider text-[#525866] mb-2">
                Home Configuration
              </label>
              <select
                id="model-select"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full rounded-xl border border-black/15 bg-[#F9F8F4] px-4 py-3 text-sm font-medium text-[#131820] focus:border-[#131820] focus:outline-none"
              >
                <option value="1-bed">1 Bed — Blue Mountain 520 ($38.5k Port Kit)</option>
                <option value="2-bed">2 Bed — Ocho Rios 920 ($64.5k Port Kit)</option>
                <option value="3-bed">3 Bed — Negril 1340 ($92k Port Kit)</option>
                <option value="bespoke">Bespoke Custom Plan / Multi-Unit</option>
              </select>
            </div>

            <div>
              <label htmlFor="port-select" className="block text-xs font-mono uppercase tracking-wider text-[#525866] mb-2">
                Target Port in Jamaica
              </label>
              <select
                id="port-select"
                value={port}
                onChange={(e) => setPort(e.target.value)}
                className="w-full rounded-xl border border-black/15 bg-[#F9F8F4] px-4 py-3 text-sm font-medium text-[#131820] focus:border-[#131820] focus:outline-none"
              >
                <option value="kingston">Kingston Freeport Terminal</option>
                <option value="montego-bay">Port of Montego Bay</option>
                <option value="undecided">Need advice on closest port</option>
              </select>
            </div>
          </div>

          {/* Parish & Land status */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="parish-select" className="block text-xs font-mono uppercase tracking-wider text-[#525866] mb-2">
                Parish / Build Location
              </label>
              <select
                id="parish-select"
                value={parish}
                onChange={(e) => setParish(e.target.value)}
                className="w-full rounded-xl border border-black/15 bg-[#F9F8F4] px-4 py-3 text-sm font-medium text-[#131820] focus:border-[#131820] focus:outline-none"
              >
                {JAMAICA_PARISHES.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="land-select" className="block text-xs font-mono uppercase tracking-wider text-[#525866] mb-2">
                Land Status
              </label>
              <select
                id="land-select"
                value={landStatus}
                onChange={(e) => setLandStatus(e.target.value)}
                className="w-full rounded-xl border border-black/15 bg-[#F9F8F4] px-4 py-3 text-sm font-medium text-[#131820] focus:border-[#131820] focus:outline-none"
              >
                <option value="own-land">I already own land in Jamaica</option>
                <option value="acquiring">In the process of acquiring land</option>
                <option value="developer">Developing multiple plots / resort</option>
              </select>
            </div>
          </div>

          {/* Contact Fields */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="name-input" className="block text-xs font-mono uppercase tracking-wider text-[#525866] mb-2">
                Full Name *
              </label>
              <input
                id="name-input"
                type="text"
                required
                placeholder="e.g. Andre Grant"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#131820] focus:border-[#131820] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="email-input" className="block text-xs font-mono uppercase tracking-wider text-[#525866] mb-2">
                Email Address *
              </label>
              <input
                id="email-input"
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#131820] focus:border-[#131820] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="phone-input" className="block text-xs font-mono uppercase tracking-wider text-[#525866] mb-2">
                Phone / WhatsApp
              </label>
              <input
                id="phone-input"
                type="tel"
                placeholder="+1 (876) ..."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#131820] focus:border-[#131820] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="notes-input" className="block text-xs font-mono uppercase tracking-wider text-[#525866] mb-2">
              Project Vision, Lot Details or Questions
            </label>
            <textarea
              id="notes-input"
              rows={4}
              placeholder="Tell us about your timeline, terrain (flat or sloped), solar/off-grid needs, or custom bedroom layout..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-[#131820] focus:border-[#131820] focus:outline-none"
            />
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#131820] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#272D36] cursor-pointer"
          >
            Request Consultation & Itemized Quote
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#B9FA2D] text-[#131820]">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </motion.button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

export function QuoteForm() {
  return (
    <Suspense
      fallback={
        <div className="rounded-[28px] border border-black/10 bg-white p-10 text-sm text-[#525866]">
          Loading project quote configurator…
        </div>
      }
    >
      <QuoteFormInner />
    </Suspense>
  );
}
