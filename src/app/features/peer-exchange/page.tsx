"use client";

import React from "react";
import { FeatureDemoShell } from "@/components/features/FeatureDemoShell";
import { PeerExchangeDemo } from "@/components/demo/FeatureDemoTabs";

export default function PeerExchangeDemoPage() {
  return (
    <FeatureDemoShell
      badge="Feature 03 · Peer Skill Exchange"
      title="Peer Skill Exchange & Reputation"
      subtitle="Join collaborative campus study pods, book 1:1 mock interviews with placed seniors, and watch your Contribution & Reputation score update live."
    >
      <PeerExchangeDemo />
    </FeatureDemoShell>
  );
}
