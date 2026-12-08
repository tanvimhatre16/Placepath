import { describe, expect, it } from "vitest";
import {
  DASHBOARD_PREVIEWS,
  ECOSYSTEM_PILLARS,
  FEATURE_CARDS,
  PLACEPATH_MODULES,
  PROCESS_STEPS,
  SAMPLE_ALERTS,
} from "@/lib/demo-data";

describe("PlacePath Demo Data Integrity", () => {
  it("defines all 13 unique PlacePath modules", () => {
    expect(PLACEPATH_MODULES).toHaveLength(13);
    const ids = new Set(PLACEPATH_MODULES.map((m) => m.id));
    expect(ids.size).toBe(13);
  });

  it("defines 6 feature cards with valid module links", () => {
    expect(FEATURE_CARDS).toHaveLength(6);
    const moduleIds = new Set(PLACEPATH_MODULES.map((m) => m.id));
    for (const card of FEATURE_CARDS) {
      expect(card.title.length).toBeGreaterThan(0);
      if (card.actionType === "preview") {
        expect(moduleIds.has(card.moduleId)).toBe(true);
      }
    }
  });

  it("defines 7 sequential process steps", () => {
    expect(PROCESS_STEPS).toHaveLength(7);
    expect(PROCESS_STEPS[0].step).toBe("01");
    expect(PROCESS_STEPS[6].step).toBe("07");
  });

  it("defines 3 ecosystem pillars mapped to dashboard previews", () => {
    expect(ECOSYSTEM_PILLARS).toHaveLength(3);
    for (const pillar of ECOSYSTEM_PILLARS) {
      expect(DASHBOARD_PREVIEWS[pillar.dashboardPreviewId]).toBeDefined();
      expect(pillar.capabilities.length).toBeGreaterThan(0);
    }
  });

  it("includes non-empty sample alerts", () => {
    expect(SAMPLE_ALERTS.length).toBeGreaterThan(0);
    for (const alert of SAMPLE_ALERTS) {
      expect(alert.title.length).toBeGreaterThan(0);
      expect(alert.detail.length).toBeGreaterThan(0);
    }
  });
});
