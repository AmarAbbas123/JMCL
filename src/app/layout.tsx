import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  MotionProvider,
  ScrollProgressBar,
} from "@/components/motion/MotionPrimitives";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Jamaica Pre-Fabricated Homes | Affordable Modular Homes Built for Jamaica",
    template: "%s | Jamaica Pre-Fabricated Homes",
  },
  description:
    "Designs, sources, ships, builds, and maintains low-cost hurricane-resilient pre-fabricated homes in Jamaica. 1, 2 & 3 bedroom kits delivered to port, on-site assembly, and bespoke design.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#131820]">
        <MotionProvider>
          <ScrollProgressBar />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
