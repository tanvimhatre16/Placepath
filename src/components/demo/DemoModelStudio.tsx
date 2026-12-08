"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  BookOpen,
  Building2,
  CheckCircle2,
  Cpu,
  FileCheck2,
  LineChart,
  Play,
  RefreshCw,
  Route,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { PlacePathLogo } from "@/components/ui/PlacePathLogo";
import {
  EvidenceBuilderDemo,
  PatternAlertsDemo,
  PeerExchangeDemo,
  RoadmapGeneratorDemo,
} from "./FeatureDemoTabs";

type DemoRole =
  | "student"
  | "roadmap"
  | "peer"
  | "evidence"
  | "patterns"
  | "coordinator"
  | "leadership";
type TargetTrack = "sde" | "data" | "fintech";

const MODULE_TO_TAB: Record<string, DemoRole> = {
  "placement-readiness-passport": "student",
  "company-dna-profile": "student",
  "preparation-roadmap-generator": "roadmap",
  "pathai-assistant": "roadmap",
  "peer-skill-exchange": "peer",
  "contribution-reputation": "peer",
  "placement-evidence-builder": "evidence",
  "interview-pattern-evolution": "patterns",
  "smart-placement-alerts": "patterns",
  "coordinator-hub": "coordinator",
  "interview-experience-verification": "coordinator",
  "placement-intelligence-dashboard": "leadership",
};

interface DriveCandidate {
  id: string;
  company: string;
  role: string;
  packageLpa: string;
  minCgpa: number;
  minDsa: number;
  minCore: number;
  track: TargetTrack;
  rounds: string[];
  focusTip: string;
}

const DEMO_DRIVES: DriveCandidate[] = [
  {
    id: "cloudscale",
    company: "CloudScale Systems",
    role: "Software Engineer I",
    packageLpa: "18.5 LPA",
    minCgpa: 7.8,
    minDsa: 70,
    minCore: 65,
    track: "sde",
    rounds: ["OA: 2 Medium DSA + 10 CS MCQs", "Tech 1: Trees & API Design", "Tech 2: Distributed Cache Debug"],
    focusTip: "Focus on Sliding Window, Graphs, and REST latency trade-offs.",
  },
  {
    id: "novadata",
    company: "NovaData AI",
    role: "ML & Data Platform Engineer",
    packageLpa: "21.0 LPA",
    minCgpa: 8.0,
    minDsa: 68,
    minCore: 72,
    track: "data",
    rounds: ["OA: SQL + Python Data Pipelines", "Tech 1: Feature Store & Vector Search", "Hiring Manager: Case Study"],
    focusTip: "Review SQL window functions, indexing, and model evaluation metrics.",
  },
  {
    id: "finedge",
    company: "FinEdge Labs",
    role: "Backend FinTech Associate",
    packageLpa: "16.0 LPA",
    minCgpa: 7.5,
    minDsa: 65,
    minCore: 70,
    track: "fintech",
    rounds: ["OA: 2 DSA + Concurrency MCQs", "Tech 1: ACID Transactions & Locks", "Tech 2: Ledger System Design"],
    focusTip: "Prioritize DBMS isolation levels, idempotency keys, and concurrency.",
  },
  {
    id: "nexora",
    company: "Nexora Cloud",
    role: "Full-Stack Product Engineer",
    packageLpa: "14.2 LPA",
    minCgpa: 7.0,
    minDsa: 58,
    minCore: 55,
    track: "sde",
    rounds: ["OA: React State + 1 Array DSA", "Tech 1: Live Component Refactor", "Culture & Evidence Review"],
    focusTip: "Bring 2 deployed projects into your Placement Evidence portfolio.",
  },
  {
    id: "quantpulse",
    company: "QuantPulse Analytics",
    role: "Quantitative Analyst Intern",
    packageLpa: "24.0 LPA",
    minCgpa: 8.4,
    minDsa: 80,
    minCore: 78,
    track: "fintech",
    rounds: ["OA: Probability + Dynamic Programming", "Tech 1: Stochastic & Graph DP", "Partner Round"],
    focusTip: "Drill expected-value puzzles and 2D Dynamic Programming.",
  },
  {
    id: "vectormind",
    company: "VectorMind Labs",
    role: "Applied AI Engineer",
    packageLpa: "19.5 LPA",
    minCgpa: 7.6,
    minDsa: 64,
    minCore: 68,
    track: "data",
    rounds: ["OA: Python + RAG Architecture", "Tech 1: Eval Harness & Latency", "System Deep-Dive"],
    focusTip: "Highlight retrieval evaluation, chunking, and streaming APIs.",
  },
];

