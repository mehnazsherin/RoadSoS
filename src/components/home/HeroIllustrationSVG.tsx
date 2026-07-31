"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Shield, Hospital as HospitalIcon, Radio, Zap, AlertTriangle, Cloud, Car } from "lucide-react";

export const HeroIllustrationSVG: React.FC = () => {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  return (
    <div className="relative w-full max-w-2xl mx-auto aspect-[4/3] rounded-3xl glass-card p-4 sm:p-6 shadow-2xl shadow-teal-500/10 overflow-hidden border border-teal-100 flex flex-col justify-between">
      {/* Ambient background glows */}
      <div className="absolute -top-20 -right-20 w-72 h-72 bg-cyan-300/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-teal-400/20 rounded-full blur-3xl pointer-events-none" />

      {/* SVG Canvas */}
      <svg
        viewBox="0 0 800 600"
        className="w-full h-full drop-shadow-md select-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="roadGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>

          <linearGradient id="tealGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0EA5A4" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>

          <linearGradient id="alertGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#F87171" />
          </linearGradient>

          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* --- 1. HIGHWAY ROAD BED --- */}
        <g id="RoadSection">
          {/* Main Highway Base */}
          <path
            d="M 50 480 Q 250 420, 400 450 T 750 460"
            stroke="url(#roadGradient)"
            strokeWidth="56"
            strokeLinecap="round"
          />
          {/* Road Asphalt Detail */}
          <path
            d="M 50 480 Q 250 420, 400 450 T 750 460"
            stroke="#334155"
            strokeWidth="48"
            strokeLinecap="round"
          />
          {/* Dashed White Center Line */}
          <path
            d="M 50 480 Q 250 420, 400 450 T 750 460"
            stroke="#F8FAFC"
            strokeWidth="3"
            strokeDasharray="12 14"
            className="animate-dash-line"
          />
        </g>

        {/* --- 2. ROAD STUDS (SENSOR NODES) --- */}
        <g id="RoadStuds">
          {/* Stud 1 */}
          <circle cx="110" cy="465" r="7" fill="#0EA5A4" filter="url(#glow)" />
          <circle cx="110" cy="465" r="3" fill="#FFFFFF" />

          {/* Stud 2 */}
          <circle cx="210" cy="442" r="7" fill="#0EA5A4" filter="url(#glow)" />
          <circle cx="210" cy="442" r="3" fill="#FFFFFF" />

          {/* Stud 3 - ACCIDENT IMPACT STUD */}
          <g className="cursor-pointer" onClick={() => setActiveNode("stud")}>
            <circle cx="310" cy="435" r="14" fill="rgba(239, 68, 68, 0.25)" className="animate-ping" />
            <circle cx="310" cy="435" r="10" fill="#EF4444" filter="url(#glow)" />
            <circle cx="310" cy="435" r="4" fill="#FFFFFF" />
            <text x="310" y="475" textAnchor="middle" fill="#EF4444" fontSize="12" fontWeight="bold">
              Impact Stud #142
            </text>
          </g>

          {/* Stud 4 */}
          <circle cx="410" cy="450" r="7" fill="#0EA5A4" filter="url(#glow)" />
          <circle cx="410" cy="450" r="3" fill="#FFFFFF" />

          {/* Stud 5 */}
          <circle cx="510" cy="454" r="7" fill="#0EA5A4" filter="url(#glow)" />
          <circle cx="510" cy="454" r="3" fill="#FFFFFF" />
        </g>

        {/* --- 3. ACCIDENT VEHICLE SYMBOL --- */}
        <g transform="translate(285, 415) scale(0.9)" className="animate-bounce">
          <rect x="0" y="0" width="44" height="22" rx="6" fill="#1E293B" stroke="#EF4444" strokeWidth="2" />
          <circle cx="10" cy="22" r="4" fill="#0F172A" />
          <circle cx="34" cy="22" r="4" fill="#0F172A" />
          <path d="M 8 6 L 36 6" stroke="#EF4444" strokeWidth="2" />
        </g>

        {/* --- 4. WIRELESS LORA TRANSMISSION PATH (Stud -> Gateway) --- */}
        <path
          d="M 310 435 Q 280 320, 240 240"
          stroke="#0EA5A4"
          strokeWidth="3"
          strokeDasharray="6 6"
          className="animate-dash-line"
        />

        {/* Moving Signal Particles (LoRa) */}
        <circle cx="275" cy="337" r="4" fill="#06B6D4" filter="url(#glow)" className="animate-pulse" />

        {/* --- 5. GATEWAY NODE (POLE & SOLAR) --- */}
        <g id="GatewayNode" className="cursor-pointer" onClick={() => setActiveNode("gateway")}>
          {/* Pole Base */}
          <line x1="240" y1="240" x2="240" y2="380" stroke="#64748B" strokeWidth="6" strokeLinecap="round" />
          {/* Solar Panel Box */}
          <rect x="215" y="210" width="50" height="30" rx="4" fill="#0EA5A4" stroke="#14B8A6" strokeWidth="2" />
          {/* Antenna */}
          <line x1="240" y1="210" x2="240" y2="180" stroke="#06B6D4" strokeWidth="3" />
          <circle cx="240" cy="176" r="6" fill="#06B6D4" filter="url(#glow)" />
          {/* Wave Pulses */}
          <circle cx="240" cy="176" r="16" stroke="#0EA5A4" strokeWidth="1.5" opacity="0.6" className="animate-ping" />

          <text x="240" y="402" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="bold">
            LoRa/4G Gateway (500m)
          </text>
        </g>

        {/* --- 6. GATEWAY -> CLOUD CONNECTION --- */}
        <path
          d="M 240 176 Q 300 90, 400 90"
          stroke="#06B6D4"
          strokeWidth="3.5"
          strokeDasharray="8 8"
          className="animate-dash-line"
        />

        {/* --- 7. CLOUD NODE --- */}
        <g id="CloudNode" transform="translate(350, 40)" className="cursor-pointer" onClick={() => setActiveNode("cloud")}>
          <rect x="0" y="0" width="120" height="70" rx="20" fill="url(#tealGlow)" filter="url(#glow)" />
          <rect x="2" y="2" width="116" height="66" rx="18" fill="#FFFFFF" opacity="0.95" />
          <text x="60" y="32" textAnchor="middle" fill="#0EA5A4" fontSize="13" fontWeight="bold">
            Smart Cloud
          </text>
          <text x="60" y="48" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="semibold">
            Firestore & AI Engine
          </text>
        </g>

        {/* --- 8. CLOUD -> EMERGENCY RESPONDERS DISPATCH PATHS --- */}
        {/* Path to Hospital */}
        <path d="M 470 75 Q 600 80, 650 140" stroke="#0EA5A4" strokeWidth="2.5" strokeDasharray="6 6" />

        {/* Path to Police */}
        <path d="M 410 110 Q 480 200, 560 250" stroke="#0EA5A4" strokeWidth="2.5" strokeDasharray="6 6" />

        {/* Path to Ambulance */}
        <path d="M 370 110 Q 520 280, 680 340" stroke="#EF4444" strokeWidth="3" strokeDasharray="6 6" className="animate-dash-line" />

        {/* --- 9. EMERGENCY RESPONDER NODES --- */}
        {/* Hospital Card */}
        <g id="HospitalNode" transform="translate(610, 120)" className="cursor-pointer" onClick={() => setActiveNode("hospital")}>
          <rect x="0" y="0" width="140" height="60" rx="16" fill="#FFFFFF" stroke="#0EA5A4" strokeWidth="2" filter="url(#glow)" />
          <circle cx="26" cy="30" r="16" fill="#E6FAF7" />
          <text x="26" y="35" textAnchor="middle" fill="#0EA5A4" fontSize="16" fontWeight="bold">+</text>
          <text x="52" y="28" fill="#0F172A" fontSize="12" fontWeight="bold">Trauma Hospital</text>
          <text x="52" y="42" fill="#10B981" fontSize="10" fontWeight="bold">ICU Reserved (3.2m)</text>
        </g>

        {/* Police Patrol Card */}
        <g id="PoliceNode" transform="translate(540, 230)" className="cursor-pointer" onClick={() => setActiveNode("police")}>
          <rect x="0" y="0" width="130" height="52" rx="14" fill="#FFFFFF" stroke="#06B6D4" strokeWidth="2" />
          <circle cx="22" cy="26" r="13" fill="#ECFEFF" />
          <text x="22" y="30" textAnchor="middle" fill="#06B6D4" fontSize="12" fontWeight="bold">P</text>
          <text x="44" y="24" fill="#0F172A" fontSize="11" fontWeight="bold">Police Patrol</text>
          <text x="44" y="38" fill="#64748B" fontSize="9" fontWeight="semibold">Green Corridor</text>
        </g>

        {/* Smart Ambulance Card */}
        <g id="AmbulanceNode" transform="translate(620, 320)" className="cursor-pointer" onClick={() => setActiveNode("ambulance")}>
          <rect x="0" y="0" width="150" height="64" rx="16" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2" filter="url(#glow)" />
          <circle cx="28" cy="32" r="18" fill="#FEE2E2" />
          <text x="28" y="38" textAnchor="middle" fill="#EF4444" fontSize="16">🚑</text>
          <text x="56" y="28" fill="#0F172A" fontSize="12" fontWeight="bold">ALS Ambulance</text>
          <text x="56" y="44" fill="#EF4444" fontSize="10" fontWeight="bold">Dispatched (ETA 3.2m)</text>
        </g>

        {/* Signal Flow Status Banner overlay */}
        <g transform="translate(50, 40)">
          <rect x="0" y="0" width="220" height="38" rx="12" fill="rgba(255, 255, 255, 0.9)" stroke="#D9F3F1" strokeWidth="1.5" />
          <circle cx="20" cy="19" r="5" fill="#10B981" className="animate-ping" />
          <circle cx="20" cy="19" r="4" fill="#10B981" />
          <text x="34" y="23" fill="#0F172A" fontSize="11" fontWeight="bold">
            Live Mesh Status: OPTIMAL
          </text>
        </g>
      </svg>

      {/* Floating Node Specs Drawer / Info Pill */}
      {activeNode && (
        <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3 rounded-2xl border border-teal-200 shadow-xl flex items-center justify-between animate-in fade-in slide-in-from-bottom-2">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-teal-100 flex items-center justify-center text-teal-700">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 capitalize">{activeNode} Component Active</p>
              <p className="text-[11px] text-slate-500">Auto-transmitting sensor coordinates to emergency queue</p>
            </div>
          </div>
          <button
            onClick={() => setActiveNode(null)}
            className="text-xs font-bold text-teal-600 bg-teal-50 px-2.5 py-1 rounded-lg hover:bg-teal-100"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Bottom Sub-legend */}
      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 pt-2 border-t border-teal-50/80">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-teal-500 inline-block animate-pulse" />
          Smart Stud (10m)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 inline-block" />
          LoRa Gateway (500m)
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
          Emergency Dispatch
        </span>
      </div>
    </div>
  );
};
