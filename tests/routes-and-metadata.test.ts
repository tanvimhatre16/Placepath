import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = path.resolve(__dirname, "..");

describe("Routes & SEO Metadata", () => {
  it("has all required App Router pages", () => {
    const expectedRoutes = [
      "src/app/page.tsx",
      "src/app/demo/page.tsx",
      "src/app/memory-bank/page.tsx",
      "src/app/features/readiness-passport/page.tsx",
      "src/app/features/peer-exchange/page.tsx",
      "src/app/features/placement-analytics/page.tsx",
      "src/app/features/preparation-roadmap/page.tsx",
      "src/app/features/ecosystem-explorer/page.tsx",
      "src/app/contact/page.tsx",
      "src/app/privacy/page.tsx",
      "src/app/terms/page.tsx",
    ];

    for (const rel of expectedRoutes) {
      expect(fs.existsSync(path.join(ROOT, rel))).toBe(true);
    }
  });

  it("does not hardcode localhost:3000 as metadataBase fallback", () => {
    const layoutSrc = fs.readFileSync(
      path.join(ROOT, "src/app/layout.tsx"),
      "utf8"
    );
    expect(layoutSrc).not.toContain('"http://localhost:3000"');
    expect(layoutSrc).toContain("SITE_TITLE");
  });

  it("does not contain the All Circuit typo in DemoShowcaseSection", () => {
    const showcaseSrc = fs.readFileSync(
      path.join(ROOT, "src/components/ecosystem/DemoShowcaseSection.tsx"),
      "utf8"
    );
    expect(showcaseSrc).not.toContain("All Circuit");
    expect(showcaseSrc).toContain("All Branches");
  });
});
