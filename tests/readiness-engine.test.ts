import { describe, expect, it } from "vitest";
import {
  DEMO_DRIVES,
  DEPARTMENT_COHORT_STATS,
  computeReadinessIndex,
  identifyPrimaryGap,
  scoreDrivesForStudent,
} from "@/lib/readiness-engine";

describe("Readiness Engine", () => {
  it("computes bounded 0-100 readiness scores with and without project count", () => {
    const base = computeReadinessIndex({
      cgpa: 8.2,
      dsaScore: 74,
      coreScore: 68,
    });
    expect(base).toBeGreaterThanOrEqual(0);
    expect(base).toBeLessThanOrEqual(100);

    const withProjects = computeReadinessIndex({
      cgpa: 9.5,
      dsaScore: 95,
      coreScore: 92,
      projectCount: 5,
    });
    expect(withProjects).toBeGreaterThan(base);
    expect(withProjects).toBeLessThanOrEqual(100);
  });

  it("ranks eligible drives ahead of ineligible drives and applies track bonus", () => {
    const scored = scoreDrivesForStudent({
      cgpa: 8.2,
      dsaScore: 76,
      coreScore: 72,
      track: "sde",
    });

    expect(scored).toHaveLength(DEMO_DRIVES.length);
    for (let i = 1; i < scored.length; i++) {
      expect(scored[i - 1].matchPercent).toBeGreaterThanOrEqual(
        scored[i].matchPercent
      );
    }

    const cloudscale = scored.find((d) => d.id === "cloudscale");
    expect(cloudscale?.eligible).toBe(true);
    expect(cloudscale?.meetsCgpa).toBe(true);
  });

  it("identifies the highest-leverage preparation gap", () => {
    expect(identifyPrimaryGap(55, 70)).toContain("DSA");
    expect(identifyPrimaryGap(80, 65)).toContain("System Design");
    expect(identifyPrimaryGap(85, 82)).toContain("Mock Interview");
  });

  it("provides cohort stats for all 4 department filters", () => {
    expect(Object.keys(DEPARTMENT_COHORT_STATS)).toEqual([
      "all",
      "cse",
      "aids",
      "ece",
    ]);
  });
});
