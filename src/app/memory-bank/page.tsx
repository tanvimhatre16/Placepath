import React from "react";
import type { Metadata } from "next";
import { MemoryBankExplorer } from "@/components/memory-bank/MemoryBankExplorer";

export const metadata: Metadata = {
  title: "Interview Memory Bank — PlacePath",
  description:
    "Browse verified campus interview rounds, coding questions, and senior takeaways in the PlacePath Interview Memory Bank.",
};

export default function MemoryBankPage() {
  return <MemoryBankExplorer />;
}
