import type { Metadata } from "next";
import { Mail, MapPin, Phone, Ship, Clock } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import { Reveal, HeroEntrance } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Request a quote for a 1-Bed, 2-Bed, or 3-Bed pre-fabricated home kit delivered to Jamaica port, on-site assembly, or bespoke architectural design.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#F4F1EA] min-h-screen py-14 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-12">
          <HeroEntrance delay={0.05}>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C24127]">
              <span className="h-2 w-2 rounded-full bg-[#C24127]" />
              Start Your Build
            </div>
          </HeroEntrance>
          <HeroEntrance delay={0.13}>
            <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-[#131820] leading-[1.05]">
              Dreams to Reality Start With{" "}
              <span
                style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                className="italic font-semibold"
              >
                a Conversation.
              </span>
            </h1>
          </HeroEntrance>
          <HeroEntrance delay={0.21}>
            <p className="mt-4 text-base sm:text-lg text-[#525866]">
              Select your service below—whether you want a 1, 2, or 3-bedroom kit supplied to port, full on-site assembly, or a bespoke design consultation.
            </p>
          </HeroEntrance>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <Reveal className="lg:col-span-8">
            <QuoteForm />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-4 space-y-5">
            <div className="rounded-[28px] bg-[#131820] p-7 text-white space-y-5">
              <div className="text-xs font-mono uppercase tracking-widest text-[#B9FA2D]">
                Direct Project Desk
              </div>
              <h2 className="text-2xl font-semibold">Jamaica & Diaspora Support</h2>
              <p className="text-sm text-white/75 leading-relaxed">
                Whether you are on the island or coordinating your build from the UK, US, or Canada, our project advisors guide you from lot review to handover.
              </p>

              <ul className="space-y-4 border-t border-white/12 pt-5 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-[#B9FA2D] mt-0.5" />
                  <div>
                    <div className="font-semibold">Jamaica Operations</div>
                    <div className="text-white/70">Kingston Freeport & Montego Bay Logistics Hubs</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-[#B9FA2D] mt-0.5" />
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-white/70">hello@jamaicalowcosthomes.com</div>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-[#B9FA2D] mt-0.5" />
                  <div>
                    <div className="font-semibold">Phone & WhatsApp</div>
                    <div className="text-white/70">+1 (876) 555-0194</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-[28px] border border-black/10 bg-white p-7 space-y-4">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-[#131820]">
                <Ship className="h-4 w-4 text-[#C24127]" />
                Current Lead Times
              </div>
              <div className="space-y-2 text-sm text-[#525866]">
                <div className="flex justify-between">
                  <span>Factory Fabrication</span>
                  <span className="font-mono font-semibold text-[#131820]">4–5 Weeks</span>
                </div>
                <div className="flex justify-between">
                  <span>Ocean Freight to Port</span>
                  <span className="font-mono font-semibold text-[#131820]">3–4 Weeks</span>
                </div>
                <div className="flex justify-between">
                  <span>On-Site Lock-Up</span>
                  <span className="font-mono font-semibold text-[#131820]">7–22 Days</span>
                </div>
              </div>
              <div className="flex items-center gap-2 pt-2 text-xs text-[#525866]">
                <Clock className="h-3.5 w-3.5" />
                <span>Itemized quotations returned within 24 hours.</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
