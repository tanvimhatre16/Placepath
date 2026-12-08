"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Cpu } from "lucide-react";
import { PlacePathLogo } from "@/components/ui/PlacePathLogo";

interface FeatureDemoShellProps {
  badge: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function FeatureDemoShell({
  badge,
  title,
  subtitle,
  children,
}: FeatureDemoShellProps) {
  return (
    <div className="cosmic-grid-bg min-h-screen text-[#0F172A]">
      <header className="sticky top-0 z-40 border-b border-white/15 bg-[#5A89D4]/85 text-white backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/#features"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Features</span>
            </Link>
            <PlacePathLogo className="hidden sm:inline-flex" />
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-semibold text-white">
            <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{badge} · Dedicated Demo Model</span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#1E3A8A]">
            {badge}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-[#1E293B] sm:text-base">{subtitle}</p>
        </div>

        {children}
      </main>
    </div>
  );
}
