import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#24D8FF] disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-[#258BFF] to-[#8855FF] text-white shadow-[0_8px_24px_-8px_rgba(37,139,255,0.65)] hover:brightness-110 active:scale-[0.98]",
        secondary:
          "glass-panel text-white hover:border-[#24D8FF]/50 hover:bg-[#0A1230]/90 active:scale-[0.98]",
        ghost:
          "text-[#AAB6D3] hover:text-white hover:bg-white/5",
        outline:
          "border border-[#AAB6D3]/25 bg-transparent text-white hover:border-[#24D8FF]/50 hover:bg-[#258BFF]/10",
      },
      size: {
        sm: "h-9 px-3.5 text-xs",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
