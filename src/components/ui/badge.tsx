import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "cyan" | "muted";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide",
        {
          "border border-[rgba(34,211,238,0.35)] bg-[rgba(34,211,238,0.08)] text-[#22d3ee]":
            variant === "cyan" || variant === "default",
          "border border-[#2d4160] bg-[rgba(255,255,255,0.04)] text-[#94a3b8]":
            variant === "muted",
        },
        className
      )}
      {...props}
    />
  );
}
