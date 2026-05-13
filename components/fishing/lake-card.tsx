"use client";

import { Card } from "@/components/ui/card";
import { ScoreBadge } from "./score-badge";
import { WeatherTrend } from "./weather-trend";
import { FeedingWindowCard } from "./feeding-window-card";
import { MapPin, Wind, Thermometer, Clock, CloudRain, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/language-context";

export interface LakeData {
  name: string;
  county: string;
  distance_km: number;
  score: number;
  temperature: number;
  temperature_delta?: number;
  pressure: number;
  pressure_delta: number;
  wind_speed: number;
  rain_chance: number;
  rain_mm: number;
  feeding_windows: string[];
  last_updated: string;
  lat?: number;
  lng?: number;
}

interface LakeCardProps {
  lake: LakeData;
}

export function LakeCard({ lake }: LakeCardProps) {
  const { t } = useLanguage();

  const getUpdatedText = () => {
    if (lake.last_updated === "Forecast") {
      return t("forecast");
    }
    const match = lake.last_updated.match(/(\d+)/);
    if (match) {
      return `${match[1]} ${t("minAgo")}`;
    }
    return lake.last_updated;
  };

  return (
    <Card className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">
      {/* Glassmorphism gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      
      <div className="relative p-5">
        {/* Header */}
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">{lake.name}</h3>
            <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" />
              <span>{lake.county}</span>
              <span className="text-border">•</span>
              <span>{lake.distance_km} km</span>
            </div>
          </div>
          <ScoreBadge score={lake.score} size="lg" />
        </div>

        {/* Weather Stats */}
        <div className="mb-4 space-y-3 rounded-xl bg-secondary/30 p-4">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            <Thermometer className="h-3.5 w-3.5" />
            {t("weatherConditions")}
          </div>
          
          <WeatherTrend
            value={lake.temperature}
            unit="°C"
            label={t("temperature")}
            delta={lake.temperature_delta}
            invertTrend={false}
          />
          
          <WeatherTrend
            value={lake.pressure}
            unit=" hPa"
            label={t("pressure")}
            delta={lake.pressure_delta}
            invertTrend={true}
          />
          
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Wind className="h-4 w-4" />
              {t("wind")}
            </span>
            <span className="font-medium text-foreground">{lake.wind_speed} km/h</span>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <CloudRain className="h-4 w-4" />
              {t("rain")}
            </span>
            <span className="flex items-center gap-2 font-medium text-foreground">
              <span className={lake.rain_chance > 50 ? "text-blue-400" : ""}>{lake.rain_chance}%</span>
              {lake.rain_mm > 0 && (
                <span className="text-xs text-muted-foreground">({lake.rain_mm} mm)</span>
              )}
            </span>
          </div>
        </div>

        {/* Feeding Windows */}
        <FeedingWindowCard windows={lake.feeding_windows} />

        {/* Navigation Button & Last Updated */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            {t("updated")} {getUpdatedText()}
          </div>
          
          {lake.lat && lake.lng && (
            <Button
              size="sm"
              variant="outline"
              className="gap-1.5 border-primary/30 text-primary hover:bg-primary/10 hover:text-primary"
              onClick={() => {
                // Use geo: URI for maximum device compatibility
                // Falls back to Google Maps on desktop
                const label = encodeURIComponent(lake.name);
                const geoUrl = `geo:${lake.lat},${lake.lng}?q=${lake.lat},${lake.lng}(${label})`;
                const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lake.lat},${lake.lng}&destination_place_id=${label}`;
                
                // Try geo: first (works on mobile), fallback to Google Maps
                const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
                window.open(isMobile ? geoUrl : mapsUrl, "_blank");
              }}
            >
              <Navigation className="h-3.5 w-3.5" />
              {t("navigate")}
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
