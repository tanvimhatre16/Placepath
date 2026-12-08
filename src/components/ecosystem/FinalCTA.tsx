"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

interface FinalCTAProps {
  onGetStarted: () => void;
}

export function FinalCTA({ onGetStarted }: FinalCTAProps) {
  const scrollToFeatures = () => {
    document.querySelector("#features")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-heading"
      className="relative py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <GlassCard
          accent="violet"
          maxTilt={4}
          className="rounded-3xl border-[#258BFF]/30 px-6 py-14 text-center sm:px-12"
        >
          {/* Lightweight ambient gradient */}
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(36,216,255,0.16),transparent_50%),radial-gradient(circle_at_75%_80%,rgba(168,85,247,0.2),transparent_50%)]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <h2
              id="final-cta-heading"
              className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl"
            >
              Your Next Placement Success Starts Here.
            </h2>
            <p className="mt-4 text-base text-[#AAB6D3] sm:text-lg">
              Stop preparing blindly. Start preparing intelligently.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Button size="lg" onClick={onGetStarted}>
                Get Started
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button variant="secondary" size="lg" onClick={scrollToFeatures}>
                Explore Features
              </Button>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
