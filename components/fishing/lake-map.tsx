"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { LakeWithCoords } from "@/lib/mock-data";
import { useLanguage } from "@/lib/language-context";

interface LakeMapProps {
  lakes: LakeWithCoords[];
  selectedLake?: string | null;
  onLakeSelect?: (lakeName: string) => void;
}

function getScoreColor(score: number): string {
  if (score >= 75) return "#22c55e";
  if (score >= 50) return "#eab308";
  return "#ef4444";
}

function createCustomIcon(score: number) {
  const color = getScoreColor(score);
  return L.divIcon({
    className: "custom-marker",
    html: `
      <div style="
        width: 36px;
        height: 36px;
        background: ${color};
        border: 3px solid rgba(255,255,255,0.9);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        font-size: 12px;
        color: white;
        box-shadow: 0 4px 12px rgba(0,0,0,0.4);
        text-shadow: 0 1px 2px rgba(0,0,0,0.3);
      ">${score}</div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -20],
  });
}

function MapController({ selectedLake, lakes }: { selectedLake?: string | null; lakes: LakeWithCoords[] }) {
  const map = useMap();
  
  useEffect(() => {
    if (selectedLake) {
      const lake = lakes.find(l => l.name === selectedLake);
      if (lake) {
        map.flyTo([lake.lat, lake.lng], 12, { duration: 1 });
      }
    }
  }, [selectedLake, lakes, map]);
  
  return null;
}

interface MapLegendProps {
  labels: { good: string; fair: string; poor: string };
}

function MapLegend({ labels }: MapLegendProps) {
  return (
    <div className="absolute bottom-4 left-4 z-[1000] bg-card/90 backdrop-blur-sm rounded-lg px-3 py-2 border border-border/50">
      <div className="flex items-center gap-4 text-xs">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-muted-foreground">{labels.good}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="text-muted-foreground">{labels.fair}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span className="text-muted-foreground">{labels.poor}</span>
        </div>
      </div>
    </div>
  );
}

export function LakeMap({ lakes, selectedLake, onLakeSelect }: LakeMapProps) {
  const { t } = useLanguage();
  const center: [number, number] = [44.4268, 26.1025];

  return (
    <div className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden border border-border/50">
      <MapContainer
        center={center}
        zoom={9}
        style={{ height: "100%", width: "100%" }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        <MapController selectedLake={selectedLake} lakes={lakes} />
        {lakes.map((lake) => (
          <Marker
            key={lake.name}
            position={[lake.lat, lake.lng]}
            icon={createCustomIcon(lake.score)}
            eventHandlers={{
              click: () => onLakeSelect?.(lake.name),
            }}
          >
            <Popup>
              <div className="text-sm font-sans">
                <p className="font-semibold text-base">{lake.name}</p>
                <p className="text-gray-600">{lake.county} - {lake.distance_km}km</p>
                <div className="mt-2 space-y-1">
                  <p>{t("activity")}: <span className="font-medium" style={{ color: getScoreColor(lake.score) }}>{lake.score}%</span></p>
                  <p>{t("temp")}: {lake.temperature}°C</p>
                  <p>{t("pressure")}: {lake.pressure} hPa</p>
                  <p>{t("wind")}: {lake.wind_speed} km/h</p>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      <MapLegend labels={{ good: t("good"), fair: t("fair"), poor: t("poor") }} />
    </div>
  );
}
