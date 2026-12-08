"use client";

import React, { useMemo, useState } from "react";
import { BarChart3 } from "lucide-react";
import { FeatureDemoShell } from "@/components/features/FeatureDemoShell";
import { PatternAlertsDemo } from "@/components/demo/FeatureDemoTabs";
import { GlassCard } from "@/components/ui/GlassCard";

const DEPT_STATS = {
  all: { placed: "86%", avgCtc: "14.8 LPA", offers: "412", readiness: "84 / 100" },
  cse: { placed: "93%", avgCtc: "17.4 LPA", offers: "198", readiness: "89 / 100" },
  aids: { placed: "90%", avgCtc: "16.9 LPA", offers: "114", readiness: "87 / 100" },
  ece: { placed: "78%", avgCtc: "11.6 LPA", offers: "100", readiness: "76 / 100" },
};

export default function PlacementAnalyticsDemoPage() {
  const [dept, setDept] = useState<keyof typeof DEPT_STATS>("all");
  const stats = useMemo(() => DEPT_STATS[dept], [dept]);

  return (
    <FeatureDemoShell
      badge="Feature 04 · Placement Analytics"
      title="Placement Intelligence & Pattern Analytics"
      subtitle="Benchmark batch-level placement velocity by department and inspect how campus interview round weights shift from 2024 to 2026."
    >
      <div className="mt-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#24D8FF]">
            <BarChart3 className="h-4 w-4" aria-hidden="true" />
            <span>Department Cohort Filter</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "All Departments" },
                { id: "cse", label: "CSE" },
                { id: "aids", label: "AI & Data Science" },
                { id: "ece", label: "ECE" },
              ] as const
            ).map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => setDept(d.id)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  dept === d.id
                    ? "border-[#24D8FF] bg-[#24D8FF]/15 text-white"
                    : "border-white/15 bg-white/5 text-[#AAB6D3] hover:text-white"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <GlassCard className="p-5" accent="cyan">
            <p className="text-xs text-[#AAB6D3]">Placement Rate</p>
            <p className="mt-2 text-3xl font-extrabold text-white">{stats.placed}</p>
          </GlassCard>
          <GlassCard className="p-5" accent="blue">
            <p className="text-xs text-[#AAB6D3]">Average CTC</p>
            <p className="mt-2 text-3xl font-extrabold text-[#24D8FF]">{stats.avgCtc}</p>
          </GlassCard>
          <GlassCard className="p-5" accent="violet">
            <p className="text-xs text-[#AAB6D3]">Verified Offers</p>
            <p className="mt-2 text-3xl font-extrabold text-white">{stats.offers}</p>
          </GlassCard>
          <GlassCard className="p-5" accent="cyan">
            <p className="text-xs text-[#AAB6D3]">Cohort Readiness</p>
            <p className="mt-2 text-3xl font-extrabold text-[#A855F7]">{stats.readiness}</p>
          </GlassCard>
        </div>

        <PatternAlertsDemo />
      </div>
    </FeatureDemoShell>
  );
}
