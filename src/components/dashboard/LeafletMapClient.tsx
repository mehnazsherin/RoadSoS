"use client";

import React from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import L from "leaflet";
import { MOCK_GATEWAYS, MOCK_HOSPITALS, MOCK_AMBULANCES } from "../../data/mockData";
import { Incident } from "../../types";

// Fix default icon broken in webpack/turbopack
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// Custom div icon factory
function makeIcon(color: string, label: string) {
  return L.divIcon({
    className: "",
    html: `<div style="
      background:${color};
      width:34px;height:34px;border-radius:50%;
      border:3px solid white;
      box-shadow:0 4px 12px rgba(0,0,0,0.25);
      display:flex;align-items:center;justify-content:center;
      color:white;font-weight:800;font-size:10px;
      font-family:system-ui,sans-serif;
    ">${label}</div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    popupAnchor: [0, -20],
  });
}

const criticalIcon = makeIcon("#EF4444", "SOS");
const highIcon = makeIcon("#F97316", "⚠");
const gatewayIcon = makeIcon("#0EA5A4", "GW");
const hospitalIcon = makeIcon("#10B981", "H+");
const ambulanceIcon = makeIcon("#06B6D4", "🚑");

interface Props {
  incidents: Incident[];
  selectedIncident: Incident | null;
  onSelectIncident: (incident: Incident) => void;
}

export const LeafletMapClient: React.FC<Props> = ({
  incidents,
  selectedIncident,
  onSelectIncident,
}) => {
  const center: [number, number] = selectedIncident
    ? [selectedIncident.lat, selectedIncident.lng]
    : [12.9352, 77.6245];

  return (
    <MapContainer
      center={center}
      zoom={13}
      scrollWheelZoom={false}
      className="w-full h-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* Incident Markers */}
      {incidents.map((inc) => (
        <React.Fragment key={inc.id}>
          <Marker
            position={[inc.lat, inc.lng]}
            icon={inc.severity === "CRITICAL" ? criticalIcon : highIcon}
            eventHandlers={{ click: () => onSelectIncident(inc) }}
          >
            <Popup>
              <div className="p-1 space-y-1 min-w-[180px]">
                <span
                  style={{
                    fontSize: 10,
                    fontWeight: 800,
                    background: "#FEE2E2",
                    color: "#B91C1C",
                    padding: "2px 8px",
                    borderRadius: 999,
                    display: "inline-block",
                  }}
                >
                  {inc.severity} IMPACT
                </span>
                <p style={{ fontWeight: 700, fontSize: 12, margin: "4px 0 2px" }}>{inc.id}</p>
                <p style={{ fontSize: 11, color: "#475569", margin: 0 }}>{inc.roadName}</p>
                <p style={{ fontSize: 11, fontWeight: 700, color: "#0EA5A4", margin: "4px 0 0" }}>
                  ETA: {inc.responseTime}
                </p>
                <button
                  onClick={() => onSelectIncident(inc)}
                  style={{
                    marginTop: 8,
                    width: "100%",
                    padding: "6px",
                    background: "#0EA5A4",
                    color: "white",
                    borderRadius: 8,
                    border: "none",
                    fontWeight: 700,
                    fontSize: 11,
                    cursor: "pointer",
                  }}
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>

          <Circle
            center={[inc.lat, inc.lng]}
            radius={350}
            pathOptions={{
              color: inc.severity === "CRITICAL" ? "#EF4444" : "#0EA5A4",
              fillColor: inc.severity === "CRITICAL" ? "#EF4444" : "#0EA5A4",
              fillOpacity: 0.1,
              weight: 1.5,
            }}
          />
        </React.Fragment>
      ))}

      {/* Gateway Markers */}
      {MOCK_GATEWAYS.map((gw) => (
        <Marker key={gw.id} position={[gw.lat, gw.lng]} icon={gatewayIcon}>
          <Popup>
            <div style={{ padding: 4 }}>
              <p style={{ fontSize: 10, fontWeight: 700, color: "#0EA5A4", margin: 0 }}>GATEWAY POLE</p>
              <p style={{ fontSize: 12, fontWeight: 700, margin: "4px 0 2px" }}>{gw.name}</p>
              <p style={{ fontSize: 11, color: "#64748B", margin: 0 }}>{gw.clusterId} • {gw.studCount} Studs</p>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* Hospital Markers */}
      {MOCK_HOSPITALS.map((hosp) => (
        <Marker key={hosp.id} position={[hosp.lat, hosp.lng]} icon={hospitalIcon}>
          <Popup>
            <div style={{ padding: 4 }}>
              <p style={{ fontSize: 10, fontWeight: 700, color: "#10B981", margin: 0 }}>TRAUMA CENTER</p>
              <p style={{ fontSize: 12, fontWeight: 700, margin: "4px 0 2px" }}>{hosp.name}</p>
              <p style={{ fontSize: 11, color: "#64748B", margin: 0 }}>ICU Beds: {hosp.icuAvailable}</p>
            </div>
          </Popup>
        </Marker>
      ))}

      {/* Ambulance Markers */}
      {MOCK_AMBULANCES.map((amb) => (
        <Marker key={amb.id} position={[amb.lat, amb.lng]} icon={ambulanceIcon}>
          <Popup>
            <div style={{ padding: 4 }}>
              <p style={{ fontSize: 10, fontWeight: 700, color: "#06B6D4", margin: 0 }}>SMART AMBULANCE</p>
              <p style={{ fontSize: 12, fontWeight: 700, margin: "4px 0 2px" }}>{amb.code}</p>
              <p style={{ fontSize: 11, color: "#64748B", margin: 0 }}>{amb.type} — {amb.status}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};
