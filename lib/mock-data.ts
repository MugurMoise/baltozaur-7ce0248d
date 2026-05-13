import type { LakeData } from "@/components/fishing/lake-card";

export interface LakeWithCoords extends LakeData {
  lat: number;
  lng: number;
}

export interface DayForecast {
  lakes: LakeWithCoords[];
  stats: {
    bestLake: { name: string; score: number };
    averageActivity: number;
    bestFeedingTime: string;
    weatherTrend: string;
  };
}

// Base lake data with coordinates
const baseLakes = [
  { name: "Varlaam Lake", county: "Giurgiu", distance_km: 45, lat: 44.1234, lng: 26.0856 },
  { name: "Comana Lake", county: "Giurgiu", distance_km: 38, lat: 44.1622, lng: 26.1256 },
  { name: "Snagov Lake", county: "Ilfov", distance_km: 25, lat: 44.7089, lng: 26.1567 },
  { name: "Cernica Lake", county: "Ilfov", distance_km: 15, lat: 44.4167, lng: 26.2333 },
  { name: "Buftea Lake", county: "Ilfov", distance_km: 22, lat: 44.5667, lng: 25.95 },
  { name: "Movila Lake", county: "Călărași", distance_km: 52, lat: 44.2, lng: 26.5 },
];

// Generate varied conditions for each day
function generateDayForecast(dayOffset: number): DayForecast {
  const seedMultiplier = (dayOffset + 1) * 7;
  
  const lakes: LakeWithCoords[] = baseLakes.map((base, i) => {
    // Create varied but deterministic conditions per day
    const variation = ((i + seedMultiplier) % 30) - 15;
    const pressureVariation = ((i * 3 + seedMultiplier) % 20) - 10;
    
    const baseScores = [82, 91, 68, 75, 45, 88];
    const score = Math.max(20, Math.min(100, baseScores[i] + variation));
    
    const baseTemps = [19, 20, 18, 19, 17, 21];
    const temperature = baseTemps[i] + Math.round(variation / 5);
    
    const basePressures = [1008, 1005, 1012, 1010, 1015, 1004];
    const pressure = basePressures[i] + pressureVariation;
    
    const baseWinds = [14, 8, 18, 12, 22, 6];
    const wind_speed = Math.max(0, baseWinds[i] + Math.round(variation / 3));
    
    // Rain conditions - varies by day and lake
    const baseRainChance = [15, 25, 40, 20, 60, 10];
    const rainVariation = ((i * 5 + seedMultiplier) % 40) - 20;
    const rain_chance = Math.max(0, Math.min(100, baseRainChance[i] + rainVariation));
    const rain_mm = rain_chance > 30 ? Math.round((rain_chance / 20) * 10) / 10 : 0;
    
    const feedingWindowSets = [
      ["05:00-09:00", "18:00-22:00"],
      ["04:30-08:30", "17:00-21:00"],
      ["06:00-09:00", "19:00-22:00"],
      ["05:30-08:30", "18:30-21:30"],
      ["06:00-08:00", "20:00-22:00"],
      ["04:00-09:00", "16:00-21:00"],
    ];

    return {
      ...base,
      score,
      temperature,
      temperature_delta: Math.round(variation / 4),
      pressure,
      pressure_delta: Math.round(pressureVariation / 2),
      wind_speed,
      rain_chance,
      rain_mm,
      feeding_windows: feedingWindowSets[i],
      last_updated: dayOffset === 0 ? `${(i * 2 + 1)} min ago` : "Forecast",
    };
  });

  // Find best lake for this day
  const bestLake = lakes.reduce((best, lake) => 
    lake.score > best.score ? lake : best
  , lakes[0]);

  // Calculate average activity
  const averageActivity = Math.round(
    lakes.reduce((sum, lake) => sum + lake.score, 0) / lakes.length
  );

  // Determine weather trend based on pressure changes
  const avgPressureDelta = lakes.reduce((sum, l) => sum + l.pressure_delta, 0) / lakes.length;
  const weatherTrend = avgPressureDelta < -2 
    ? "Falling pressure" 
    : avgPressureDelta > 2 
      ? "Rising pressure" 
      : "Stable conditions";

  return {
    lakes,
    stats: {
      bestLake: { name: bestLake.name, score: bestLake.score },
      averageActivity,
      bestFeedingTime: bestLake.feeding_windows[0],
      weatherTrend,
    },
  };
}

// Generate forecasts for 7 days (today + 6 days)
export const weeklyForecast: DayForecast[] = Array.from({ length: 7 }, (_, i) => 
  generateDayForecast(i)
);

// Export for backward compatibility
export const lakes = weeklyForecast[0].lakes;
export const dashboardStats = weeklyForecast[0].stats;
