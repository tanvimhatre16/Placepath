// @vitest-environment jsdom
import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FeaturesSection } from "@/components/features/FeaturesSection";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: React.ReactNode;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

describe("FeaturesSection UI", () => {
  afterEach(() => {
    cleanup();
  });

  it("highlights the top 3 core features without Planned Module Preview labels", () => {
    render(<FeaturesSection onOpenPreview={() => {}} />);

    expect(screen.getByText("Interview Memory Bank")).toBeInTheDocument();
    expect(screen.getByText("AI Readiness Passport")).toBeInTheDocument();
    expect(screen.getByText("Preparation Roadmap")).toBeInTheDocument();

    expect(screen.queryByText(/Planned Module Preview/i)).not.toBeInTheDocument();

    const demoLinks = screen.getAllByRole("link", {
      name: /Open Interactive Demo/i,
    });
    expect(demoLinks).toHaveLength(3);
  });
});
