"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Search, ArrowRight, Layers, Compass, X } from "lucide-react";
import { PLACEPATH_MODULES } from "@/lib/demo-data";

interface CommandItem {
  id: string;
  label: string;
  description: string;
  group: "Sections" | "13 Modules";
  href: string;
  moduleId?: string;
}

const SECTION_ITEMS: CommandItem[] = [
  {
    id: "sec-hero",
    label: "Hero & 3D Campus Ecosystem",
    description: "Interactive miniature campus and overview",
    group: "Sections",
    href: "#top",
  },
  {
    id: "sec-features",
    label: "Core Feature Cards",
    description: "Explore Memory Bank, Readiness Passport & more",
    group: "Sections",
    href: "#features",
  },
  {
    id: "sec-process",
    label: "How PlacePath Works",
    description: "7-step placement journey timeline",
    group: "Sections",
    href: "#how-it-works",
  },
  {
    id: "sec-ecosystem",
    label: "Ecosystem & Module Constellation",
    description: "Student, Coordinator & Institutional views",
    group: "Sections",
    href: "#ecosystem",
  },
  {
    id: "sec-cta",
    label: "Get Started",
    description: "Join the PlacePath early-access preview",
    group: "Sections",
    href: "#final-cta",
  },
];

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectModule?: (moduleId: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectModule,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems = useMemo<CommandItem[]>(() => {
    const moduleItems: CommandItem[] = PLACEPATH_MODULES.map((m) => ({
      id: `mod-${m.id}`,
      label: m.name,
      description: m.tagline,
      group: "13 Modules",
      href: "#ecosystem",
      moduleId: m.id,
    }));
    return [...SECTION_ITEMS, ...moduleItems];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(t);
    }
  }, [open]);

  if (!open) return null;

  const handleClose = () => {
    setQuery("");
    setActiveIndex(0);
    onClose();
  };

  const handleSelect = (item: CommandItem) => {
    handleClose();
    const target = document.querySelector(item.href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    if (item.moduleId && onSelectModule) {
      onSelectModule(item.moduleId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      handleClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      handleSelect(filtered[activeIndex]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#05091F]/80 px-4 pt-20 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Search PlacePath sections and modules"
      onClick={handleClose}
      onKeyDown={handleKeyDown}
    >
      <div
        className="glass-panel w-full max-w-xl overflow-hidden rounded-2xl border border-[#24D8FF]/30 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-[#24D8FF]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search sections or any of the 13 PlacePath modules..."
            aria-label="Search sections or modules"
            className="w-full bg-transparent text-sm text-white placeholder:text-[#AAB6D3] focus:outline-none"
          />
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close search palette"
            className="rounded-lg p-1 text-[#AAB6D3] hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2" role="listbox">
          {filtered.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-[#AAB6D3]">
              No matching sections or modules found.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleSelect(item)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#258BFF]/20 text-white"
                      : "text-[#AAB6D3] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {item.group === "Sections" ? (
                      <Compass className="h-4 w-4 shrink-0 text-[#24D8FF]" aria-hidden="true" />
                    ) : (
                      <Layers className="h-4 w-4 shrink-0 text-[#A855F7]" aria-hidden="true" />
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-white">
                        {item.label}
                      </p>
                      <p className="truncate text-xs text-[#AAB6D3]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-[#AAB6D3]">
                      {item.group}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#24D8FF]" aria-hidden="true" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 bg-[#05091F]/60 px-4 py-2 text-[11px] text-[#AAB6D3]">
          <span>↑↓ Navigate · Enter Select</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
