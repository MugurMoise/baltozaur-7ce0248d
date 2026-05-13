"use client";

import { Card } from "@/components/ui/card";
import { Map, Navigation } from "lucide-react";

export function MapPlaceholder() {
  return (
    <Card className="relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
      
      <div className="relative p-6">
        <div className="mb-4 flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
            <Map className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Lake Map</h3>
            <p className="text-xs text-muted-foreground">
              Fishing spots near Bucharest
            </p>
          </div>
        </div>
        
        {/* Map Placeholder */}
        <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-secondary/50">
          {/* Grid overlay to simulate map */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,theme(colors.border/30)_1px,transparent_1px),linear-gradient(to_bottom,theme(colors.border/30)_1px,transparent_1px)] bg-[size:24px_24px]" />
          
          {/* Fake map markers */}
          <div className="absolute left-[20%] top-[30%]">
            <div className="relative">
              <div className="absolute -inset-2 animate-ping rounded-full bg-primary/30" />
              <div className="relative h-3 w-3 rounded-full bg-primary shadow-lg shadow-primary/50" />
            </div>
          </div>
          <div className="absolute left-[45%] top-[50%]">
            <div className="relative">
              <div className="h-3 w-3 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50" />
            </div>
          </div>
          <div className="absolute left-[70%] top-[40%]">
            <div className="relative">
              <div className="h-3 w-3 rounded-full bg-amber-500 shadow-lg shadow-amber-500/50" />
            </div>
          </div>
          <div className="absolute left-[55%] top-[70%]">
            <div className="relative">
              <div className="h-3 w-3 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50" />
            </div>
          </div>
          <div className="absolute left-[30%] top-[60%]">
            <div className="relative">
              <div className="h-3 w-3 rounded-full bg-red-500 shadow-lg shadow-red-500/50" />
            </div>
          </div>
          
          {/* Center location indicator */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-dashed border-primary/50 bg-primary/10">
              <Navigation className="h-5 w-5 text-primary" />
            </div>
          </div>
          
          {/* Coming soon overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-background/50 backdrop-blur-[2px]">
            <div className="rounded-lg bg-card/90 px-4 py-2 shadow-lg">
              <p className="text-sm font-medium text-foreground">
                Interactive Map Coming Soon
              </p>
            </div>
          </div>
        </div>
        
        {/* Legend */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>High Activity</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-amber-500" />
            <span>Moderate</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="h-2 w-2 rounded-full bg-red-500" />
            <span>Low Activity</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
