import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Quote } from "lucide-react";
import { LEADERSHIP_TEAM } from "@/data/services";
import {
  Reveal,
  HeroEntrance,
  StaggerGrid,
  StaggerItem,
  HoverLiftCard,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "About & Leadership Team",
  description:
    "Meet the architects, structural engineers, port logistics coordinators, and Jamaican build directors behind Jamaica Pre-Fabricated Homes.",
};

const TESTIMONIALS = [
  {
    quote:
      "Having our 2-bedroom kit arrive at Kingston port on schedule and bolted onto piers within two weeks saved us months of stress and contractor delays.",
    author: "Marlon & Tanya W.",
    context: "Homeowners · St. Ann (Ocho Rios 920)",
  },
  {
    quote:
      "Managing a build in Jamaica from London felt daunting until JLCH took care of the bespoke hillside drawings, shipping paperwork, and site crew.",
    author: "Sherine B.",
    context: "Diaspora Investor · Mandeville",
  },
  {
    quote:
      "The steel frame and insulated roof keep the cottages noticeably cooler without running A/C all afternoon. Our guests love the breezeway design.",
    author: "Kevon R.",
    context: "Boutique Villa Owner · Negril",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Editorial Leadership Intro */}
      <section className="bg-[#F4F1EA] py-16 lg:py-24 border-b border-black/8">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <HeroEntrance delay={0.05}>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#C24127]">
                <span className="h-2 w-2 rounded-full bg-[#C24127]" />
                Our Mission & Leadership
              </div>
            </HeroEntrance>
            <HeroEntrance delay={0.13}>
              <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight text-[#131820] leading-[1.05]">
                The People Behind{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  Jamaica Low Cost Homes.
                </span>
              </h1>
            </HeroEntrance>
            <HeroEntrance delay={0.21}>
              <p className="text-base sm:text-lg leading-relaxed text-[#525866]">
                JLCH is built by a multidisciplinary team of architects, structural engineers, port logistics coordinators, and Jamaican site builders who believe owning a resilient, modern home in Jamaica should be simpler, faster, and far more predictable.
              </p>
            </HeroEntrance>
            <HeroEntrance delay={0.28}>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/homes"
                  className="inline-flex items-center gap-2 rounded-full bg-[#131820] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#272D36] transition-transform hover:scale-[1.02]"
                >
                  See Our Home Kits
                  <ArrowUpRight className="h-4 w-4 text-[#B9FA2D]" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3.5 text-sm font-semibold text-[#131820] hover:bg-[#EAE5DA]"
                >
                  Speak With an Advisor
                </Link>
              </div>
            </HeroEntrance>
          </div>

          <HeroEntrance delay={0.16} className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] border border-black/10 shadow-md">
              <Image
                src="/images/leadership-studio.jpg"
                alt="Jamaica Pre-Fabricated Homes architectural and engineering leadership team"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </HeroEntrance>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="text-xs font-mono uppercase tracking-widest text-[#C24127] mb-2">
              Why We Exist
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-[#131820]">
              Practical Advice. Clear Choices.{" "}
              <span
                style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                className="italic font-semibold"
              >
                Personal Service.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8 space-y-4 text-base leading-relaxed text-[#525866]">
            <p>
              Our purpose is simple: to make quality, attractive, and hurricane-resilient homes more accessible to individuals, families, returning diaspora, and developers across Jamaica. Building a home should not have to feel overwhelming or drag on for years with unpredictable costs.
            </p>
            <p>
              By pairing factory-engineered steel kits with transparent port logistics, skilled islandwide assembly crews, and long-term maintenance care, we give homeowners a reliable alternative to conventional masonry—without compromising on architecture or structural strength.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Leadership Grid */}
      <section className="bg-[#F9F8F4] py-16 lg:py-24 border-y border-black/8">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <div className="text-xs font-mono uppercase tracking-widest text-[#C24127] mb-2">
                Leadership & Engineering
              </div>
              <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#131820]">
                Multidisciplinary Craft From Factory{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  to Parish.
                </span>
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
            {LEADERSHIP_TEAM.map((member) => {
              const initials = member.name
                .split(" ")
                .slice(0, 2)
                .map((n) => n[0])
                .join("");
              return (
                <StaggerItem key={member.name} className="flex">
                  <HoverLiftCard className="w-full flex">
                    <article className="flex flex-1 flex-col justify-between rounded-[28px] border border-black/10 bg-white p-7 transition-shadow hover:shadow-md">
                      <div>
                        <div className="flex items-center justify-between mb-6">
                          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#131820] text-lg font-mono font-semibold text-[#B9FA2D]">
                            {initials}
                          </span>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F1EA] px-3 py-1 text-xs font-medium text-[#525866]">
                            <MapPin className="h-3 w-3 text-[#C24127]" />
                            {member.location}
                          </span>
                        </div>
                        <h3 className="text-xl font-semibold text-[#131820]">{member.name}</h3>
                        <div className="mt-1 text-xs font-mono uppercase tracking-wider text-[#C24127]">
                          {member.role}
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-[#525866]">{member.bio}</p>
                      </div>
                    </article>
                  </HoverLiftCard>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="max-w-2xl mb-12">
              <div className="text-xs font-mono uppercase tracking-widest text-[#C24127] mb-2">
                Trusted by Homeowners
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#131820]">
                Built With Confidence{" "}
                <span
                  style={{ fontFamily: "var(--font-serif-display), Georgia, serif" }}
                  className="italic font-semibold"
                >
                  Across Jamaica.
                </span>
              </h2>
            </div>
          </Reveal>

          <StaggerGrid className="grid gap-6 lg:grid-cols-3" stagger={0.08}>
            {TESTIMONIALS.map((t) => (
              <StaggerItem key={t.author} className="flex">
                <HoverLiftCard className="w-full flex">
                  <div className="flex flex-1 flex-col justify-between rounded-[28px] border border-black/10 bg-[#131820] p-7 text-white">
                    <div>
                      <Quote className="h-7 w-7 text-[#B9FA2D] mb-4" />
                      <p className="text-sm sm:text-base leading-relaxed text-white/85">
                        “{t.quote}”
                      </p>
                    </div>
                    <div className="mt-6 border-t border-white/10 pt-4">
                      <div className="text-sm font-semibold text-white">{t.author}</div>
                      <div className="text-xs text-white/55 mt-0.5">{t.context}</div>
                    </div>
                  </div>
                </HoverLiftCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
    </div>
  );
}
