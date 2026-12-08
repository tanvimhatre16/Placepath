"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  Search,
  CheckSquare,
  Target,
  Sparkles,
  Users,
  Award,
  Share2,
} from "lucide-react";
import { PROCESS_STEPS } from "@/lib/demo-data";
import { GlassCard } from "@/components/ui/GlassCard";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const STEP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Search,
  CheckSquare,
  Target,
  Sparkles,
  Users,
  Award,
  Share2,
};

export function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.from(".process-line", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.9,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.from(".process-step-card", {
        opacity: 0,
        y: 22,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: containerRef, dependencies: [reducedMotion], revertOnUpdate: true }
  );

  return (
    <section
      id="how-it-works"
      aria-labelledby="process-heading"
      className="relative py-16 sm:py-20"
    >
      <div ref={containerRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#1E3A8A]">
            How PlacePath Works
          </p>
          <h2
            id="process-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
          >
            From Discovery to Offer — In Seven Connected Steps
          </h2>
          <p className="mt-3 text-base text-[#1E293B]">
            Every action feeds back into the campus ecosystem, compounding
            intelligence for the entire batch.
          </p>
        </div>

        {/* Desktop horizontal timeline + Mobile vertical stack */}
        <div className="relative mt-12">
          {/* Connecting line on desktop */}
          <div
            className="process-line pointer-events-none absolute top-7 right-6 left-6 hidden h-0.5 bg-gradient-to-r from-[#24D8FF] via-[#258BFF] to-[#A855F7] lg:block"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-7 lg:gap-3">
            {PROCESS_STEPS.map((item) => {
              const Icon = STEP_ICONS[item.iconName] ?? Sparkles;
              return (
                <li key={item.step} className="process-step-card relative">
                  <GlassCard
                    maxTilt={10}
                    className="flex h-full flex-row items-start gap-3.5 p-4 lg:flex-col lg:items-start lg:gap-3"
                  >
                    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#24D8FF]/40 bg-[#05091F] text-[#24D8FF] shadow-[0_0_20px_-6px_rgba(36,216,255,0.65)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>

                    <div>
                      <span className="font-mono text-[11px] font-semibold text-[#24D8FF]">
                        {item.step}
                      </span>
                      <h3 className="mt-0.5 text-sm font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#AAB6D3]">
                        {item.description}
                      </p>
                    </div>
                  </GlassCard>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
