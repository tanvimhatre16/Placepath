"use client";

import React, { useMemo, useState } from "react";
import { BadgeCheck, Building2, Play, RefreshCw } from "lucide-react";
import { FeatureDemoShell } from "@/components/features/FeatureDemoShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

const TARGET_COMPANIES = [
  { name: "CloudScale Systems", role: "SDE I", ctc: "18.5 LPA", minCgpa: 7.8, minDsa: 70, minCore: 65 },
  { name: "NovaData AI", role: "ML & Data Engineer", ctc: "21.0 LPA", minCgpa: 8.0, minDsa: 68, minCore: 72 },
  { name: "FinEdge Labs", role: "Backend FinTech", ctc: "16.0 LPA", minCgpa: 7.5, minDsa: 65, minCore: 70 },
  { name: "Nexora Cloud", role: "Full-Stack Engineer", ctc: "14.2 LPA", minCgpa: 7.0, minDsa: 58, minCore: 55 },
  { name: "QuantPulse Analytics", role: "Quant Analyst", ctc: "24.0 LPA", minCgpa: 8.4, minDsa: 80, minCore: 78 },
];

export default function ReadinessPassportDemoPage() {
  const [cgpa, setCgpa] = useState(8.2);
  const [dsa, setDsa] = useState(74);
  const [core, setCore] = useState(68);
  const [projects, setProjects] = useState(3);
  const [runs, setRuns] = useState(1);

  const result = useMemo(() => {
    const cgpaScore = Math.min(100, Math.max(0, ((cgpa - 5) / 5) * 100));
    const projectScore = Math.min(100, projects * 22);
    const passportScore = Math.round(
      cgpaScore * 0.25 + dsa * 0.35 + core * 0.25 + projectScore * 0.15
    );

    const companies = TARGET_COMPANIES.map((c) => {
      const meetsCgpa = cgpa >= c.minCgpa;
      const dsaGap = Math.max(0, c.minDsa - dsa);
      const coreGap = Math.max(0, c.minCore - core);
      const match = Math.min(
        98,
        Math.max(25, Math.round(92 - dsaGap * 0.9 - coreGap * 0.8 - (meetsCgpa ? 0 : (c.minCgpa - cgpa) * 28)))
      );
      const eligible = meetsCgpa && dsaGap <= 8 && coreGap <= 8;
      return { ...c, match, eligible };
    }).sort((a, b) => b.match - a.match);

    return { passportScore, companies };
  }, [cgpa, dsa, core, projects]);

  return (
    <FeatureDemoShell
      badge="Feature 02 · AI Readiness Passport"
      title="AI Placement Readiness Passport"
      subtitle="Adjust your academic CGPA, DSA proficiency, Core CS depth, and verified projects to compute your live Readiness Passport score and company eligibility."
    >
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <GlassCard className="p-6 lg:col-span-5" accent="cyan">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#24D8FF]">
              <BadgeCheck className="h-4 w-4" aria-hidden="true" />
              Student Parameters
            </span>
            <span className="font-mono text-[11px] text-[#AAB6D3]">
              Eval #{runs}
            </span>
          </div>

          <div className="mt-5 space-y-5">
            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="rp-cgpa" className="text-[#AAB6D3]">CGPA</label>
                <span className="font-mono font-bold text-[#24D8FF]">{cgpa.toFixed(1)}</span>
              </div>
              <input
                id="rp-cgpa"
                type="range"
                min={6.0}
                max={10.0}
                step={0.1}
                value={cgpa}
                onChange={(e) => setCgpa(parseFloat(e.target.value))}
                className="mt-2 w-full accent-[#24D8FF] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="rp-dsa" className="text-[#AAB6D3]">DSA &amp; Coding</label>
                <span className="font-mono font-bold text-[#258BFF]">{dsa}%</span>
              </div>
              <input
                id="rp-dsa"
                type="range"
                min={30}
                max={98}
                value={dsa}
                onChange={(e) => setDsa(parseInt(e.target.value, 10))}
                className="mt-2 w-full accent-[#258BFF] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="rp-core" className="text-[#AAB6D3]">Core CS (OS / DBMS / CN)</label>
                <span className="font-mono font-bold text-[#A855F7]">{core}%</span>
              </div>
              <input
                id="rp-core"
                type="range"
                min={30}
                max={98}
                value={core}
                onChange={(e) => setCore(parseInt(e.target.value, 10))}
                className="mt-2 w-full accent-[#A855F7] cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="rp-proj" className="text-[#AAB6D3]">Verified Evidence Projects</label>
                <span className="font-mono font-bold text-white">{projects}</span>
              </div>
              <input
                id="rp-proj"
                type="range"
                min={0}
                max={5}
                value={projects}
                onChange={(e) => setProjects(parseInt(e.target.value, 10))}
                className="mt-2 w-full accent-[#24D8FF] cursor-pointer"
              />
            </div>

            <div className="flex gap-2.5 pt-2">
              <Button className="flex-1" onClick={() => setRuns((r) => r + 1)}>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                Compute Passport
              </Button>
              <Button
                variant="secondary"
                aria-label="Reset readiness inputs"
                onClick={() => {
                  setCgpa(8.2);
                  setDsa(74);
                  setCore(68);
                  setProjects(3);
                  setRuns((r) => r + 1);
                }}
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </GlassCard>

        <div className="space-y-6 lg:col-span-7">
          <GlassCard className="p-6" accent="violet">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A855F7]">
              Readiness Passport Index
            </p>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="text-5xl font-extrabold text-white">
                {result.passportScore}
              </span>
              <span className="text-lg font-semibold text-[#24D8FF]">/ 100</span>
            </div>
            <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#24D8FF] via-[#258BFF] to-[#A855F7] transition-all duration-300"
                style={{ width: `${result.passportScore}%` }}
              />
            </div>
          </GlassCard>

          <GlassCard className="p-6" accent="blue" tilt={false}>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#24D8FF]">
              <Building2 className="h-4 w-4" aria-hidden="true" />
              <span>Real-Time Company Eligibility</span>
            </div>
            <div className="mt-4 space-y-2.5">
              {result.companies.map((c) => (
                <div
                  key={c.name}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-[#05091F]/80 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-bold text-white">{c.name}</p>
                    <p className="text-xs text-[#AAB6D3]">
                      {c.role} · {c.ctc} (Min {c.minCgpa} CGPA)
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-sm font-bold text-[#24D8FF]">
                      {c.match}% match
                    </p>
                    <p className="text-[11px] text-[#AAB6D3]">
                      {c.eligible ? "Eligible" : "Needs Prep / CGPA"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </FeatureDemoShell>
  );
}
