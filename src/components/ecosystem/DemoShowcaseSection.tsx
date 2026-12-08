"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, Building2, Play, Sparkles } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";

const SAMPLE_DRIVES = [
  {
    company: "CloudScale Systems",
    role: "Software Engineer I",
    ctc: "18.5 LPA",
    cutoff: "7.8+ CGPA · CSE / IT",
    rounds: "OA (2 DSA + CS) → Trees & API → Distributed Cache",
    accent: "cyan" as const,
  },
  {
    company: "NovaData AI",
    role: "ML & Data Platform Engineer",
    ctc: "21.0 LPA",
    cutoff: "8.0+ CGPA · CSE / AI-DS",
    rounds: "SQL + Python OA → Feature Store → Case Study",
    accent: "violet" as const,
  },
  {
    company: "FinEdge Labs",
    role: "Backend FinTech Associate",
    ctc: "16.0 LPA",
    cutoff: "7.5+ CGPA · All Branches",
    rounds: "DSA + Concurrency OA → ACID & Locks → Ledger Design",
    accent: "blue" as const,
  },
];

const SAMPLE_LOGS = [
  {
    tag: "CloudScale · Tech Round 1",
    question:
      "Design a rate-limited notification dispatcher & solve Lowest Common Ancestor with parent pointers.",
    verifiedBy: "Verified Senior · 2026 Batch",
  },
  {
    tag: "FinEdge · Tech Round 2",
    question:
      "Prevent double-spending under concurrent retries using PostgreSQL row locks & idempotency keys.",
    verifiedBy: "Verified Senior · 2026 Batch",
  },
  {
    tag: "NovaData · OA + Tech 1",
    question:
      "Write a rolling 7-day retention SQL window query and debug embedding chunk overlap latency.",
    verifiedBy: "Verified Senior · 2026 Batch",
  },
];

export function DemoShowcaseSection() {
  return (
    <section
      id="demo-data"
      aria-labelledby="demo-data-heading"
      className="relative py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#1E3A8A]">
              Live Demo Information · Synthetic Campus Dataset
            </p>
            <h2
              id="demo-data-heading"
              className="mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl"
            >
              Sample Campus Drives &amp; Verified Interview Logs
            </h2>
            <p className="mt-3 text-base text-[#1E293B]">
              Explore realistic illustrative placement records powering the
              PlacePath sandbox, or adjust parameters in the interactive model.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/memory-bank"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#24D8FF]/45 bg-[#0A1230]/85 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:border-[#24D8FF] hover:bg-[#258BFF]/20"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#24D8FF]" aria-hidden="true" />
              <span>Explore Memory Bank</span>
            </Link>
            <Link
              href="/demo"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-[#258BFF] to-[#8855FF] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_-6px_rgba(37,139,255,0.75)] transition-all hover:brightness-110"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Interactive Demo Model</span>
            </Link>
          </div>
        </div>

        {/* Sample Upcoming Drives */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {SAMPLE_DRIVES.map((drive) => (
            <GlassCard key={drive.company} accent={drive.accent} className="p-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#24D8FF]">
                    <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {drive.company}
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                    {drive.ctc}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-white">
                  {drive.role}
                </h3>
                <p className="mt-1 text-xs text-[#AAB6D3]">{drive.cutoff}</p>
              </div>

              <div className="mt-4 border-t border-white/10 pt-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#AAB6D3]">
                  Hiring Pattern
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white">
                  {drive.rounds}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Sample Interview Memory Bank Logs */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {SAMPLE_LOGS.map((log) => (
            <GlassCard key={log.tag} accent="blue" className="p-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#A855F7]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{log.tag}</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white">
                  &ldquo;{log.question}&rdquo;
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1.5 text-[11px] text-[#24D8FF]">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>{log.verifiedBy}</span>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
