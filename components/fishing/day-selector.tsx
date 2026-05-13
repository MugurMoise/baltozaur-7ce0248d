"use client";

import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/language-context";
import { getWeekdayName, getDateString } from "@/lib/translations";

interface DaySelectorProps {
  selectedDay: number;
  onSelectDay: (day: number) => void;
}

export function DaySelector({ selectedDay, onSelectDay }: DaySelectorProps) {
  const { t, locale } = useLanguage();

  const days = (() => {
    const result: { dayName: string; date: string; fullDate: Date }[] = [];
    const today = new Date();

    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      const dayName =
        i === 0
          ? t("today")
          : i === 1
            ? t("tomorrow")
            : getWeekdayName(date, locale);

      const dateStr = getDateString(date, locale);

      result.push({ dayName, date: dateStr, fullDate: date });
    }

    return result;
  })();

  return (
    <div className="mb-6 overflow-x-auto pb-2">
      <div className="flex gap-2 min-w-max">
        {days.map((day, index) => (
          <button
            key={index}
            onClick={() => onSelectDay(index)}
            className={cn(
              "flex flex-col items-center rounded-xl px-4 py-3 transition-all duration-200",
              "border border-transparent",
              "min-w-[72px]",
              selectedDay === index
                ? "bg-primary/20 border-primary/50 text-primary shadow-lg shadow-primary/10"
                : "bg-card/50 hover:bg-card/80 text-muted-foreground hover:text-foreground"
            )}
          >
            <span className="text-xs font-medium">{day.dayName}</span>
            <span
              className={cn(
                "text-sm font-semibold mt-1",
                selectedDay === index ? "text-foreground" : "text-foreground/80"
              )}
            >
              {day.date}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
