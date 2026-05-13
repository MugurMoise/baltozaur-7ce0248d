"use client";

import { cn } from "@/lib/utils";
import { TrendingDown, TrendingUp, Minus } from "lucide-react";

interface WeatherTrendProps {
  value: number;
  unit?: string;
  label: string;
  /** For pressure: falling (negative) is positive for fishing, rising is negative */
  invertTrend?: boolean;
  delta?: number;
}

export function WeatherTrend({
  value,
  unit = "",
  label,
  invertTrend = false,
  delta,
}: WeatherTrendProps) {
  const getTrendIcon = () => {
    if (delta === undefined || delta === 0) {
      return <Minus className="h-4 w-4 text-muted-foreground" />;
    }
    
    const isPositive = invertTrend ? delta < 0 : delta > 0;
    
    if (delta > 0) {
      return (
        <TrendingUp
          className={cn("h-4 w-4", isPositive ? "text-emerald-400" : "text-red-400")}
        />
      );
    }
    return (
      <TrendingDown
        className={cn("h-4 w-4", isPositive ? "text-emerald-400" : "text-red-400")}
      />
    );
  };

  const getDeltaColor = () => {
    if (delta === undefined || delta === 0) return "text-muted-foreground";
    const isPositive = invertTrend ? delta < 0 : delta > 0;
    return isPositive ? "text-emerald-400" : "text-red-400";
  };

  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="flex items-center gap-2">
        <span className="font-medium text-foreground">
          {value}
          {unit}
        </span>
        {delta !== undefined && (
          <div className={cn("flex items-center gap-0.5 text-xs", getDeltaColor())}>
            {getTrendIcon()}
            <span>{Math.abs(delta)}</span>
          </div>
        )}
      </div>
    </div>
  );
}
