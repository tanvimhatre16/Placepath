import React from "react";
import { cn } from "@/lib/utils";

interface PlacePathLogoProps {
  className?: string;
  size?: number;
}

/**
 * Original stylized geometric P-inspired PlacePath emblem.
 */
export function PlacePathLogo({ className, size = 32 }: PlacePathLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="pp-logo-grad"
          x1="4"
          y1="4"
          x2="32"
          y2="32"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#24D8FF" />
          <stop offset="50%" stopColor="#258BFF" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="9"
        fill="#0A1230"
        stroke="url(#pp-logo-grad)"
        strokeWidth="1.5"
      />
      {/* Stylized P path + orbital node */}
      <path
        d="M12.5 26V10.5H19.5C22.8 10.5 25 12.6 25 15.6C25 18.6 22.8 20.7 19.5 20.7H15.5"
        stroke="url(#pp-logo-grad)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="15.5" cy="20.7" r="2.1" fill="#24D8FF" />
      <circle cx="25.5" cy="25" r="1.7" fill="#A855F7" />
    </svg>
  );
}
