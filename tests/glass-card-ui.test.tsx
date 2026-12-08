// @vitest-environment jsdom
import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { GlassCard } from "@/components/ui/GlassCard";

describe("GlassCard UI", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders children inside a glass-card container", () => {
    render(
      <GlassCard accent="cyan">
        <span>Test Content</span>
      </GlassCard>
    );
    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });
});
