"use client";

import React, { useMemo, useState } from "react";
import {
  Award,
  BellRing,
  CheckCircle2,
  Code2,
  FileCheck2,
  GitBranch,
  Plus,
  Route,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

/* -------------------------------------------------------------------------- */
/* 1. Preparation Roadmap Generator Demo                                      */
/* -------------------------------------------------------------------------- */
const ROADMAP_BLUEPRINTS: Record<
  string,
  { company: string; sprints: { phase: string; tasks: string[] }[] }
> = {
  cloudscale: {
    company: "CloudScale Systems (SDE I)",
    sprints: [
      {
        phase: "Days 1–4 · Core DSA & Trees",
        tasks: [
          "Solve 8 Binary Tree & LCA variations from Memory Bank",
          "Complete Sliding Window & Prefix Sum timed set (45m)",
        ],
      },
      {
        phase: "Days 5–9 · API & Caching Design",
        tasks: [
          "Implement thread-safe LRU Cache & Rate Limiter",
          "Review REST p99 latency & Redis eviction trade-offs",
        ],
      },
      {
        phase: "Days 10–14 · Mock & Evidence Polish",
        tasks: [
          "Book 1:1 Peer Skill Exchange mock on Distributed Cache",
          "Export 2 architecture cards from Evidence Builder",
        ],
      },
    ],
  },
  novadata: {
    company: "NovaData AI (Data & ML Platform)",
    sprints: [
      {
        phase: "Days 1–4 · SQL & Python ETL",
        tasks: [
          "Practice 6 PostgreSQL window-function retention queries",
          "Optimize streaming JSONL parser under memory caps",
        ],
      },
      {
        phase: "Days 5–9 · Feature Store & RAG",
        tasks: [
          "Design point-in-time feature store schema",
          "Benchmark BM25 + vector hybrid retrieval latency",
        ],
      },
      {
        phase: "Days 10–14 · Case Study & Eval",
        tasks: [
          "Prepare retrieval eval metrics & hallucination guardrails",
          "Run timed SQL + Python OA simulation",
        ],
      },
    ],
  },
  finedge: {
    company: "FinEdge Labs (Backend FinTech)",
    sprints: [
      {
        phase: "Days 1–4 · Graphs & Concurrency",
        tasks: [
          "Solve cycle detection & K-way merge stream problems",
          "Implement token bucket limiter with mutex/atomics",
        ],
      },
      {
        phase: "Days 5–9 · ACID & Idempotency",
        tasks: [
          "Master Serializable vs Repeatable Read anomalies",
          "Design idempotent payment ledger with row locks",
        ],
      },
      {
        phase: "Days 10–14 · Mock & Final Drill",
        tasks: [
          "Complete 2 FinTech concurrency mocks with senior mentor",
          "Verify CGPA & backlog status in Readiness Passport",
        ],
      },
    ],
  },
};

export function RoadmapGeneratorDemo() {
  const [target, setTarget] = useState<"cloudscale" | "novadata" | "finedge">(
    "cloudscale"
  );
  const [duration, setDuration] = useState<"2w" | "4w" | "8w">("2w");
  const [completed, setCompleted] = useState<Record<string, boolean>>({
    "Solve 8 Binary Tree & LCA variations from Memory Bank": true,
  });

  const blueprint = ROADMAP_BLUEPRINTS[target];
  const allTasks = blueprint.sprints.flatMap((s) => s.tasks);
  const doneCount = allTasks.filter((t) => completed[t]).length;
  const progress = Math.round((doneCount / allTasks.length) * 100);
  const projectedBoost = Math.round((doneCount / allTasks.length) * 14);

  const toggleTask = (task: string) => {
    setCompleted((prev) => ({ ...prev, [task]: !prev[task] }));
  };

  return (
    <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
      <GlassCard className="p-6 lg:col-span-4" accent="cyan">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#24D8FF]">
          <Route className="h-4 w-4" aria-hidden="true" />
          <span>Roadmap Parameters</span>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <span className="block text-xs text-[#AAB6D3]">Target Company</span>
            <div className="mt-2 space-y-2">
              {(
                [
                  { id: "cloudscale", label: "CloudScale Systems" },
                  { id: "novadata", label: "NovaData AI" },
                  { id: "finedge", label: "FinEdge Labs" },
                ] as const
              ).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setTarget(c.id)}
                  className={`w-full rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                    target === c.id
                      ? "border-[#24D8FF] bg-[#24D8FF]/15 text-white"
                      : "border-white/10 bg-[#05091F]/70 text-[#AAB6D3] hover:text-white"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-xs text-[#AAB6D3]">Sprint Horizon</span>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(
                [
                  { id: "2w", label: "2 Weeks" },
                  { id: "4w", label: "4 Weeks" },
                  { id: "8w", label: "8 Weeks" },
                ] as const
              ).map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDuration(d.id)}
                  className={`rounded-xl border px-2 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    duration === d.id
                      ? "border-[#8855FF] bg-[#8855FF]/20 text-white"
                      : "border-white/10 bg-[#05091F]/70 text-[#AAB6D3] hover:text-white"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#05091F]/80 p-4">
            <p className="text-xs text-[#AAB6D3]">Sprint Completion</p>
            <p className="mt-1 text-2xl font-extrabold text-white">
              {progress}%{" "}
              <span className="text-xs font-semibold text-[#24D8FF]">
                (+{projectedBoost} Readiness pts)
              </span>
            </p>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#24D8FF] to-[#8855FF] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="space-y-4 lg:col-span-8">
        <GlassCard className="p-6" accent="blue" tilt={false}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-white">
              {blueprint.company} · {duration.toUpperCase()} Adaptive Sprint
            </h2>
            <span className="rounded-full border border-[#24D8FF]/35 bg-[#24D8FF]/10 px-3 py-1 text-[11px] font-semibold text-[#24D8FF]">
              Click tasks to simulate progress
            </span>
          </div>

          <div className="mt-5 space-y-4">
            {blueprint.sprints.map((sprint) => (
              <div
                key={sprint.phase}
                className="rounded-2xl border border-white/10 bg-[#05091F]/70 p-4"
              >
                <p className="text-xs font-bold text-[#24D8FF]">{sprint.phase}</p>
                <div className="mt-3 space-y-2">
                  {sprint.tasks.map((task) => {
                    const isDone = Boolean(completed[task]);
                    return (
                      <button
                        key={task}
                        type="button"
                        onClick={() => toggleTask(task)}
                        className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                          isDone
                            ? "border-[#24D8FF]/50 bg-[#24D8FF]/10 text-white"
                            : "border-white/10 bg-[#0A1230]/60 text-[#AAB6D3] hover:text-white"
                        }`}
                      >
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${
                            isDone ? "text-[#24D8FF]" : "text-white/25"
                          }`}
                          aria-hidden="true"
                        />
                        <span className={isDone ? "line-through opacity-85" : ""}>
                          {task}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Peer Skill Exchange & Reputation Demo                                   */
/* -------------------------------------------------------------------------- */
const STUDY_PODS = [
  {
    id: "pod-sysdesign",
    title: "System Design & Caching Pod",
    mentor: "Rohan K. (Placed @ CloudScale)",
    schedule: "Tue & Thu · 7:00 PM",
    seats: "14 / 18 joined",
    tag: "System Design",
  },
  {
    id: "pod-dp",
    title: "Graph & Dynamic Programming Sprint",
    mentor: "Meera N. (QuantPulse Finalist)",
    schedule: "Mon & Wed · 8:30 PM",
    seats: "22 / 25 joined",
    tag: "DSA",
  },
  {
    id: "pod-sql",
    title: "SQL Window Functions & ETL Lab",
    mentor: "Ananya M. (Placed @ NovaData)",
    schedule: "Sat · 11:00 AM",
    seats: "11 / 15 joined",
    tag: "Data / AI",
  },
];

export function PeerExchangeDemo() {
  const [joinedPods, setJoinedPods] = useState<Record<string, boolean>>({});
  const [reputation, setReputation] = useState(340);

  const toggleJoin = (id: string) => {
    setJoinedPods((prev) => {
      const next = !prev[id];
      setReputation((r) => (next ? r + 25 : r - 25));
      return { ...prev, [id]: next };
    });
  };

  return (
    <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {STUDY_PODS.map((pod) => {
            const joined = Boolean(joinedPods[pod.id]);
            return (
              <GlassCard key={pod.id} accent="cyan" className="p-5">
                <div>
                  <span className="rounded-full border border-[#24D8FF]/35 bg-[#24D8FF]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#24D8FF]">
                    {pod.tag}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-white">
                    {pod.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#AAB6D3]">{pod.mentor}</p>
                  <p className="mt-2 text-[11px] text-white/80">
                    {pod.schedule} · {pod.seats}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant={joined ? "secondary" : "primary"}
                  className="mt-4 w-full"
                  onClick={() => toggleJoin(pod.id)}
                >
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  {joined ? "Joined Pod (+25 Rep)" : "Join Pod & Book Mock"}
                </Button>
              </GlassCard>
            );
          })}
        </div>
      </div>

      <GlassCard className="p-6 lg:col-span-4" accent="violet">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A855F7]">
          <Award className="h-4 w-4" aria-hidden="true" />
          <span>Contribution &amp; Reputation</span>
        </div>
        <p className="mt-3 text-3xl font-extrabold text-white">
          {reputation}{" "}
          <span className="text-xs font-semibold text-[#24D8FF]">pts</span>
        </p>
        <p className="mt-1 text-xs text-[#AAB6D3]">
          Earn points by joining pods, hosting 1:1 mocks, and verifying Memory
          Bank logs.
        </p>

        <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4 text-xs">
          {[
            { name: "Rohan K. (CSE)", pts: "1,240 pts · Gold Mentor" },
            { name: "Ananya M. (AI-DS)", pts: "1,085 pts · SQL Lead" },
            { name: "You (Demo Session)", pts: `${reputation} pts · Active Peer` },
          ].map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#05091F]/70 px-3 py-2"
            >
              <span className="font-semibold text-white">{row.name}</span>
              <span className="font-mono text-[11px] text-[#24D8FF]">
                {row.pts}
              </span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Placement Evidence Builder Demo                                         */
/* -------------------------------------------------------------------------- */
interface EvidenceItem {
  id: string;
  title: string;
  stack: string;
  impact: string;
  verified: boolean;
}

const INITIAL_EVIDENCE: EvidenceItem[] = [
  {
    id: "ev-1",
    title: "Distributed Rate Limiter in Go & Redis",
    stack: "Go · Redis · Docker",
    impact: "Handles 18k req/s with <2ms p99 overhead",
    verified: true,
  },
  {
    id: "ev-2",
    title: "Campus RAG Search & Eval Pipeline",
    stack: "Python · PostgreSQL · pgvector",
    impact: "Improved retrieval precision@5 by 27% on 4k docs",
    verified: true,
  },
];

export function EvidenceBuilderDemo() {
  const [items, setItems] = useState<EvidenceItem[]>(INITIAL_EVIDENCE);
  const [title, setTitle] = useState("");
  const [stack, setStack] = useState("");
  const [impact, setImpact] = useState("");

  const addEvidence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setItems((prev) => [
      {
        id: `ev-${Date.now()}`,
        title: title.trim(),
        stack: stack.trim() || "TypeScript · Next.js",
        impact: impact.trim() || "Verified live deployment & architecture notes",
        verified: true,
      },
      ...prev,
    ]);
    setTitle("");
    setStack("");
    setImpact("");
  };

  return (
    <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
      <GlassCard className="p-6 lg:col-span-5" accent="blue">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#24D8FF]">
          <FileCheck2 className="h-4 w-4" aria-hidden="true" />
          <span>Add Verifiable Proof</span>
        </div>
        <form onSubmit={addEvidence} className="mt-4 space-y-3">
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Project or Artifact Title"
            className="w-full rounded-xl border border-white/15 bg-[#05091F]/80 px-3.5 py-2.5 text-xs text-white placeholder:text-[#AAB6D3]/60 focus:border-[#24D8FF] focus:outline-none"
          />
          <input
            type="text"
            value={stack}
            onChange={(e) => setStack(e.target.value)}
            placeholder="Tech Stack (e.g. React · FastAPI · Postgres)"
            className="w-full rounded-xl border border-white/15 bg-[#05091F]/80 px-3.5 py-2.5 text-xs text-white placeholder:text-[#AAB6D3]/60 focus:border-[#24D8FF] focus:outline-none"
          />
          <input
            type="text"
            value={impact}
            onChange={(e) => setImpact(e.target.value)}
            placeholder="Measurable Impact (e.g. Reduced API latency 40%)"
            className="w-full rounded-xl border border-white/15 bg-[#05091F]/80 px-3.5 py-2.5 text-xs text-white placeholder:text-[#AAB6D3]/60 focus:border-[#24D8FF] focus:outline-none"
          />
          <Button type="submit" className="w-full">
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add to Evidence Portfolio
          </Button>
        </form>
      </GlassCard>

      <div className="space-y-4 lg:col-span-7">
        <GlassCard className="p-6" accent="cyan" tilt={false}>
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white">
              Recruiter-Ready Evidence Cards ({items.length})
            </h2>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#24D8FF]">
              <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub + Architecture Linked
            </span>
          </div>

          <div className="mt-4 space-y-3">
            {items.map((ev) => (
              <div
                key={ev.id}
                className="rounded-2xl border border-white/10 bg-[#05091F]/80 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Code2 className="h-4 w-4 text-[#24D8FF]" aria-hidden="true" />
                    <h3 className="text-sm font-bold text-white">{ev.title}</h3>
                  </div>
                  <span className="rounded-full border border-[#24D8FF]/35 bg-[#24D8FF]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#24D8FF]">
                    Verified Proof
                  </span>
                </div>
                <p className="mt-1 font-mono text-[11px] text-[#A855F7]">
                  {ev.stack}
                </p>
                <p className="mt-2 text-xs text-[#AAB6D3]">{ev.impact}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Interview Pattern Evolution & Smart Alerts Demo                         */
/* -------------------------------------------------------------------------- */
export function PatternAlertsDemo() {
  const [year, setYear] = useState<"2024" | "2025" | "2026">("2026");
  const [alertsEnabled, setAlertsEnabled] = useState({
    cgpaMatch: true,
    oaDeadline: true,
    patternShift: true,
  });
  const [simulatedAlert, setSimulatedAlert] = useState<string | null>(null);

  const weights = useMemo(() => {
    const data = {
      "2024": [
        { label: "Standard DSA", pct: 68 },
        { label: "Live Debugging & APIs", pct: 14 },
        { label: "System / DB Design", pct: 18 },
      ],
      "2025": [
        { label: "Standard DSA", pct: 54 },
        { label: "Live Debugging & APIs", pct: 24 },
        { label: "System / DB Design", pct: 22 },
      ],
      "2026": [
        { label: "Standard DSA", pct: 42 },
        { label: "Live Debugging & APIs", pct: 32 },
        { label: "System / DB Design", pct: 26 },
      ],
    };
    return data[year];
  }, [year]);

  return (
    <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
      <GlassCard className="p-6 lg:col-span-6" accent="violet" tilt={false}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A855F7]">
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
            <span>Interview Pattern Evolution</span>
          </div>
          <div className="inline-flex rounded-xl border border-white/15 bg-[#05091F]/80 p-1">
            {(["2024", "2025", "2026"] as const).map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => setYear(y)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                  year === y
                    ? "bg-[#8855FF] text-white"
                    : "text-[#AAB6D3] hover:text-white"
                }`}
              >
                {y}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-4">
          {weights.map((w) => (
            <div key={w.label}>
              <div className="flex justify-between text-xs">
                <span className="font-medium text-white">{w.label}</span>
                <span className="font-mono font-bold text-[#24D8FF]">
                  {w.pct}%
                </span>
              </div>
              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#258BFF] via-[#24D8FF] to-[#A855F7] transition-all duration-300"
                  style={{ width: `${w.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="p-6 lg:col-span-6" accent="cyan">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#24D8FF]">
            <BellRing className="h-4 w-4" aria-hidden="true" />
            <span>Smart Placement Alerts</span>
          </div>
          <Button
            size="sm"
            onClick={() =>
              setSimulatedAlert(
                "CloudScale Systems (18.5 LPA) opened OA slot booking — Your CGPA & SDE Readiness (84/100) match."
              )
            }
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Trigger Sample Alert
          </Button>
        </div>

        <div className="mt-5 space-y-2.5">
          {(
            [
              { key: "cgpaMatch", label: "Auto-notify when CGPA & branch match a new drive" },
              { key: "oaDeadline", label: "24-hour OA & shortlist slot reminders" },
              { key: "patternShift", label: "Alert when target Company DNA round weights change" },
            ] as const
          ).map((rule) => (
            <label
              key={rule.key}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#05091F]/70 px-3.5 py-2.5 text-xs text-white cursor-pointer"
            >
              <span>{rule.label}</span>
              <input
                type="checkbox"
                checked={alertsEnabled[rule.key]}
                onChange={(e) =>
                  setAlertsEnabled((prev) => ({
                    ...prev,
                    [rule.key]: e.target.checked,
                  }))
                }
                className="h-4 w-4 accent-[#24D8FF]"
              />
            </label>
          ))}
        </div>

        {simulatedAlert && (
          <div
            role="status"
            className="mt-4 rounded-xl border border-[#24D8FF]/45 bg-[#24D8FF]/10 p-3.5 text-xs text-white"
          >
            <span className="font-bold text-[#24D8FF]">[Demo Alert] </span>
            {simulatedAlert}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
