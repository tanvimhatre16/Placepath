"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Bell,
  ChevronDown,
  Menu,
  Search,
  X,
} from "lucide-react";
import { NAV_MENUS, SAMPLE_ALERTS } from "@/lib/demo-data";
import type { NavDropdownItem } from "@/types/placepath";
import { PlacePathLogo } from "@/components/ui/PlacePathLogo";
import { Button } from "@/components/ui/Button";
import type { PreviewTarget } from "./PreviewModal";

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenDemoModal: () => void;
  onOpenPreview: (target: PreviewTarget) => void;
  onOpenPathAI?: () => void;
}

export function Navbar({
  onOpenSearch,
  onOpenDemoModal,
  onOpenPreview,
  onOpenPathAI,
}: NavbarProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuItemRefs = useRef<(HTMLButtonElement | HTMLAnchorElement | null)[]>([]);

  // Global Cmd/Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenSearch();
      } else if (e.key === "Escape") {
        setOpenMenuId(null);
        setAlertsOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onOpenSearch]);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
        setAlertsOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const handleDropdownItemClick = (item: NavDropdownItem) => {
    setOpenMenuId(null);
    setMobileOpen(false);

    if (item.previewDashboard) {
      onOpenPreview({ kind: "dashboard", id: item.previewDashboard });
      return;
    }

    if (item.previewModuleId === "pathai-assistant" && onOpenPathAI) {
      onOpenPathAI();
      return;
    }

    if (item.href && item.href.startsWith("#")) {
      const target = document.querySelector(item.href);
      target?.scrollIntoView({ behavior: "smooth" });
      if (item.previewModuleId) {
        onOpenPreview({ kind: "module", id: item.previewModuleId });
      }
      return;
    }

    if (item.previewModuleId) {
      onOpenPreview({ kind: "module", id: item.previewModuleId });
    }
  };

  const handleTriggerKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    menuId: string
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpenMenuId((prev) => (prev === menuId ? null : menuId));
      setAlertsOpen(false);
      setTimeout(() => menuItemRefs.current[0]?.focus(), 20);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpenMenuId(menuId);
      setTimeout(() => menuItemRefs.current[0]?.focus(), 20);
    } else if (e.key === "Escape") {
      setOpenMenuId(null);
    }
  };

  const handleMenuKeyDown = (
    e: React.KeyboardEvent,
    count: number,
    index: number
  ) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      menuItemRefs.current[(index + 1) % count]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      menuItemRefs.current[(index - 1 + count) % count]?.focus();
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpenMenuId(null);
    }
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 border-b border-white/10 bg-[#05091F]/75 backdrop-blur-xl"
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Left: Logo + Brand */}
        <Link
          href="#top"
          className="flex items-center gap-2.5 rounded-lg py-1 pr-2 text-white transition-opacity hover:opacity-90"
        >
          <PlacePathLogo size={32} />
          <span className="text-lg font-bold tracking-tight">PlacePath</span>
        </Link>

        {/* Centre: Desktop Menu */}
        <ul className="hidden items-center gap-1.5 lg:flex">
          {NAV_MENUS.map((group) => {
            const hasItems = Boolean(group.items?.length);
            const isOpen = openMenuId === group.id;

            if (!hasItems && group.href) {
              const isHome = group.id === "home";
              return (
                <li key={group.id}>
                  <a
                    href={group.href}
                    className={
                      isHome
                        ? "rounded-full bg-gradient-to-r from-[#258BFF] to-[#8855FF] px-4 py-1.5 text-sm font-semibold text-white shadow-[0_0_20px_-4px_rgba(37,139,255,0.75)] transition-all hover:brightness-110"
                        : "rounded-full px-3.5 py-2 text-sm font-medium text-[#AAB6D3] transition-colors hover:bg-white/5 hover:text-white"
                    }
                  >
                    {group.label}
                  </a>
                </li>
              );
            }

            return (
              <li
                key={group.id}
                className="relative"
                onMouseEnter={() => {
                  setOpenMenuId(group.id);
                  setAlertsOpen(false);
                }}
                onMouseLeave={() => setOpenMenuId(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() =>
                    setOpenMenuId((prev) => (prev === group.id ? null : group.id))
                  }
                  onKeyDown={(e) => handleTriggerKeyDown(e, group.id)}
                  className="inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium text-[#AAB6D3] transition-colors hover:bg-white/5 hover:text-white cursor-pointer"
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-[#24D8FF]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && group.items && (
                  <div
                    role="menu"
                    aria-label={`${group.label} submenu`}
                    className="glass-panel absolute top-full left-0 mt-1 w-72 rounded-2xl border border-[#24D8FF]/20 p-2 shadow-2xl"
                  >
                    {group.items.map((item, idx) => {
                      const isRouteLink =
                        item.href && item.href.startsWith("/");
                      if (isRouteLink && item.href) {
                        return (
                          <Link
                            key={item.label}
                            ref={(el) => {
                              menuItemRefs.current[idx] = el;
                            }}
                            href={item.href}
                            role="menuitem"
                            onClick={() => setOpenMenuId(null)}
                            onKeyDown={(e) =>
                              handleMenuKeyDown(e, group.items!.length, idx)
                            }
                            className="block rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/5"
                          >
                            <p className="text-sm font-medium text-white">
                              {item.label}
                            </p>
                            <p className="text-xs text-[#AAB6D3]">
                              {item.description}
                            </p>
                          </Link>
                        );
                      }

                      return (
                        <button
                          key={item.label}
                          ref={(el) => {
                            menuItemRefs.current[idx] = el;
                          }}
                          type="button"
                          role="menuitem"
                          onClick={() => handleDropdownItemClick(item)}
                          onKeyDown={(e) =>
                            handleMenuKeyDown(e, group.items!.length, idx)
                          }
                          className="w-full rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-white/5 cursor-pointer"
                        >
                          <p className="text-sm font-medium text-white">
                            {item.label}
                          </p>
                          <p className="text-xs text-[#AAB6D3]">
                            {item.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        {/* Right: Search, Notifications, Login / Get Started */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open search command palette"
            className="hidden w-52 items-center justify-between gap-2 rounded-full border border-white/15 bg-[#0A1230]/85 px-3.5 py-1.5 text-xs text-[#AAB6D3] transition-colors hover:border-[#24D8FF]/45 hover:text-white sm:inline-flex cursor-pointer"
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="h-3.5 w-3.5 shrink-0 text-[#24D8FF]" aria-hidden="true" />
              <span className="truncate">Search companies, skills...</span>
            </span>
            <kbd className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-[#AAB6D3]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search PlacePath"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#0A1230]/80 text-[#AAB6D3] hover:text-white sm:hidden cursor-pointer"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
          </button>

          {/* Notification Popover */}
          <div className="relative">
            <button
              type="button"
              aria-label="View sample alerts"
              aria-expanded={alertsOpen}
              onClick={() => {
                setAlertsOpen((prev) => !prev);
                setOpenMenuId(null);
              }}
              className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#0A1230]/80 text-[#AAB6D3] transition-colors hover:border-[#24D8FF]/45 hover:text-white cursor-pointer"
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
              <span
                className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[#24D8FF]"
                aria-hidden="true"
              />
            </button>

            {alertsOpen && (
              <div
                role="region"
                aria-label="Sample alerts (demo)"
                className="glass-panel absolute top-full right-0 mt-2 w-80 rounded-2xl border border-[#24D8FF]/25 p-3 shadow-2xl"
              >
                <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="text-xs font-semibold text-white">
                    Sample alerts (demo)
                  </span>
                  <span className="rounded-full bg-[#258BFF]/20 px-2 py-0.5 text-[10px] font-medium text-[#24D8FF]">
                    Illustrative
                  </span>
                </div>
                <ul className="space-y-2">
                  {SAMPLE_ALERTS.map((alert) => (
                    <li
                      key={alert.id}
                      className="rounded-xl border border-white/10 bg-[#05091F]/65 p-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-white">
                          {alert.title}
                        </p>
                        <span className="text-[10px] text-[#AAB6D3]">
                          {alert.time}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#AAB6D3]">
                        {alert.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <Button
            size="sm"
            onClick={onOpenDemoModal}
            className="hidden sm:inline-flex"
          >
            Login / Get Started
          </Button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#0A1230]/80 text-white lg:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#05091F]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="space-y-4">
            {NAV_MENUS.map((group) => (
              <div key={group.id} className="space-y-1.5">
                {group.href ? (
                  <a
                    href={group.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-2 py-1.5 text-sm font-semibold text-white hover:bg-white/5"
                  >
                    {group.label}
                  </a>
                ) : (
                  <p className="px-2 text-xs font-semibold uppercase tracking-wider text-[#24D8FF]">
                    {group.label}
                  </p>
                )}

                {group.items && (
                  <div className="grid grid-cols-1 gap-1 pl-2">
                    {group.items.map((item) =>
                      item.href && item.href.startsWith("/") ? (
                        <Link
                          key={item.label}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="rounded-lg px-2 py-1.5 text-sm text-[#AAB6D3] hover:bg-white/5 hover:text-white"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => handleDropdownItemClick(item)}
                          className="rounded-lg px-2 py-1.5 text-left text-sm text-[#AAB6D3] hover:bg-white/5 hover:text-white cursor-pointer"
                        >
                          {item.label}
                        </button>
                      )
                    )}
                  </div>
                )}
              </div>
            ))}

            <Button
              className="w-full"
              onClick={() => {
                setMobileOpen(false);
                onOpenDemoModal();
              }}
            >
              Login / Get Started
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
