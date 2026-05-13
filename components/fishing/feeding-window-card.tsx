"use client";

import { Clock } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

interface FeedingWindowCardProps {
  windows: string[];
}

export function FeedingWindowCard({ windows }: FeedingWindowCardProps) {
  const { t } = useLanguage();

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Clock className="h-4 w-4" />
        <span>{t("feedingWindows")}</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {windows.map((window, index) => (
          <span
            key={index}
            className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary ring-1 ring-inset ring-primary/20"
          >
            {window}
          </span>
        ))}
      </div>
    </div>
  );
}
