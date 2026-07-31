"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Code2, Radio, Server, Layers, Shield, Sparkles, Database } from "lucide-react";

export const TechStackSection: React.FC = () => {
  const hardwareStack = [
    { name: "ESP32", desc: "Dual-Core 240MHz MCU", icon: Cpu, color: "text-teal-600 bg-teal-50 border-teal-200" },
    { name: "NEO-6M GPS", desc: "Sub-2.5m Precision", icon: Radio, color: "text-cyan-600 bg-cyan-50 border-cyan-200" },
    { name: "SX1276 LoRa", desc: "868MHz Sub-GHz Mesh", icon: Server, color: "text-emerald-600 bg-emerald-50 border-emerald-200" },
    { name: "SIM800L GSM", desc: "4G LTE Gateway Modems", icon: Radio, color: "text-sky-600 bg-sky-50 border-sky-200" },
    { name: "Piezo & MPU6050", desc: "Acoustic + 6-Axis Motion", icon: Shield, color: "text-rose-600 bg-rose-50 border-rose-200" },
    { name: "Solar + LiFePO4", desc: "Continuous Renewable Power", icon: Sparkles, color: "text-amber-600 bg-amber-50 border-amber-200" },
  ];

  const softwareStack = [
    { name: "Next.js 15", desc: "App Router & Server Components", icon: Code2, color: "text-slate-900 bg-slate-100 border-slate-300" },
    { name: "TypeScript", desc: "Type-Safe Application Logic", icon: Code2, color: "text-blue-600 bg-blue-50 border-blue-200" },
    { name: "Firebase", desc: "Firestore Real-time DB & Auth", icon: Database, color: "text-amber-600 bg-amber-50 border-amber-200" },
    { name: "Tailwind CSS", desc: "Modern Glassmorphic Utility Engine", icon: Layers, color: "text-teal-600 bg-teal-50 border-teal-200" },
    { name: "React Leaflet", desc: "Interactive Incident Map Engine", icon: Radio, color: "text-emerald-600 bg-emerald-50 border-emerald-200" },
    { name: "Framer Motion", desc: "Fluid 60FPS UI Animations", icon: Sparkles, color: "text-cyan-600 bg-cyan-50 border-cyan-200" },
  ];

  return (
    <section id="technology" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200">
            <Code2 className="w-3.5 h-3.5 text-teal-600" />
            <span>Robust Tech Ecosystem</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Powered by <span className="gradient-text">Cutting-Edge Hardware &amp; Software</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Built using modern full-stack web standards and battle-tested embedded wireless modules for maximum reliability and zero downtime.
          </p>
        </div>

        {/* Hardware & Software Tabs / Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Hardware Column */}
          <div className="glass-card rounded-3xl p-8 border border-teal-200 space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-teal-100">
              <div className="w-10 h-10 rounded-2xl bg-teal-500 text-white flex items-center justify-center font-bold">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Embedded Hardware Stack</h3>
                <p className="text-xs text-slate-500">IoT Sensors, Microcontrollers &amp; Radio Transceivers</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {hardwareStack.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <motion.div
                    key={item.name}
                    className="p-4 rounded-2xl bg-white border border-teal-100 flex items-center gap-3 hover:border-teal-400 hover:shadow-md transition-all cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${item.color}`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{item.name}</h4>
                      <p className="text-[11px] text-slate-500">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Software Column */}
          <div className="glass-card rounded-3xl p-8 border border-teal-200 space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-teal-100">
              <div className="w-10 h-10 rounded-2xl bg-cyan-500 text-white flex items-center justify-center font-bold">
                <Code2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Software &amp; Cloud Stack</h3>
                <p className="text-xs text-slate-500">Next.js 15, Recharts, Firestore &amp; Map Engine</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {softwareStack.map((item, idx) => {
                const IconComp = item.icon;
                return (
                  <motion.div
                    key={item.name}
                    className="p-4 rounded-2xl bg-white border border-teal-100 flex items-center gap-3 hover:border-cyan-400 hover:shadow-md transition-all cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${item.color}`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{item.name}</h4>
                      <p className="text-[11px] text-slate-500">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
