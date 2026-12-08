import React, { Suspense } from "react";
import type { Metadata } from "next";
import { DemoModelStudio } from "@/components/demo/DemoModelStudio";

export const metadata: Metadata = {
  title: "Interactive Demo Model — PlacePath",
  description:
    "Run interactive PlacePath demo models across Readiness Passport, Roadmap Generator, Peer Exchange, Evidence Builder, Pattern Evolution, Coordinator Hub, and Analytics.",
};

export default function DemoPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#05091F] p-8 text-sm text-[#AAB6D3]">
          Loading PlacePath Demo Studio...
        </div>
      }
    >
      <DemoModelStudio />
    </Suspense>
  );
}
