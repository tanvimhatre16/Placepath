// @vitest-environment jsdom
import React from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryBankExplorer } from "@/components/memory-bank/MemoryBankExplorer";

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

describe("MemoryBankExplorer UI", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it("renders verified campus interview experiences and filters by search", () => {
    render(<MemoryBankExplorer />);
    expect(screen.getByText("CloudScale Systems")).toBeInTheDocument();
    expect(screen.getByText("NovaData AI")).toBeInTheDocument();

    const search = screen.getByLabelText("Search interview memory bank");
    fireEvent.change(search, { target: { value: "NovaData" } });

    expect(screen.getByText("NovaData AI")).toBeInTheDocument();
    expect(screen.queryByText("CloudScale Systems")).not.toBeInTheDocument();
  });

  it("supports bookmarking and filtering by Saved", () => {
    render(<MemoryBankExplorer />);
    const bookmarkBtn = screen.getByLabelText("Bookmark CloudScale Systems");
    fireEvent.click(bookmarkBtn);

    const savedToggle = screen.getByRole("button", { name: /Saved \(1\)/i });
    fireEvent.click(savedToggle);

    expect(screen.getByText("CloudScale Systems")).toBeInTheDocument();
    expect(screen.queryByText("FinEdge Labs")).not.toBeInTheDocument();
  });

  it("allows uploading a new demo log and persists it to localStorage", () => {
    render(<MemoryBankExplorer />);
    fireEvent.click(screen.getByRole("button", { name: /Upload Demo Log/i }));

    fireEvent.change(
      screen.getByPlaceholderText(/Company \(e\.g\. Stripe Campus\)/i),
      { target: { value: "Acme Tech" } }
    );
    fireEvent.change(
      screen.getByPlaceholderText(/Questions asked \(one per line\)/i),
      { target: { value: "Design a distributed job queue" } }
    );
    fireEvent.click(screen.getByRole("button", { name: /Add to Memory Bank/i }));

    expect(screen.getByText("Acme Tech")).toBeInTheDocument();
    expect(localStorage.getItem("placepath_memory_bank_custom_v1")).toContain(
      "Acme Tech"
    );
  });
});
