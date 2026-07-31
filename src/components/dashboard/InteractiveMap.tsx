"use client";

import React from "react";
import dynamic from "next/dynamic";
import { Incident } from "../../types";

// Dynamically import the actual Leaflet map with SSR disabled.
// This prevents Turbopack/webpack from trying to bundle leaflet for the server
// which causes the ChunkLoadError.
const LeafletMapClient = dynamic(
  () => import("./LeafletMapClient").then((m) => m.LeafletMapClient),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full rounded-3xl bg-teal-50/60 flex flex-col items-center justify-center border border-teal-100 gap-3">
        <div className="w-10 h-10 rounded-full border-4 border-teal-500 border-t-transparent animate-spin" />
        <p className="text-xs font-bold text-teal-700">Initializing Smart City GIS Map…</p>
        <p className="text-[11px] text-teal-500">Loading OpenStreetMap tiles</p>
      </div>
    ),
  }
);

interface InteractiveMapProps {
  incidents: Incident[];
  selectedIncident: Incident | null;
  onSelectIncident: (incident: Incident) => void;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = (props) => {
  return (
    <div className="relative w-full h-[480px] rounded-3xl overflow-hidden border border-teal-200 shadow-md">
      <LeafletMapClient {...props} />

      {/* Floating legend overlay */}
      <div className="absolute bottom-4 left-4 z-[400] bg-white/90 backdrop-blur-md p-3 rounded-2xl border border-teal-200 shadow-md text-[11px] font-semibold text-slate-700 space-y-1.5 pointer-events-none">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500 inline-block shrink-0" />
          <span>Accident Impact Pin</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-teal-500 inline-block shrink-0" />
          <span>500m Master Gateway</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block shrink-0" />
          <span>Trauma Hospital</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-cyan-500 inline-block shrink-0" />
          <span>Dispatched Ambulance</span>
        </div>
      </div>
    </div>
  );
};
