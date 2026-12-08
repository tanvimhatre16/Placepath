"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BookOpen,
  BadgeCheck,
  Users,
  BarChart3,
  Route,
  Compass,
  ArrowUpRight,
  Play,
} from "lucide-react";

const FEATURE_DEMO_ROUTES: Record<string, string> = {
  "feat-memory-bank": "/memory-bank",
  "feat-readiness-passport": "/features/readiness-passport",
  "feat-peer-exchange": "/features/peer-exchange",
  "feat-placement-analytics": "/features/placement-analytics",
  "feat-prep-roadmap": "/features/preparation-roadmap",
  "feat-explore-all": "/features/ecosystem-explorer",
};
import { FEATURE_CARDS } from "@/lib/demo-data";
import type { FeatureCardItem } from "@/types/placepath";
import { GlassCard } from "@/components/ui/GlassCard";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { PreviewTarget } from "@/components/navigation/PreviewModal";

const FEATURE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  BookOpen,
  BadgeCheck,
  Users,
  BarChart3,
  Route,
  Compass,
};

interface FeaturesSectionProps {
  onOpenPreview: (target: PreviewTarget) => void;
}

export function FeaturesSection({ onOpenPreview }: FeaturesSectionProps) {
  const reducedMotion = useReducedMotion();

  const handleCardAction = (card: FeatureCardItem) => {
    if (card.actionType === "scroll" && card.targetId) {
      document
        .getElementById(card.targetId)
        ?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      return;
    }
    onOpenPreview({ kind: "module", id: card.moduleId });
  };

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="relative py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#1E3A8A]">
            Core Capabilities
          </p>
          <h2
            id="features-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
          >
            Built for Every Stage of Campus Placements
          </h2>
          <p className="mt-3 text-base text-[#1E293B]">
            Six entry points into one unified placement intelligence platform.
            Launch any feature&apos;s dedicated interactive demo model below.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURE_CARDS.map((card, index) => {
            const Icon = FEATURE_ICONS[card.iconName] ?? Compass;
            return (
              <motion.div
                key={card.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.4,
                  delay: reducedMotion ? 0 : index * 0.06,
                }}
                whileHover={reducedMotion ? undefined : { y: -4 }}
              >
                <GlassCard className="group flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#258BFF]/35 bg-[#258BFF]/15 text-[#24D8FF]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-[#AAB6D3]">
                        {card.badge}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#AAB6D3]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
                    <Link
                      href={FEATURE_DEMO_ROUTES[card.id] ?? "/demo"}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#24D8FF]/40 bg-[#258BFF]/15 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-[#24D8FF] hover:bg-[#258BFF]/30"
                    >
                      <Play className="h-3 w-3 text-[#24D8FF]" aria-hidden="true" />
                      <span>Run Feature Demo</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleCardAction(card)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#AAB6D3] transition-colors hover:text-white cursor-pointer"
                    >
                      <span>
                        {card.actionType === "scroll" ? "3D Constellation" : "Summary"}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
