"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { ECOSYSTEM_PILLARS, PLACEPATH_MODULES } from "@/lib/demo-data";
import { GlassCard } from "@/components/ui/GlassCard";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { PreviewTarget } from "@/components/navigation/PreviewModal";

const EcosystemConstellation3D = dynamic(
  () =>
    import("./EcosystemConstellation3D").then(
      (m) => m.EcosystemConstellation3D
    ),
  { ssr: false }
);

interface EcosystemSectionProps {
  onOpenPreview: (target: PreviewTarget) => void;
}

const ACCENT_BADGE: Record<"blue" | "cyan" | "violet", string> = {
  blue: "text-[#258BFF] border-[#258BFF]/35 bg-[#258BFF]/10",
  cyan: "text-[#24D8FF] border-[#24D8FF]/35 bg-[#24D8FF]/10",
  violet: "text-[#A855F7] border-[#8855FF]/35 bg-[#8855FF]/10",
};

export function EcosystemSection({ onOpenPreview }: EcosystemSectionProps) {
  const reducedMotion = useReducedMotion();
  const [activeModuleId, setActiveModuleId] = useState<string>(
    PLACEPATH_MODULES[0].id
  );

  const activeModule =
    PLACEPATH_MODULES.find((m) => m.id === activeModuleId) ??
    PLACEPATH_MODULES[0];

  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-heading"
      className="relative py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#1E3A8A]">
            Unified Architecture
          </p>
          <h2
            id="ecosystem-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
          >
            Three Stakeholders. One Connected Ecosystem.
          </h2>
          <p className="mt-3 text-base text-[#1E293B]">
            Students, placement coordinators, and institutional leaders operate on
            the same verified source of truth.
          </p>
        </div>

        {/* Three Ecosystem Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {ECOSYSTEM_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reducedMotion ? 0 : 0.4,
                delay: reducedMotion ? 0 : idx * 0.08,
              }}
              whileHover={reducedMotion ? undefined : { y: -4 }}
            >
              <GlassCard
                accent={pillar.accent}
                className="flex h-full flex-col justify-between p-6"
              >
                <div>
                  <span
                    className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${
                      ACCENT_BADGE[pillar.accent]
                    }`}
                  >
                    {pillar.title}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-[#AAB6D3]">
                    {pillar.subtitle}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {pillar.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm text-white"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#24D8FF]"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenPreview({
                        kind: "dashboard",
                        id: pillar.dashboardPreviewId,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#24D8FF] hover:text-white cursor-pointer"
                  >
                    <span>Open {pillar.title.split(" ")[0]} Dashboard Preview</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Module Constellation: All 13 Connected Modules */}
        <div className="mt-14 rounded-3xl glass-panel p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#24D8FF]">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>Module Constellation · 13 Connected Modules</span>
              </div>
              <h3 className="mt-1.5 text-xl font-bold text-white sm:text-2xl">
                Every Module Feeds One Shared Intelligence Core
              </h3>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenPreview({ kind: "module", id: activeModule.id })
              }
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#24D8FF]/35 bg-[#05091F]/80 px-4 py-2 text-xs font-semibold text-[#24D8FF] hover:border-[#24D8FF] hover:text-white cursor-pointer"
            >
              <span>Inspect {activeModule.shortName}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Interactive 3D Module Constellation + Connected Node Grid */}
          <div className="relative mt-6 space-y-5">
            <EcosystemConstellation3D
              activeModuleId={activeModuleId}
              onSelectModule={setActiveModuleId}
              onOpenModule={(id) => onOpenPreview({ kind: "module", id })}
            />

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {PLACEPATH_MODULES.map((mod, idx) => {
                const isSelected = mod.id === activeModuleId;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onMouseEnter={() => setActiveModuleId(mod.id)}
                    onFocus={() => setActiveModuleId(mod.id)}
                    onClick={() =>
                      onOpenPreview({ kind: "module", id: mod.id })
                    }
                    className={`group flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                      isSelected
                        ? "border-[#24D8FF]/70 bg-[#258BFF]/15 text-white shadow-[0_0_24px_-10px_rgba(36,216,255,0.65)]"
                        : "border-white/10 bg-[#05091F]/70 text-[#AAB6D3] hover:border-white/25 hover:text-white"
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold ${
                        isSelected
                          ? "bg-[#24D8FF] text-[#05091F]"
                          : "bg-white/5 text-[#24D8FF]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate text-xs font-semibold">
                      {mod.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Module Live Readout */}
            <div
              aria-live="polite"
              className="mt-5 flex flex-col justify-between gap-3 rounded-2xl border border-[#24D8FF]/25 bg-[#05091F]/85 p-4 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-xs font-semibold text-[#24D8FF]">
                  {activeModule.name}
                </p>
                <p className="mt-1 text-sm text-white">{activeModule.tagline}</p>
              </div>
              <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium capitalize text-[#AAB6D3]">
                {activeModule.category} layer
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
