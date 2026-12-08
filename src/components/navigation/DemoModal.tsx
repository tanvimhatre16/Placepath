"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X, CheckCircle2, Sparkles, Play } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
}

export function DemoModal({ open, onClose }: DemoModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Student");
  const [submitted, setSubmitted] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => nameInputRef.current?.focus(), 20);
      return () => clearTimeout(t);
    }
  }, [open]);

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSubmitted(false);
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05091F]/80 px-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={handleClose}
    >
      <div
        className="glass-panel relative w-full max-w-md rounded-2xl border border-[#258BFF]/35 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={handleClose}
          aria-label="Close early-access demo modal"
          className="absolute top-4 right-4 rounded-lg p-1.5 text-[#AAB6D3] hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#24D8FF]/30 bg-[#24D8FF]/10 px-3 py-1 text-xs font-medium text-[#24D8FF]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          Early-Access Preview
        </div>

        <h2 id="demo-modal-title" className="text-xl font-bold text-white">
          Explore PlacePath Early Access
        </h2>
        <p className="mt-1.5 text-xs font-medium text-[#AAB6D3]">
          Early-access demo. No data is submitted or stored.
        </p>

        <Link
          href="/demo"
          onClick={handleClose}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#24D8FF]/45 bg-gradient-to-r from-[#258BFF]/25 to-[#8855FF]/25 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:border-[#24D8FF] hover:brightness-110"
        >
          <Play className="h-3.5 w-3.5 text-[#24D8FF]" aria-hidden="true" />
          <span>Run Interactive Demo Model Now</span>
        </Link>

        {submitted ? (
          <div className="mt-6 rounded-xl border border-[#24D8FF]/30 bg-[#05091F]/70 p-5 text-center">
            <CheckCircle2
              className="mx-auto h-9 w-9 text-[#24D8FF]"
              aria-hidden="true"
            />
            <h3 className="mt-3 text-base font-semibold text-white">
              Demo Preview Confirmed
            </h3>
            <p className="mt-1 text-sm text-[#AAB6D3]">
              Thanks, {name || "Explorer"} ({role}). This interactive preview does
              not transmit or store form entries.
            </p>
            <Button className="mt-4 w-full" onClick={handleClose}>
              Return to PlacePath
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="demo-name"
                className="mb-1.5 block text-xs font-medium text-[#AAB6D3]"
              >
                Full Name
              </label>
              <input
                ref={nameInputRef}
                id="demo-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Sharma"
                className="w-full rounded-xl border border-white/15 bg-[#05091F]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-[#AAB6D3]/60 focus:border-[#24D8FF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="demo-email"
                className="mb-1.5 block text-xs font-medium text-[#AAB6D3]"
              >
                Campus Email
              </label>
              <input
                id="demo-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@university.edu"
                className="w-full rounded-xl border border-white/15 bg-[#05091F]/80 px-3.5 py-2.5 text-sm text-white placeholder:text-[#AAB6D3]/60 focus:border-[#24D8FF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="demo-role"
                className="mb-1.5 block text-xs font-medium text-[#AAB6D3]"
              >
                Primary Role
              </label>
              <select
                id="demo-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#05091F]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#24D8FF] focus:outline-none"
              >
                <option value="Student">Student</option>
                <option value="Placement Coordinator">Placement Coordinator</option>
                <option value="Institutional Leader">Institutional Leader</option>
              </select>
            </div>

            <Button type="submit" className="w-full">
              Preview Early Access
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
