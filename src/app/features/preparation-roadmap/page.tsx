"use client";

import React from "react";
import { FeatureDemoShell } from "@/components/features/FeatureDemoShell";
import { RoadmapGeneratorDemo } from "@/components/demo/FeatureDemoTabs";

export default function PreparationRoadmapDemoPage() {
  return (
    <FeatureDemoShell
      badge="Feature 05 · Preparation Roadmap"
      title="Adaptive Preparation Roadmap Generator"
      subtitle="Select your target recruiter and sprint duration, then check off daily milestones to simulate your Readiness Score gain."
    >
      <RoadmapGeneratorDemo />
    </FeatureDemoShell>
  );
}
