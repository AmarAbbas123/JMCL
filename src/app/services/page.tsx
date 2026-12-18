import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Wrench } from "lucide-react";
import { CORE_SERVICES } from "@/data/services";
import { Reveal, HeroEntrance, HoverLiftCard } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Services — Port Kit Supply, On-Site Assembly & Bespoke Design",
  description:
    "Explore our three core services in Jamaica: supplying 1, 2 & 3-bed pre-fabricated home kits to port, assembling kits on site, and bespoke Design/Build/Ship/Assemble homes.",
};

export default function ServicesOverviewPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#F4F1EA] py-16 lg:py-24 border-b border-black/8">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <HeroEntrance delay={0.05}>
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C24127]">
                <span className="h-2 w-2 rounded-full bg-[#C24127]" />
                Complete Lifecycle Housing Services
              </div>
            </HeroEntrance>
            <HeroEntrance delay={0.14}>
              <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-[#131820] leading-[1.05]">
                Supply. Assemble. Bespoke{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  Design & Maintain.
                </span>
              </h1>
            </HeroEntrance>
            <HeroEntrance delay={0.22}>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#525866]">
                Whether you simply need a precision-engineered home kit shipped to Kingston or Montego Bay port, full on-site assembly by our Jamaican crews, or a custom home designed from scratch—we tailor our involvement to your budget and build team.
              </p>
            </HeroEntrance>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-10">
          {CORE_SERVICES.map((service, idx) => (
            <Reveal key={service.slug} delay={idx * 0.06}>
              <HoverLiftCard>
                <article className="group grid gap-8 lg:grid-cols-12 items-center rounded-[32px] border border-black/10 bg-[#F9F8F4] p-6 sm:p-8 lg:p-10 transition-shadow hover:shadow-lg">
                  <div
                    className={`lg:col-span-6 relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#EAE5DA] ${
                      idx % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute top-4 left-4 rounded-full bg-[#131820] px-4 py-1.5 text-xs font-mono font-semibold text-[#B9FA2D]">
                      SERVICE {service.number}
                    </div>
                  </div>

                  <div className={`lg:col-span-6 space-y-5 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                    <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#131820]">
                      {service.title}
                    </h2>
                    <p className="text-base leading-relaxed text-[#525866]">{service.summary}</p>
                    <ul className="space-y-2.5 pt-2">
                      {service.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-sm text-[#131820]">
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-[#131820] fill-[#B9FA2D]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-3 flex flex-wrap gap-3">
                      <Link
                        href={service.href}
                        className="inline-flex items-center gap-2 rounded-full bg-[#131820] px-6 py-3 text-sm font-semibold text-white hover:bg-[#272D36] transition-colors"
                      >
                        {service.ctaLabel}
                        <ArrowUpRight className="h-4 w-4 text-[#B9FA2D]" />
                      </Link>
                      <Link
                        href={`/contact?service=${service.slug}`}
                        className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3 text-sm font-semibold text-[#131820] hover:bg-[#F4F1EA]"
                      >
                        Request Quote
                      </Link>
                    </div>
                  </div>
                </article>
              </HoverLiftCard>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="rounded-[32px] bg-[#131820] p-8 sm:p-12 text-white grid gap-8 lg:grid-cols-12 items-center">
              <div className="lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#B9FA2D]">
                  <Wrench className="h-4 w-4" />
                  Ongoing Islandwide Maintenance
                </div>
                <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight">
                  Pre- & Post-Hurricane Care, Coatings &{" "}
                  <span
                    style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                    className="italic font-semibold text-[#B9FA2D]"
                  >
                    Solar Servicing.
                  </span>
                </h2>
                <p className="text-sm sm:text-base text-white/75 max-w-2xl">
                  Every JLCH home is supported after move-in with optional annual coastal seal checks, roof anchor inspections, timber deck re-oiling, and solar battery servicing across Jamaica.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <Link
                  href="/contact?service=general"
                  className="inline-flex items-center gap-2 rounded-full bg-[#B9FA2D] px-6 py-3.5 text-sm font-semibold text-[#131820] transition-transform hover:scale-[1.03]"
                >
                  Inquire About Maintenance Plans
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
