"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { SITE_META } from "@/lib/demo-data";
import { Button } from "@/components/ui/Button";
import { CampusFallback } from "@/components/campus-3d/CampusFallback";
import { FloatingCampusCards } from "@/components/floating-cards/FloatingCampusCards";

const CampusCanvas = dynamic(
  () =>
    import("@/components/campus-3d/CampusCanvas").then((m) => m.CampusCanvas),
  {
    ssr: false,
    loading: () => <CampusFallback isSkeleton />,
  }
);

interface HeroSectionProps {
  onGetStarted: () => void;
  onInspectModule?: (moduleId: string) => void;
}

export function HeroSection({ onGetStarted, onInspectModule }: HeroSectionProps) {
  const scrollToFeatures = () => {
    document.querySelector("#features")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Blue-to-violet ambient glow on the right */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(136,85,255,0.22)_0%,rgba(37,139,255,0.14)_45%,transparent_72%)] blur-2xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left: Core Brand Copy & CTAs (paints immediately) */}
        <div className="relative z-10 lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#24D8FF]/30 bg-[#0A1230]/80 px-3.5 py-1.5 text-xs font-semibold text-[#24D8FF]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{SITE_META.badge}</span>
          </div>

          <h1
            id="hero-heading"
            className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]"
          >
            Your Placement Journey.{" "}
            <span className="animate-gradient-text">
              Connected. Intelligent. Limitless.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#AAB6D3] sm:text-lg">
            {SITE_META.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button size="lg" onClick={scrollToFeatures}>
              Explore PlacePath
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Link
              href="/demo"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#24D8FF]/45 bg-[#0A1230]/80 px-5 text-sm font-semibold text-white transition-all hover:border-[#24D8FF] hover:bg-[#258BFF]/20"
            >
              <Play className="h-4 w-4 text-[#24D8FF]" aria-hidden="true" />
              Run Demo Model
            </Link>
            <Button variant="secondary" size="lg" onClick={onGetStarted}>
              Get Started
            </Button>
          </div>

          <p className="mt-5 text-xs text-[#AAB6D3]">
            Interactive 3D campus preview · Drag to orbit · Illustrative demo data
          </p>
        </div>

        {/* Right: 3D Placement Ecosystem */}
        <div className="relative lg:col-span-7">
          <p className="sr-only">
            Interactive 3D miniature university campus featuring modern academic
            buildings, illuminated pathways leading to a central placement hub, a
            floating holographic PlacePath P emblem, and five illustrative summary
            cards for Top Companies, Placement Insights, Active Students,
            Interview Reports, and Placement Success.
          </p>

          <div className="relative h-[340px] w-full sm:h-[420px] lg:h-[490px]">
            <CampusCanvas onInspectModule={onInspectModule} />
            <FloatingCampusCards />
          </div>
        </div>
      </div>
    </section>
  );
}
