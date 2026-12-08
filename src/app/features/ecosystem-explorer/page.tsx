"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Compass, Layers, Send, Sparkles } from "lucide-react";
import { FeatureDemoShell } from "@/components/features/FeatureDemoShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { PLACEPATH_MODULES } from "@/lib/demo-data";
import { MockPathAIProvider } from "@/lib/pathai/mock-provider";

const provider = new MockPathAIProvider();

export default function EcosystemExplorerDemoPage() {
  const [selectedId, setSelectedId] = useState(PLACEPATH_MODULES[0].id);
  const [prompt, setPrompt] = useState("Which companies am I eligible for?");
  const [reply, setReply] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const active =
    PLACEPATH_MODULES.find((m) => m.id === selectedId) ?? PLACEPATH_MODULES[0];

  const runPathAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;
    setLoading(true);
    const res = await provider.sendMessage(prompt.trim());
    setReply(res);
    setLoading(false);
  };

  return (
    <FeatureDemoShell
      badge="Feature 06 · Full Ecosystem Explorer"
      title="Explore All 13 Connected Modules & PathAI"
      subtitle="Inspect how every PlacePath module connects to the shared intelligence core and test live PathAI demo queries."
    >
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <GlassCard className="p-6 lg:col-span-7" accent="blue" tilt={false}>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#24D8FF]">
            <Layers className="h-4 w-4" aria-hidden="true" />
            <span>13 PlacePath Modules</span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {PLACEPATH_MODULES.map((m, idx) => {
              const isSelected = m.id === active.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedId(m.id)}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "border-[#24D8FF] bg-[#258BFF]/20 text-white"
                      : "border-white/10 bg-[#05091F]/70 text-[#AAB6D3] hover:text-white"
                  }`}
                >
                  <span className="font-mono text-[11px] text-[#24D8FF]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate">{m.name}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 rounded-2xl border border-[#24D8FF]/25 bg-[#05091F]/80 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-bold text-white">{active.name}</p>
              <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] uppercase text-[#24D8FF]">
                {active.category}
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[#AAB6D3]">{active.description}</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <Link
                href="/#ecosystem"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#24D8FF] hover:text-white"
              >
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                View in 3D Constellation
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6 lg:col-span-5" accent="violet">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A855F7]">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>PathAI Co-Pilot Demo</span>
          </div>
          <p className="mt-2 text-xs text-[#AAB6D3]">
            Ask PathAI about eligibility, 2-week prep plans, interview patterns,
            or skill gaps.
          </p>

          <form onSubmit={runPathAI} className="mt-4 space-y-3">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              aria-label="Ask PathAI"
              className="w-full rounded-xl border border-white/15 bg-[#05091F]/80 px-3.5 py-2.5 text-xs text-white focus:border-[#24D8FF] focus:outline-none"
            />
            <Button type="submit" className="w-full" disabled={loading}>
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              {loading ? "Running PathAI..." : "Run PathAI Query"}
            </Button>
          </form>

          {reply && (
            <div className="mt-4 whitespace-pre-line rounded-xl border border-[#24D8FF]/30 bg-[#05091F]/80 p-3.5 text-xs leading-relaxed text-white">
              {reply}
            </div>
          )}
        </GlassCard>
      </div>
    </FeatureDemoShell>
  );
}
