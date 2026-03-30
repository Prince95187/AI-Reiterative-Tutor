"use client";

import { cn } from "@/lib/utils";
import { Zap } from "lucide-react";

interface XpBadgeProps {
  xp: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function XpBadge({ xp, size = "md", className }: XpBadgeProps) {
  const sizes = {
    sm: "px-2 py-0.5 text-xs gap-1",
    md: "px-3 py-1 text-sm gap-1.5",
    lg: "px-4 py-2 text-base gap-2",
  };

  const iconSizes = { sm: "w-3 h-3", md: "w-4 h-4", lg: "w-5 h-5" };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full bg-yellow-500/15 border border-yellow-500/30 text-yellow-400 font-bold xp-glow",
        sizes[size],
        className
      )}
    >
      <Zap className={cn("text-yellow-400 fill-yellow-400", iconSizes[size])} />
      <span>
        {xp >= 1000 ? `${(xp / 1000).toFixed(1)}k` : xp} XP
      </span>
    </div>
  );
}
