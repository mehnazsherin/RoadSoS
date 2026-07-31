"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Server, Cpu, Radio, Shield, Sparkles, Layers, ArrowRight } from "lucide-react";

export const CoverageSection: React.FC = () => {
  const [activeCluster, setActiveCluster] = useState<number>(1);

  const clusters = [
    { id: 1, name: "Cluster 1 (KM 0 - 0.5)", studs: 50, gateway: "GW-01 (Silk Board)", status: "Active Mesh", coverage: "500m Highway" },
    { id: 2, name: "Cluster 2 (KM 0.5 - 1.0)", studs: 50, gateway: "GW-02 (Flyover West)", status: "Active Mesh", coverage: "500m Highway" },
    { id: 3, name: "Cluster 3 (KM 1.0 - 1.5)", studs: 50, gateway: "GW-03 (MG Road)", status: "Active Mesh", coverage: "500m Highway" },
  ];

  return (
    <section id="coverage" className="py-20 md:py-28 relative bg-gradient-to-b from-transparent via-cyan-50/20 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200">
            <Layers className="w-3.5 h-3.5 text-teal-600" />
            <span>Highway Deployment Visualization</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Infinite Highway <span className="gradient-text">Coverage &amp; Expansion</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Smart road studs positioned every 10 meters report to a master gateway every 500 meters, enabling effortless scaling across thousands of highway kilometers.
          </p>
        </div>

        {/* Animated Highway Simulation Canvas */}
        <div className="glass-card rounded-3xl p-8 border border-teal-200 shadow-xl overflow-hidden mb-12">
          {/* Top Control Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 pb-4 border-b border-teal-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-teal-500 text-white flex items-center justify-center font-bold text-sm shadow-md">
                <Radio className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Highway Mesh Simulation</h3>
                <p className="text-xs text-slate-500">Stud Spacing: 10m | Gateway Spacing: 500m</p>
              </div>
            </div>

            {/* Cluster Selector Tabs */}
            <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-2xl border border-slate-200">
              {clusters.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCluster(c.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    activeCluster === c.id
                      ? "bg-white text-teal-700 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Cluster {c.id}
                </button>
              ))}
            </div>
          </div>

          {/* Animated Highway Track */}
          <div className="relative py-12 px-4 bg-slate-900 rounded-2xl overflow-x-auto shadow-inner border border-slate-800">
            {/* Ambient Highway Glow */}
            <div className="absolute top-1/2 left-0 right-0 h-16 bg-teal-500/10 blur-xl -translate-y-1/2" />

            {/* Dashed Lanes */}
            <div className="min-w-[800px] relative flex flex-col justify-center gap-8 py-4">
              {/* Road Asphalt */}
              <div className="h-28 bg-slate-800 rounded-xl relative flex items-center justify-between px-6 border-y-2 border-slate-700">
                {/* Yellow Center Dashed Line */}
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-yellow-400/80 stroke-dash opacity-90" />

                {/* Sensor Stud Nodes (Every 10m representation) */}
                <div className="absolute top-3 left-4 right-4 flex justify-between items-center">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="flex flex-col items-center group cursor-pointer">
                      <div className="w-3.5 h-3.5 rounded-full bg-teal-400 border border-white shadow-xs group-hover:scale-150 transition-transform animate-pulse" />
                      <span className="text-[8px] font-bold text-teal-200 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        Stud #{i * 3 + 1}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Bottom Row Stud Nodes */}
                <div className="absolute bottom-3 left-4 right-4 flex justify-between items-center">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="flex flex-col items-center group cursor-pointer">
                      <div className="w-3.5 h-3.5 rounded-full bg-teal-400 border border-white shadow-xs group-hover:scale-150 transition-transform animate-pulse" />
                    </div>
                  ))}
                </div>

                {/* Cluster Gateway Towers (Every 500m) */}
                <div className="absolute top-1/2 left-10 -translate-y-1/2 z-10 flex flex-col items-center">
                  <div className="w-12 h-12 rounded-2xl bg-teal-500 text-white flex items-center justify-center font-bold text-xs shadow-lg shadow-teal-500/50 ring-4 ring-slate-900">
                    GW-01
                  </div>
                  <span className="text-[9px] font-bold text-teal-300 mt-1">Gateway #1</span>
                </div>

                <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500 text-white flex items-center justify-center font-bold text-xs shadow-lg shadow-cyan-500/50 ring-4 ring-slate-900">
                    GW-02
                  </div>
                  <span className="text-[9px] font-bold text-cyan-300 mt-1">Gateway #2</span>
                </div>

                <div className="absolute top-1/2 right-10 -translate-y-1/2 z-10 flex flex-col items-center">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center font-bold text-xs shadow-lg shadow-emerald-500/50 ring-4 ring-slate-900">
                    GW-03
                  </div>
                  <span className="text-[9px] font-bold text-emerald-300 mt-1">Gateway #3</span>
                </div>
              </div>
            </div>
          </div>

          {/* Cluster Details Footer Info */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {clusters.map((c) => (
              <div
                key={c.id}
                className={`p-4 rounded-2xl border transition-all ${
                  activeCluster === c.id
                    ? "bg-teal-50 border-teal-300 shadow-sm"
                    : "bg-white border-teal-100"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-900">{c.name}</span>
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-teal-100 text-teal-800">
                    {c.status}
                  </span>
                </div>
                <p className="text-xs text-slate-600">50 Smart Studs | Master {c.gateway}</p>
              </div>
            ))}
          </div>

          {/* Infinite Expansion Banner */}
          <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-500 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-yellow-300 shrink-0" />
              <div>
                <h4 className="text-sm font-bold">Unlimited Highway Expansion Ready</h4>
                <p className="text-xs text-teal-100">Add 100+ clusters seamlessly without network reconfiguration.</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs font-extrabold bg-white/20 px-4 py-2 rounded-xl backdrop-blur-md">
              <span>Next Cluster (KM 1.5+)</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
