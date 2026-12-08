"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Building2,
  LineChart,
  Users,
  FileText,
  Trophy,
} from "lucide-react";
import { HERO_FLOATING_CARDS } from "@/lib/demo-data";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const CARD_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "top-companies": Building2,
  "placement-insights": LineChart,
  "active-students": Users,
  "interview-reports": FileText,
  "placement-success": Trophy,
};

const ACCENT_DOT: Record<"blue" | "cyan" | "violet", string> = {
  blue: "text-[#258BFF] bg-[#258BFF]/15 border-[#258BFF]/35",
  cyan: "text-[#24D8FF] bg-[#24D8FF]/15 border-[#24D8FF]/35",
  violet: "text-[#A855F7] bg-[#8855FF]/15 border-[#8855FF]/35",
};

export function FloatingCampusCards() {
  const reducedMotion = useReducedMotion();

  return (
    <>
      {/* Desktop / Tablet: Overlaid floating glass cards around the 3D campus */}
      <div className="pointer-events-none hidden md:block">
        {HERO_FLOATING_CARDS.map((card) => {
          const Icon = CARD_ICONS[card.id] ?? Building2;
          return (
            <motion.div
              key={card.id}
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={
                reducedMotion
                  ? { opacity: 1, y: 0 }
                  : {
                      opacity: 1,
                      y: [0, -6, 0],
                    }
              }
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : {
                      opacity: { duration: 0.5, delay: card.delay * 0.25 },
                      y: {
                        duration: 5.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: card.delay,
                      },
                    }
              }
              className={`pointer-events-auto absolute z-20 w-48 rounded-2xl glass-card p-3 shadow-xl ${card.positionClass}`}
            >
              <div className="flex items-start gap-2.5">
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                    ACCENT_DOT[card.accent]
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-white">
                    {card.title}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#24D8FF]">
                    {card.metric}
                  </p>
                  <p className="mt-0.5 truncate text-[10px] text-[#AAB6D3]">
                    {card.sublabel}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Mobile: Stacked cleanly below canvas so text stays crisp and uncrowded */}
      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:hidden">
        {HERO_FLOATING_CARDS.map((card) => {
          const Icon = CARD_ICONS[card.id] ?? Building2;
          return (
            <div
              key={card.id}
              className="glass-card flex items-center gap-3 rounded-xl p-3"
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                  ACCENT_DOT[card.accent]
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-white">{card.title}</p>
                <p className="text-[11px] font-medium text-[#24D8FF]">
                  {card.metric}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
