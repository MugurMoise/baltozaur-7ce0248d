"use client";

import { cn } from "@/lib/utils";

interface ScoreBadgeProps {
  score: number;
  size?: "sm" | "md" | "lg";
}

export function ScoreBadge({ score, size = "md" }: ScoreBadgeProps) {
  const getScoreColor = (score: number) => {
    if (score > 75) return "from-emerald-500/20 to-emerald-500/5 text-emerald-400 border-emerald-500/30";
    if (score >= 50) return "from-amber-500/20 to-amber-500/5 text-amber-400 border-amber-500/30";
    return "from-red-500/20 to-red-500/5 text-red-400 border-red-500/30";
  };

  const getScoreGlow = (score: number) => {
    if (score > 75) return "shadow-emerald-500/20";
    if (score >= 50) return "shadow-amber-500/20";
    return "shadow-red-500/20";
  };

  const sizeClasses = {
    sm: "text-sm px-2 py-0.5",
    md: "text-base px-3 py-1",
    lg: "text-lg px-4 py-1.5 font-semibold",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-gradient-to-b border font-medium shadow-lg transition-all duration-300",
        getScoreColor(score),
        getScoreGlow(score),
        sizeClasses[size]
      )}
    >
      <span className="font-bold">{score}</span>
      <span className="text-xs opacity-70">pts</span>
    </span>
  );
}
