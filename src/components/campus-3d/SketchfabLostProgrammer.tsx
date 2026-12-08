"use client";

import React from "react";

export function SketchfabLostProgrammer() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-3xl border border-white/25 bg-[#0F172A]/85 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.45)] backdrop-blur-xl">
      <div className="relative flex-1 w-full">
        <iframe
          title="Lost Programmer"
          src="https://sketchfab.com/models/43d32e4f459f4857a054579da61bb3d6/embed?autostart=1"
          className="h-full w-full border-0"
          allow="autoplay; fullscreen; xr-spatial-tracking"
          allowFullScreen
        />
      </div>
      <div className="border-t border-white/10 bg-[#0F172A]/90 px-4 py-2 text-[11px] text-[#AAB6D3]">
        <a
          href="https://sketchfab.com/3d-models/lost-programmer-43d32e4f459f4857a054579da61bb3d6"
          target="_blank"
          rel="nofollow noreferrer"
          className="font-semibold text-[#24D8FF] hover:underline"
        >
          Lost Programmer
        </a>{" "}
        by{" "}
        <a
          href="https://sketchfab.com/rivaiamin"
          target="_blank"
          rel="nofollow noreferrer"
          className="font-semibold text-[#24D8FF] hover:underline"
        >
          rivaiamin
        </a>{" "}
        on{" "}
        <a
          href="https://sketchfab.com"
          target="_blank"
          rel="nofollow noreferrer"
          className="font-semibold text-[#24D8FF] hover:underline"
        >
          Sketchfab
        </a>
      </div>
    </div>
  );
}
