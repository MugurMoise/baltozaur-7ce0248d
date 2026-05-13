"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/fishing/dashboard-header";
import { DaySelector } from "@/components/fishing/day-selector";
import { StatsCard } from "@/components/fishing/stats-card";
import { LakeCard } from "@/components/fishing/lake-card";
import dynamic from "next/dynamic";
import { LanguageProvider, useLanguage } from "@/lib/language-context";

const LakeMap = dynamic(
  () => import("@/components/fishing/lake-map").then((mod) => mod.LakeMap),
  { 
    ssr: false,
    loading: () => (
      <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden bg-card/50 backdrop-blur-sm border border-border/50 flex items-center justify-center">
        <div className="text-muted-foreground">Loading map...</div>
      </div>
    )
  }
);
import { weeklyForecast } from "@/lib/mock-data";
import { Trophy, Activity, Clock, CloudSun } from "lucide-react";

function Dashboard() {
  const { t } = useLanguage();
  const [selectedDay, setSelectedDay] = useState(0);
  const forecast = weeklyForecast[selectedDay];
  const { lakes, stats } = forecast;

  const getDayLabel = () => {
    if (selectedDay === 0) return { title: t("bestLakeToday"), overview: t("todaysOverview") };
    if (selectedDay === 1) return { title: t("bestLakeTomorrow"), overview: t("tomorrowsOverview") };
    return { title: t("bestLakeThisDay"), overview: t("thisDaysOverview") };
  };

  const labels = getDayLabel();

  const getWeatherSubtitle = () => {
    if (stats.weatherTrend.includes("Falling") || stats.weatherTrend.includes("scădere")) {
      return t("goodForFishing");
    }
    return t("checkConditions");
  };

  const getWeatherTrendLabel = () => {
    if (stats.weatherTrend.includes("Falling")) return t("falling");
    if (stats.weatherTrend.includes("Rising")) return t("rising");
    return t("stable");
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-6">
        {/* Day Selector */}
        <DaySelector selectedDay={selectedDay} onSelectDay={setSelectedDay} />

        {/* Top Stats Section */}
        <section className="mb-8">
          <h2 className="mb-4 text-sm font-medium uppercase tracking-wider text-muted-foreground">
            {labels.overview}
          </h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            <StatsCard
              title={labels.title}
              value={stats.bestLake.name}
              subtitle={`${t("score")}: ${stats.bestLake.score}`}
              icon={Trophy}
              highlight={true}
              trend="up"
            />
            <StatsCard
              title={t("averageActivity")}
              value={`${stats.averageActivity}%`}
              subtitle={t("acrossAllLakes")}
              icon={Activity}
              trend={stats.averageActivity >= 70 ? "up" : stats.averageActivity >= 50 ? "neutral" : "down"}
            />
            <StatsCard
              title={t("bestFeedingTime")}
              value={stats.bestFeedingTime}
              subtitle={t("morningWindow")}
              icon={Clock}
              trend="neutral"
            />
            <StatsCard
              title={t("weatherTrend")}
              value={getWeatherTrendLabel()}
              subtitle={getWeatherSubtitle()}
              icon={CloudSun}
              trend={stats.weatherTrend.includes("Falling") ? "up" : "neutral"}
            />
          </div>
        </section>

        {/* Lake Cards Grid */}
        <section className="mb-8">
          <h2 className="mb-4 text-sm font-medium uppercase tracking-wider text-muted-foreground">
            {t("nearbyLakes")}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {lakes.map((lake) => (
              <LakeCard key={lake.name} lake={lake} />
            ))}
          </div>
        </section>

        {/* Map Section */}
        <section>
          <h2 className="mb-4 text-sm font-medium uppercase tracking-wider text-muted-foreground">
            {t("mapView")}
          </h2>
          <LakeMap lakes={lakes} />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-card/30 py-6">
        <div className="container mx-auto px-4 text-center text-xs text-muted-foreground">
          <p>{t("footerTitle")}</p>
          <p className="mt-1">{t("footerUpdate")}</p>
        </div>
      </footer>
    </div>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <Dashboard />
    </LanguageProvider>
  );
}