const COORDINATOR_DRIVES = [
  { id: "d1", company: "CloudScale Systems", dept: "CSE / IT", eligible: 184, shortlisted: 42, status: "Shortlisting" },
  { id: "d2", company: "FinEdge Labs", dept: "CSE / ECE / FinTech", eligible: 230, shortlisted: 68, status: "Active" },
  { id: "d3", company: "NovaData AI", dept: "CSE / AI-DS", eligible: 112, shortlisted: 29, status: "Active" },
  { id: "d4", company: "Nexora Cloud", dept: "All Engineering", eligible: 310, shortlisted: 95, status: "Completed" },
];

export function DemoModelStudio() {
  const searchParams = useSearchParams();
  const [role, setRole] = useState<DemoRole>(() => {
    const modParam = searchParams.get("module");
    return modParam && MODULE_TO_TAB[modParam]
      ? MODULE_TO_TAB[modParam]
      : "student";
  });

  // Student simulator state
  const [cgpa, setCgpa] = useState(8.2);
  const [track, setTrack] = useState<TargetTrack>("sde");
  const [dsaScore, setDsaScore] = useState(74);
  const [coreScore, setCoreScore] = useState(68);
  const [runCount, setRunCount] = useState(1);
  const [selectedDriveId, setSelectedDriveId] = useState<string>("cloudscale");

  // Coordinator simulator state
  const [syncCompleted, setSyncCompleted] = useState(false);

  // Leadership simulator state
  const [selectedDept, setSelectedDept] = useState<"all" | "cse" | "ece" | "aids">("all");

  const modelOutput = useMemo(() => {
    const cgpaNorm = Math.min(100, Math.max(0, ((cgpa - 5) / 5) * 100));
    const readinessIndex = Math.round(cgpaNorm * 0.28 + dsaScore * 0.4 + coreScore * 0.32);

    const scoredDrives = DEMO_DRIVES.map((drive) => {
      const meetsCgpa = cgpa >= drive.minCgpa;
      const dsaGap = Math.max(0, drive.minDsa - dsaScore);
      const coreGap = Math.max(0, drive.minCore - coreScore);
      const trackBonus = drive.track === track ? 12 : 0;
      const rawMatch =
        90 -
        dsaGap * 0.9 -
        coreGap * 0.8 -
        (meetsCgpa ? 0 : (drive.minCgpa - cgpa) * 28) +
        trackBonus;
      const matchPercent = Math.min(98, Math.max(24, Math.round(rawMatch)));
      const eligible = meetsCgpa && dsaGap <= 8 && coreGap <= 8;

      return { ...drive, matchPercent, eligible, meetsCgpa };
    }).sort((a, b) => b.matchPercent - a.matchPercent);

    const eligibleCount = scoredDrives.filter((d) => d.eligible).length;
    const weakestArea =
      dsaScore < coreScore
        ? "DSA & Timed Problem Solving"
        : coreScore < 75
          ? "System Design & Core CS (OS / DBMS)"
          : "Mock Interview Polish & Evidence";

    return {
      readinessIndex,
      scoredDrives,
      eligibleCount,
      weakestArea,
    };
  }, [cgpa, dsaScore, coreScore, track]);

  const activeDrive =
    modelOutput.scoredDrives.find((d) => d.id === selectedDriveId) ??
    modelOutput.scoredDrives[0];

  const deptMetrics = useMemo(() => {
    const map = {
      all: { placed: "86%", avgCtc: "14.8 LPA", activeOffers: "412", readiness: "84 / 100" },
      cse: { placed: "93%", avgCtc: "17.4 LPA", activeOffers: "198", readiness: "89 / 100" },
      aids: { placed: "90%", avgCtc: "16.9 LPA", activeOffers: "114", readiness: "87 / 100" },
      ece: { placed: "78%", avgCtc: "11.6 LPA", activeOffers: "100", readiness: "76 / 100" },
    };
    return map[selectedDept];
  }, [selectedDept]);

  return (
    <div className="cosmic-grid-bg min-h-screen text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#05091F]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#AAB6D3] transition-colors hover:border-[#24D8FF]/50 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to PlacePath</span>
            </Link>
            <PlacePathLogo className="hidden sm:inline-flex" />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#24D8FF]/35 bg-[#24D8FF]/10 px-3 py-1 text-xs font-semibold text-[#24D8FF]">
            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive Demo Model · Synthetic Data</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Title + Role Switcher */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#24D8FF]">
              PlacePath Live Sandbox
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Run the PlacePath Demo Model
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#AAB6D3] sm:text-base">
              Adjust student profile parameters, simulate campus eligibility sync,
              or inspect institutional analytics using deterministic synthetic
              data—no login or backend required.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Demo model feature"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-white/15 bg-[#0A1230]/80 p-1.5"
          >
            {(
              [
                { id: "student", label: "Readiness & DNA", icon: Target },
                { id: "roadmap", label: "Roadmap Gen", icon: Route },
                { id: "peer", label: "Peer Exchange", icon: Users },
                { id: "evidence", label: "Evidence", icon: FileCheck2 },
                { id: "patterns", label: "Patterns & Alerts", icon: TrendingUp },
                { id: "coordinator", label: "Coordinator", icon: BadgeCheck },
                { id: "leadership", label: "Leadership", icon: LineChart },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = role === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setRole(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? "bg-gradient-to-r from-[#258BFF] to-[#8855FF] text-white shadow-[0_0_20px_-6px_rgba(37,139,255,0.75)]"
                      : "text-[#AAB6D3] hover:text-white"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
            <Link
              href="/memory-bank"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#24D8FF]/30 bg-[#24D8FF]/10 px-3 py-2 text-xs font-semibold text-[#24D8FF] transition-colors hover:bg-[#24D8FF]/20"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Memory Bank</span>
            </Link>
          </div>
        </div>

        {/* STUDENT DEMO MODEL */}
        {role === "student" && (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Controls */}
            <GlassCard className="p-6 lg:col-span-4" accent="cyan">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-white">
                  Profile Inputs
                </h2>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-[#24D8FF]">
                  Run #{runCount}
                </span>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <div className="flex justify-between text-xs">
                    <label htmlFor="cgpa-slider" className="text-[#AAB6D3]">
                      Current CGPA
                    </label>
                    <span className="font-mono font-bold text-[#24D8FF]">
                      {cgpa.toFixed(1)}
                    </span>
                  </div>
                  <input
                    id="cgpa-slider"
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
                    <label htmlFor="dsa-slider" className="text-[#AAB6D3]">
                      DSA &amp; Coding Readiness
                    </label>
                    <span className="font-mono font-bold text-[#258BFF]">
                      {dsaScore}%
                    </span>
                  </div>
                  <input
                    id="dsa-slider"
                    type="range"
                    min={30}
                    max={98}
                    step={1}
                    value={dsaScore}
                    onChange={(e) => setDsaScore(parseInt(e.target.value, 10))}
                    className="mt-2 w-full accent-[#258BFF] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs">
                    <label htmlFor="core-slider" className="text-[#AAB6D3]">
                      System Design &amp; Core CS
                    </label>
                    <span className="font-mono font-bold text-[#A855F7]">
                      {coreScore}%
                    </span>
                  </div>
                  <input
                    id="core-slider"
                    type="range"
                    min={30}
                    max={98}
                    step={1}
                    value={coreScore}
                    onChange={(e) => setCoreScore(parseInt(e.target.value, 10))}
                    className="mt-2 w-full accent-[#A855F7] cursor-pointer"
                  />
                </div>

                <div>
                  <span className="block text-xs text-[#AAB6D3]">
                    Target Role Track
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: "sde", label: "SDE" },
                        { id: "data", label: "Data / AI" },
                        { id: "fintech", label: "FinTech" },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTrack(t.id)}
                        className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          track === t.id
                            ? "border-[#24D8FF] bg-[#24D8FF]/15 text-white"
                            : "border-white/10 bg-[#05091F]/60 text-[#AAB6D3] hover:text-white"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2.5 pt-2">
                  <Button
                    className="flex-1"
                    onClick={() => setRunCount((c) => c + 1)}
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    Re-run Model
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setCgpa(8.2);
                      setDsaScore(74);
                      setCoreScore(68);
                      setTrack("sde");
                      setRunCount((c) => c + 1);
                    }}
                    aria-label="Reset demo inputs"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </GlassCard>

            {/* Right Computed Outputs */}
            <div className="space-y-6 lg:col-span-8">
              {/* Top KPI Strip */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <GlassCard className="p-4" accent="cyan">
                  <p className="text-xs text-[#AAB6D3]">
                    Readiness Passport Score
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-white">
                    {modelOutput.readinessIndex}
                    <span className="text-sm font-medium text-[#24D8FF]">
                      /100
                    </span>
                  </p>
                  <p className="mt-1 text-[11px] text-[#24D8FF]">
                    Live weighted model output
                  </p>
                </GlassCard>

                <GlassCard className="p-4" accent="blue">
                  <p className="text-xs text-[#AAB6D3]">
                    Matched Campus Drives
                  </p>
                  <p className="mt-1 text-3xl font-extrabold text-white">
                    {modelOutput.eligibleCount}
                    <span className="text-sm font-medium text-[#AAB6D3]">
                      {" "}
                      / {DEMO_DRIVES.length}
                    </span>
                  </p>
                  <p className="mt-1 text-[11px] text-[#258BFF]">
                    Based on CGPA &amp; skill cutoffs
                  </p>
                </GlassCard>

                <GlassCard className="p-4" accent="violet">
                  <p className="text-xs text-[#AAB6D3]">Highest-Impact Gap</p>
                  <p className="mt-1.5 text-sm font-bold text-white">
                    {modelOutput.weakestArea}
                  </p>
                  <p className="mt-1 text-[11px] text-[#A855F7]">
                    Prioritized in 2-week sprint
                  </p>
                </GlassCard>
              </div>

              {/* Company DNA Match List + Round Inspector */}
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <GlassCard className="p-5" accent="blue" tilt={false}>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#24D8FF]">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                    <span>Company DNA Match Ranking</span>
                  </div>
                  <div className="mt-4 space-y-2.5">
                    {modelOutput.scoredDrives.map((d) => {
                      const selected = activeDrive.id === d.id;
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => setSelectedDriveId(d.id)}
                          className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                            selected
                              ? "border-[#24D8FF] bg-[#258BFF]/15"
                              : "border-white/10 bg-[#05091F]/70 hover:border-white/25"
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-white">
                              {d.company}
                            </p>
                            <p className="truncate text-[11px] text-[#AAB6D3]">
                              {d.role} · {d.packageLpa}
                            </p>
                          </div>
                          <div className="ml-3 shrink-0 text-right">
                            <span
                              className={`font-mono text-sm font-bold ${
                                d.eligible ? "text-[#24D8FF]" : "text-[#AAB6D3]"
                              }`}
                            >
                              {d.matchPercent}%
                            </span>
                            <p className="text-[10px] text-[#AAB6D3]">
                              {d.eligible ? "Eligible" : `Min ${d.minCgpa}`}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </GlassCard>

                <GlassCard className="p-5" accent="violet">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A855F7]">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Interview Memory Bank · {activeDrive.company}</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {activeDrive.role} ({activeDrive.packageLpa})
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {activeDrive.rounds.map((r) => (
                      <li
                        key={r}
                        className="flex items-start gap-2 rounded-xl border border-white/10 bg-[#05091F]/70 p-2.5 text-xs text-white"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#24D8FF]"
                          aria-hidden="true"
                        />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 rounded-xl border border-[#24D8FF]/25 bg-[#24D8FF]/10 p-3">
                    <p className="text-[11px] font-semibold text-[#24D8FF]">
                      PathAI Sprint Recommendation
                    </p>
                    <p className="mt-1 text-xs text-white">
                      {activeDrive.focusTip}
                    </p>
                  </div>
                </GlassCard>
              </div>
            </div>
          </div>
        )}

        {/* FEATURE DEMO TABS */}
        {role === "roadmap" && <RoadmapGeneratorDemo />}
        {role === "peer" && <PeerExchangeDemo />}
        {role === "evidence" && <EvidenceBuilderDemo />}
        {role === "patterns" && <PatternAlertsDemo />}

        {/* COORDINATOR DEMO MODEL */}
        {role === "coordinator" && (
          <div className="mt-8 space-y-6">
            <GlassCard className="p-6" accent="blue" tilt={false}>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    Campus Drive &amp; Eligibility Verification Queue
                  </h2>
                  <p className="mt-1 text-xs text-[#AAB6D3]">
                    Simulate instant batch-wide CGPA, backlog, and skill-tag
                    verification across active recruiters.
                  </p>
                </div>
                <Button onClick={() => setSyncCompleted(true)}>
                  <BadgeCheck className="h-4 w-4" aria-hidden="true" />
                  {syncCompleted
                    ? "836 Profiles Verified"
                    : "Simulate Eligibility Sync"}
                </Button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                {COORDINATOR_DRIVES.map((drive) => (
                  <div
                    key={drive.id}
                    className="rounded-2xl border border-white/10 bg-[#05091F]/80 p-4"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-white">
                        {drive.company}
                      </p>
                      <span className="rounded-full border border-[#24D8FF]/35 bg-[#24D8FF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#24D8FF]">
                        {syncCompleted ? "Verified" : drive.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#AAB6D3]">{drive.dept}</p>
                    <div className="mt-3 flex gap-6 text-xs">
                      <span>
                        Eligible:{" "}
                        <strong className="text-white">{drive.eligible}</strong>
                      </span>
                      <span>
                        Shortlisted:{" "}
                        <strong className="text-[#24D8FF]">
                          {drive.shortlisted}
                        </strong>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        )}

        {/* LEADERSHIP DEMO MODEL */}
        {role === "leadership" && (
          <div className="mt-8 space-y-6">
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
                  onClick={() => setSelectedDept(d.id)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    selectedDept === d.id
                      ? "border-[#24D8FF] bg-[#24D8FF]/15 text-white"
                      : "border-white/15 bg-white/5 text-[#AAB6D3] hover:text-white"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <GlassCard className="p-5" accent="cyan">
                <p className="text-xs text-[#AAB6D3]">Placement Rate</p>
                <p className="mt-2 text-3xl font-extrabold text-white">
                  {deptMetrics.placed}
                </p>
              </GlassCard>
              <GlassCard className="p-5" accent="blue">
                <p className="text-xs text-[#AAB6D3]">Median / Avg CTC</p>
                <p className="mt-2 text-3xl font-extrabold text-[#24D8FF]">
                  {deptMetrics.avgCtc}
                </p>
              </GlassCard>
              <GlassCard className="p-5" accent="violet">
                <p className="text-xs text-[#AAB6D3]">Active Verified Offers</p>
                <p className="mt-2 text-3xl font-extrabold text-white">
                  {deptMetrics.activeOffers}
                </p>
              </GlassCard>
              <GlassCard className="p-5" accent="cyan">
                <p className="text-xs text-[#AAB6D3]">Cohort Readiness Index</p>
                <p className="mt-2 text-3xl font-extrabold text-[#A855F7]">
                  {deptMetrics.readiness}
                </p>
              </GlassCard>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
