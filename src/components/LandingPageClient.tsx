"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/navigation/Navbar";
import { CommandPalette } from "@/components/navigation/CommandPalette";
import { DemoModal } from "@/components/navigation/DemoModal";
import {
  PreviewModal,
  type PreviewTarget,
} from "@/components/navigation/PreviewModal";
import { HeroSection } from "@/components/hero/HeroSection";
import { FeaturesSection } from "@/components/features/FeaturesSection";
import { ProcessTimeline } from "@/components/process/ProcessTimeline";
import { EcosystemSection } from "@/components/ecosystem/EcosystemSection";
import { DemoShowcaseSection } from "@/components/ecosystem/DemoShowcaseSection";
import { FinalCTA } from "@/components/ecosystem/FinalCTA";
import { Footer } from "@/components/footer/Footer";
import { PathAIChatbox } from "@/components/pathai/PathAIChatbox";

export function LandingPageClient() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [previewTarget, setPreviewTarget] = useState<PreviewTarget>(null);
  const [pathAIOpen, setPathAIOpen] = useState(false);

  return (
    <div className="cosmic-grid-bg flex min-h-screen flex-col">
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenDemoModal={() => setDemoOpen(true)}
        onOpenPreview={(target) => setPreviewTarget(target)}
        onOpenPathAI={() => setPathAIOpen(true)}
      />

      <main id="main-content" className="flex-1">
        <HeroSection
          onGetStarted={() => setDemoOpen(true)}
          onInspectModule={(moduleId) =>
            setPreviewTarget({ kind: "module", id: moduleId })
          }
        />
        <FeaturesSection onOpenPreview={(target) => setPreviewTarget(target)} />
        <ProcessTimeline />
        <EcosystemSection onOpenPreview={(target) => setPreviewTarget(target)} />
        <DemoShowcaseSection />
        <FinalCTA onGetStarted={() => setDemoOpen(true)} />
      </main>

      <Footer />

      <PathAIChatbox open={pathAIOpen} onToggle={setPathAIOpen} />

      <CommandPalette
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectModule={(moduleId) =>
          setPreviewTarget({ kind: "module", id: moduleId })
        }
      />

      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />

      <PreviewModal
        target={previewTarget}
        onClose={() => setPreviewTarget(null)}
      />
    </div>
  );
}
