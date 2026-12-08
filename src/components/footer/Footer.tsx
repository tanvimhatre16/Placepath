import React from "react";
import Link from "next/link";
import { PlacePathLogo } from "@/components/ui/PlacePathLogo";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-[#05091F]/95 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-sm">
            <Link href="#top" className="inline-flex items-center gap-2.5">
              <PlacePathLogo size={28} />
              <span className="text-base font-bold text-white">PlacePath</span>
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-[#AAB6D3]">
              Your Placement Journey. Connected. Intelligent. Limitless. All
              metrics shown in this preview are illustrative demo figures.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#AAB6D3]">
            <a href="#ecosystem" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-white transition-colors">
              Student resources
            </a>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms and conditions
            </Link>
          </nav>
        </div>

        <div className="mt-8 border-t border-white/10 pt-6 text-xs text-[#AAB6D3]">
          © 2026 PlacePath. Interactive product preview.
        </div>
      </div>
    </footer>
  );
}
