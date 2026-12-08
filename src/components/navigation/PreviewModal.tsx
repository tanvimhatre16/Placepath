"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { X, CheckCircle2, Sparkles, Play } from "lucide-react";
import { DASHBOARD_PREVIEWS, PLACEPATH_MODULES } from "@/lib/demo-data";
import { Button } from "@/components/ui/Button";

const SAMPLE_MODULE_SNAPSHOTS: Record<
  string,
  { label: string; value: string }[]
> = {
  "interview-memory-bank": [
    { label: "CloudScale OA", value: "2 Medium DSA (Trees, Sliding Window) + 10 CS MCQs" },
    { label: "FinEdge Tech 1", value: "ACID Isolation Levels & Idempotent Payment Ledger" },
  ],
  "placement-readiness-passport": [
    { label: "Sample Score", value: "84 / 100 (SDE Track · 8.2 CGPA)" },
    { label: "Top Gap", value: "Dynamic Programming (54%) → +12% lift potential" },
  ],
  "company-dna-profile": [
    { label: "CloudScale Systems", value: "18.5 LPA · 45% DSA / 35% System Design / 20% CS Core" },
    { label: "NovaData AI", value: "21.0 LPA · 40% SQL+Python / 40% ML Pipelines / 20% Case" },
  ],
  "peer-skill-exchange": [
    { label: "Active Pod", value: "System Design & Caching Pod · 14 members · Tue/Thu 7 PM" },
    { label: "Mentor Match", value: "Placed Senior @ CloudScale (4.9★ helpfulness)" },
  ],
  "interview-pattern-evolution": [
    { label: "2026 Shift", value: "+34% increase in live debugging & API extension rounds" },
    { label: "SQL & Indexing", value: "Appeared in 78% of Data & FinTech OA rounds" },
  ],
};

export type PreviewTarget =
  | { kind: "dashboard"; id: "student" | "coordinator" | "institutional" }
  | { kind: "module"; id: string }
  | null;

interface PreviewModalProps {
  target: PreviewTarget;
  onClose: () => void;
}

export function PreviewModal({ target, onClose }: PreviewModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!target) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [target, onClose]);

  if (!target) return null;

  const dashboard =
    target.kind === "dashboard" ? DASHBOARD_PREVIEWS[target.id] : null;
  const mod =
    target.kind === "module"
      ? PLACEPATH_MODULES.find((m) => m.id === target.id)
      : null;

  if (!dashboard && !mod) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05091F]/80 px-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      onClick={onClose}
    >
      <div
        className="glass-panel relative w-full max-w-lg rounded-2xl border border-[#24D8FF]/30 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close preview panel"
          className="absolute top-4 right-4 rounded-lg p-1.5 text-[#AAB6D3] hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#8855FF]/40 bg-[#8855FF]/15 px-3 py-1 text-xs font-medium text-[#24D8FF]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {dashboard ? dashboard.roleLabel : "Preview of Planned Functionality"}
        </div>

        <h2 id="preview-modal-title" className="text-xl font-bold text-white">
          {dashboard ? dashboard.title : mod?.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#AAB6D3]">
          {dashboard ? dashboard.summary : mod?.description}
        </p>

        {dashboard && (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {dashboard.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl border border-white/10 bg-[#05091F]/70 p-3"
              >
                <p className="text-[11px] text-[#AAB6D3]">{m.label}</p>
                <p className="mt-1 text-lg font-bold text-white">{m.value}</p>
                <p className="mt-0.5 text-[11px] text-[#24D8FF]">{m.delta}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-5 space-y-2 rounded-xl border border-white/10 bg-[#05091F]/60 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#AAB6D3]">
            Key Capabilities
          </p>
          {(dashboard ? dashboard.highlights : mod?.previewHighlights ?? []).map(
            (item) => (
              <div key={item} className="flex items-start gap-2.5 text-sm text-white">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#24D8FF]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </div>
            )
          )}
        </div>

        {mod && (
          <div className="mt-4 space-y-2 rounded-xl border border-[#24D8FF]/20 bg-[#05091F]/80 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#24D8FF]">
              Sample Demo Data
            </p>
            {(
              SAMPLE_MODULE_SNAPSHOTS[mod.id] ?? [
                { label: "Illustrative Status", value: "Active in 2026 Campus Sandbox" },
                { label: "Connected Core", value: "Synced with Readiness Passport & PathAI" },
              ]
            ).map((row) => (
              <div key={row.label} className="text-xs">
                <span className="font-semibold text-white">{row.label}: </span>
                <span className="text-[#AAB6D3]">{row.value}</span>
              </div>
            ))}
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={mod ? `/demo?module=${mod.id}` : "/demo"}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#24D8FF]/45 bg-[#258BFF]/20 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#24D8FF] hover:bg-[#258BFF]/35"
            >
              <Play className="h-3.5 w-3.5 text-[#24D8FF]" aria-hidden="true" />
              <span>Run in Demo Model</span>
            </Link>
            {mod?.id === "interview-memory-bank" && (
              <Link
                href="/memory-bank"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#A855F7]/45 bg-[#8855FF]/20 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#A855F7] hover:bg-[#8855FF]/35"
              >
                <span>Open Memory Bank</span>
              </Link>
            )}
          </div>
          <Button variant="secondary" size="sm" onClick={onClose}>
            Close Preview
          </Button>
        </div>
      </div>
    </div>
  );
}
