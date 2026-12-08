import { describe, expect, it } from "vitest";
import { CAMPUS_BUILDINGS } from "@/components/campus-3d/CampusScene";
import { PLACEPATH_MODULES } from "@/lib/demo-data";

describe("3D Campus Building Links", () => {
  it("maps every interactive 3D core node to a valid PlacePath module", () => {
    const validIds = new Set(PLACEPATH_MODULES.map((m) => m.id));
    expect(CAMPUS_BUILDINGS.length).toBeGreaterThan(0);
    for (const building of CAMPUS_BUILDINGS) {
      expect(validIds.has(building.moduleId)).toBe(true);
    }
  });
});
