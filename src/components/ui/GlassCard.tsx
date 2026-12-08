import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  accent?: "blue" | "cyan" | "violet" | "none";
}

const ACCENT_RING: Record<NonNullable<GlassCardProps["accent"]>, string> = {
  blue: "hover:border-[#258BFF]/45",
  cyan: "hover:border-[#24D8FF]/45",
  violet: "hover:border-[#8855FF]/45",
  none: "",
};

export function GlassCard({
  className,
  accent = "blue",
  children,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass-card rounded-2xl transition-colors duration-300",
        ACCENT_RING[accent],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
