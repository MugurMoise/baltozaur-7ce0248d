export type Locale = "ro" | "en";

export const translations = {
  ro: {
    // Header
    appName: "Baltozaur",
    appSubtitle: "Condiții live pentru pescuitul la crap lângă București",
    live: "Live",

    // Day selector
    today: "Azi",
    tomorrow: "Mâine",

    // Stats
    todaysOverview: "Sumar pentru azi",
    tomorrowsOverview: "Sumar pentru mâine",
    thisDaysOverview: "Sumar pentru această zi",
    bestLake: "Cel mai bun lac",
    bestLakeToday: "Cel mai bun lac azi",
    bestLakeTomorrow: "Cel mai bun lac mâine",
    bestLakeThisDay: "Cel mai bun lac",
    score: "Scor",
    averageActivity: "Activitate medie",
    acrossAllLakes: "În toate lacurile",
    bestFeedingTime: "Cel mai bun interval",
    morningWindow: "Fereastră dimineață",
    weatherTrend: "Tendință meteo",
    goodForFishing: "Bun pentru pescuit",
    checkConditions: "Verifică condițiile",

    // Lake card
    nearbyLakes: "Lacuri din apropiere",
    weatherConditions: "Condiții meteo",
    temperature: "Temperatură",
    pressure: "Presiune",
    wind: "Vânt",
    rain: "Ploaie",
    feedingWindows: "Ferestre de hrănire",
    updated: "Actualizat",
    forecast: "Prognoză",
    minAgo: "min în urmă",
    navigate: "Navighează",

    // Map
    mapView: "Hartă",
    good: "Bun",
    fair: "Moderat",
    poor: "Slab",
    loadingMap: "Se încarcă harta...",
    activity: "Activitate",
    temp: "Temp",

    // Footer
    footerTitle: "Baltozaur - Condiții în timp real pentru pescuitul la crap",
    footerUpdate: "Date actualizate la fiecare 5 minute",

    // Weather trends
    falling: "În scădere",
    rising: "În creștere",
    stable: "Stabil",

    // Language
    switchLanguage: "Switch to English",
  },
  en: {
    // Header
    appName: "Baltozaur",
    appSubtitle: "Live carp fishing conditions near Bucharest",
    live: "Live",

    // Day selector
    today: "Today",
    tomorrow: "Tomorrow",

    // Stats
    todaysOverview: "Today's Overview",
    tomorrowsOverview: "Tomorrow's Overview",
    thisDaysOverview: "This Day's Overview",
    bestLake: "Best Lake",
    bestLakeToday: "Best Lake Today",
    bestLakeTomorrow: "Best Lake Tomorrow",
    bestLakeThisDay: "Best Lake",
    score: "Score",
    averageActivity: "Average Activity",
    acrossAllLakes: "Across all lakes",
    bestFeedingTime: "Best Feeding Time",
    morningWindow: "Morning window",
    weatherTrend: "Weather Trend",
    goodForFishing: "Good for fishing",
    checkConditions: "Check conditions",

    // Lake card
    nearbyLakes: "Nearby Lakes",
    weatherConditions: "Weather Conditions",
    temperature: "Temperature",
    pressure: "Pressure",
    wind: "Wind",
    rain: "Rain",
    feedingWindows: "Feeding Windows",
    updated: "Updated",
    forecast: "Forecast",
    minAgo: "min ago",
    navigate: "Navigate",

    // Map
    mapView: "Map View",
    good: "Good",
    fair: "Fair",
    poor: "Poor",
    loadingMap: "Loading map...",
    activity: "Activity",
    temp: "Temp",

    // Footer
    footerTitle: "Baltozaur - Real-time carp fishing conditions",
    footerUpdate: "Data updated every 5 minutes",

    // Weather trends
    falling: "Falling",
    rising: "Rising",
    stable: "Stable",

    // Language
    switchLanguage: "Schimbă în Română",
  },
} as const;

export type TranslationKey = keyof typeof translations.ro;

export function getWeekdayName(date: Date, locale: Locale): string {
  return date.toLocaleDateString(locale === "ro" ? "ro-RO" : "en-US", {
    weekday: "short",
  });
}

export function getDateString(date: Date, locale: Locale): string {
  return date.toLocaleDateString(locale === "ro" ? "ro-RO" : "en-US", {
    month: "short",
    day: "numeric",
  });
}
