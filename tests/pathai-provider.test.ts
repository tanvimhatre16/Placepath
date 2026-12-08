import { describe, expect, it } from "vitest";
import { getPathAIProvider } from "@/lib/pathai";
import { MockPathAIProvider } from "@/lib/pathai/mock-provider";

describe("PathAI Provider", () => {
  it("returns MockPathAIProvider in demo mode", () => {
    const provider = getPathAIProvider();
    expect(provider.name).toBe("MockPathAIProvider");
    expect(provider.isDemo).toBe(true);
  });

  it("answers eligibility queries with matching company data", async () => {
    const provider = new MockPathAIProvider();
    const reply = await provider.sendMessage("Which companies am I eligible for?");
    expect(reply).toContain("CloudScale");
    expect(reply).toContain("Readiness Passport");
  });

  it("generates a 2-week preparation roadmap", async () => {
    const provider = new MockPathAIProvider();
    const reply = await provider.sendMessage("Give me a 2-week preparation plan");
    expect(reply).toContain("Days 1");
    expect(reply).toContain("Interview Memory Bank");
  });

  it("handles unknown queries with a helpful fallback", async () => {
    const provider = new MockPathAIProvider();
    const reply = await provider.sendMessage("hello there");
    expect(reply).toContain("13 connected modules");
  });
});
