"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { CampusFallback } from "@/components/campus-3d/CampusFallback";

const CampusCanvas = dynamic(
  () =>
    import("@/components/campus-3d/CampusCanvas").then((m) => m.CampusCanvas),
  {
    ssr: false,
    loading: () => <CampusFallback isSkeleton />,
  }
);

interface HeroSectionProps {
  onGetStarted?: () => void;
  onInspectModule?: (moduleId: string) => void;
}

export function HeroSection({ onInspectModule }: HeroSectionProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-10 sm:py-14 lg:py-8"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-10 lg:grid-cols-12 lg:gap-6 lg:px-12">
        {/* Left: One Clear Promise, Single Primary CTA, Real Social Proof */}
        <div className="relative z-20 lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0F172A]/15 bg-white/70 px-3.5 py-1 text-xs font-semibold text-[#0F172A] backdrop-blur-sm">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#258BFF]" aria-hidden="true" />
            <span>Campus Placement Intelligence · 2026 Cohort Sandbox</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-5 text-[clamp(2.3rem,4.4vw,4rem)] font-extrabold leading-[1.06] tracking-tight text-[#0F172A]"
          >
            Crack Campus Placements{" "}
            <span className="bg-gradient-to-r from-[#1E3A8A] via-[#258BFF] to-[#8855FF] bg-clip-text text-transparent">
              With Verified Prep.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#1E293B] sm:text-lg">
            Browse real round-by-round senior interview logs, benchmark your
            Readiness Passport against target companies, and follow a focused
            sprint roadmap.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href="/memory-bank"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#1E3A8A]"
            >
              <span>Explore Interview Memory Bank</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/features/readiness-passport"
              className="text-sm font-semibold text-[#0F172A] underline-offset-4 hover:underline"
            >
              Try Readiness Scorer →
            </Link>
          </div>

          <p className="mt-6 text-xs font-medium text-[#334155]">
            Piloted for campus placement cells · 6 company round archives ·
            18+ real technical questions · Zero login required
          </p>
        </div>

        {/* Right: Fast Self-Hosted 3D PlacePath Core */}
        <div className="relative z-10 lg:col-span-6">
          <div className="h-[360px] w-full sm:h-[440px] lg:h-[540px]">
            <CampusCanvas onInspectModule={onInspectModule} />
          </div>
        </div>
      </div>
    </section>
  );
}
