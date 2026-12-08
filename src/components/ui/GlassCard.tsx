"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  accent?: "blue" | "cyan" | "violet" | "none";
  tilt?: boolean;
  maxTilt?: number;
}

const ACCENT_RING: Record<NonNullable<GlassCardProps["accent"]>, string> = {
  blue: "hover:border-[#258BFF]/55 hover:shadow-[0_24px_60px_-20px_rgba(37,139,255,0.45)]",
  cyan: "hover:border-[#24D8FF]/55 hover:shadow-[0_24px_60px_-20px_rgba(36,216,255,0.45)]",
  violet: "hover:border-[#8855FF]/55 hover:shadow-[0_24px_60px_-20px_rgba(136,85,255,0.45)]",
  none: "",
};

const ACCENT_GLARE: Record<NonNullable<GlassCardProps["accent"]>, string> = {
  blue: "rgba(37, 139, 255, 0.18)",
  cyan: "rgba(36, 216, 255, 0.2)",
  violet: "rgba(168, 85, 247, 0.2)",
  none: "rgba(255, 255, 255, 0.08)",
};

export function GlassCard({
  className,
  accent = "blue",
  tilt = true,
  maxTilt = 8,
  children,
  style,
  onPointerMove,
  onPointerLeave,
  ...props
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [tiltState, setTiltState] = useState({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 50,
    active: false,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    if (!tilt || reducedMotion || e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const ry = (px - 0.5) * (maxTilt * 2);
    const rx = (0.5 - py) * (maxTilt * 2);

    setTiltState({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e);
    if (tiltState.active) {
      setTiltState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
    }
  };

  const transformStyle: React.CSSProperties | undefined =
    tilt && !reducedMotion
      ? {
          transform: tiltState.active
            ? `perspective(950px) rotateX(${tiltState.rx.toFixed(2)}deg) rotateY(${tiltState.ry.toFixed(2)}deg) translateZ(6px)`
            : "perspective(950px) rotateX(0deg) rotateY(0deg) translateZ(0px)",
          transformStyle: "preserve-3d",
          transition: tiltState.active
            ? "transform 80ms ease-out, border-color 300ms ease, box-shadow 300ms ease"
            : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease, box-shadow 300ms ease",
          ...style,
        }
      : style;

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={transformStyle}
      className={cn(
        "glass-card relative overflow-hidden rounded-2xl transition-colors duration-300",
        ACCENT_RING[accent],
        className
      )}
      {...props}
    >
      {/* Dynamic 3D Specular Glare */}
      {tilt && !reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
          style={{
            opacity: tiltState.active ? 1 : 0,
            background: `radial-gradient(circle 240px at ${tiltState.gx}% ${tiltState.gy}%, ${ACCENT_GLARE[accent]}, transparent 70%)`,
          }}
        />
      )}
      <div className="relative z-10 flex h-full flex-col justify-between">
        {children}
      </div>
    </div>
  );
}
