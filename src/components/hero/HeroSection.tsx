"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { SketchfabLostProgrammer } from "@/components/campus-3d/SketchfabLostProgrammer";

interface HeroSectionProps {
  onGetStarted: () => void;
  onInspectModule?: (moduleId: string) => void;
}

export function HeroSection({ onGetStarted }: HeroSectionProps) {
  const scrollToFeatures = () => {
    document.querySelector("#features")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-10 sm:py-14 lg:py-8"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-6 sm:px-10 lg:grid-cols-12 lg:gap-6 lg:px-12">
        {/* Left: Clean Editorial Typography (Zero Overlap with 3D Model) */}
        <div className="relative z-20 lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#1E3A5F]">
            Intelligent Campus Placements
          </p>

          <h1
            id="hero-heading"
            className="mt-4 text-[clamp(2.1rem,3.8vw,3.6rem)] font-extrabold leading-[1.08] tracking-tight text-[#0F172A] lg:whitespace-nowrap"
          >
            Powering{" "}
            <span className="bg-gradient-to-r from-[#1E3A8A] via-[#258BFF] to-[#8855FF] bg-clip-text text-transparent">
              the Future
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-[#1E293B] sm:text-lg">
            One intelligent ecosystem connecting campus opportunities, company
            insights, interview experiences, and personalized preparation.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={scrollToFeatures}
              className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-3 text-xs font-semibold text-white shadow-md transition-colors hover:bg-[#1E3A8A] cursor-pointer"
            >
              <span>Explore Features</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <Link
              href="/demo"
              className="inline-flex items-center gap-2 rounded-xl border border-[#0F172A]/20 bg-white/80 px-4 py-3 text-xs font-semibold text-[#0F172A] backdrop-blur-md transition-colors hover:bg-white"
            >
              <Play className="h-3.5 w-3.5 text-[#258BFF]" aria-hidden="true" />
              <span>Run Demo Model</span>
            </Link>
            <button
              type="button"
              onClick={onGetStarted}
              className="px-2 py-2 text-xs font-semibold text-[#0F172A] underline-offset-4 hover:underline cursor-pointer"
            >
              Book Preview
            </button>
          </div>
        </div>

        {/* Right: Sketchfab 3D Model ("Lost Programmer") */}
        <div className="relative z-10 lg:col-span-6">
          <div className="h-[380px] w-full sm:h-[460px] lg:h-[540px]">
            <SketchfabLostProgrammer />
          </div>
        </div>
      </div>
    </section>
  );
}
