"use client";

import React, { useEffect, useRef } from "react";
import { X, CheckCircle2, Sparkles } from "lucide-react";
import { DASHBOARD_PREVIEWS, PLACEPATH_MODULES } from "@/lib/demo-data";
import { Button } from "@/components/ui/Button";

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

        <div className="mt-5 flex justify-end">
          <Button variant="secondary" size="sm" onClick={onClose}>
            Close Preview
          </Button>
        </div>
      </div>
    </div>
  );
}
