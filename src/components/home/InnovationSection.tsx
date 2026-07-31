"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { XCircle, CheckCircle2, Zap, Radio, Layers, Server, Sparkles, DollarSign, ShieldAlert, Cpu } from "lucide-react";

export const InnovationSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"comparison" | "diagram">("comparison");

  return (
    <section id="innovation" className="py-20 md:py-28 relative bg-gradient-to-b from-transparent via-teal-50/30 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>Key Engineering Innovation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Cluster-Based <span className="gradient-text">Smart Road Stud Architecture</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Traditional IoT highway systems fail due to extreme hardware costs ($150+ per stud with dedicated GPS &amp; GSM). Smart RoadSOS revolutionizes this with shared cluster gateways and Sub-GHz LoRa mesh.
          </p>
        </div>

        {/* Comparison Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Traditional System Card */}
          <motion.div
            className="glass-card rounded-3xl p-8 border-2 border-rose-200 bg-white/90 relative overflow-hidden"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-rose-500 text-white font-extrabold text-xs rounded-bl-2xl">
              Traditional IoT System
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center border border-rose-200">
                <XCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Standalone Per-Stud System</h3>
                <p className="text-xs text-rose-600 font-semibold">High Expense &amp; Power Bottleneck</p>
              </div>
            </div>

            <ul className="space-y-4">
              <li className="flex items-start gap-3 p-3 rounded-2xl bg-rose-50/50 border border-rose-100">
                <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Every Road Stud has individual GPS &amp; GSM</h4>
                  <p className="text-xs text-slate-500">Requires expensive cellular micro-SIM and GPS receiver inside every single stud.</p>
                </div>
              </li>

              <li className="flex items-start gap-3 p-3 rounded-2xl bg-rose-50/50 border border-rose-100">
                <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">High Cost ($150+ / Stud)</h4>
                  <p className="text-xs text-slate-500">Prohibitive deployment cost for multi-kilometer highway stretches.</p>
                </div>
              </li>

              <li className="flex items-start gap-3 p-3 rounded-2xl bg-rose-50/50 border border-rose-100">
                <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">High Power Consumption</h4>
                  <p className="text-xs text-slate-500">GSM cellular modems drain battery quickly in dark winter conditions.</p>
                </div>
              </li>

              <li className="flex items-start gap-3 p-3 rounded-2xl bg-rose-50/50 border border-rose-100">
                <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Complex SIM Maintenance</h4>
                  <p className="text-xs text-slate-500">Managing thousands of active SIM cards, data plans, and cellular contracts.</p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Smart RoadSOS System Card */}
          <motion.div
            className="glass-card rounded-3xl p-8 border-2 border-teal-300 bg-gradient-to-br from-white via-teal-50/30 to-cyan-50/40 relative overflow-hidden shadow-xl shadow-teal-500/10"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-extrabold text-xs rounded-bl-2xl shadow-sm">
              Smart RoadSOS Architecture
            </div>

            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-teal-500 text-white flex items-center justify-center shadow-md shadow-teal-500/20">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Cluster Gateway Architecture</h3>
                <p className="text-xs text-teal-700 font-bold">Ultra-Low Cost &amp; High Scalability</p>
              </div>
            </div>

            <ul className="space-y-4">
              <li className="flex items-start gap-3 p-3 rounded-2xl bg-white border border-teal-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">One Gateway per 500 Meters (50 Studs)</h4>
                  <p className="text-xs text-slate-600">Only 1 central master pole per 500m contains GPS and GSM cellular modem.</p>
                </div>
              </li>

              <li className="flex items-start gap-3 p-3 rounded-2xl bg-white border border-teal-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Shared GPS &amp; Shared GSM Cellular</h4>
                  <p className="text-xs text-slate-600">Individual studs do not require GPS or GSM, reducing stud hardware cost to ~$18.</p>
                </div>
              </li>

              <li className="flex items-start gap-3 p-3 rounded-2xl bg-white border border-teal-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Sub-GHz LoRa Mesh Communication</h4>
                  <p className="text-xs text-slate-600">Ultra-low power radio sends shock telemetry to the gateway with sub-50ms latency.</p>
                </div>
              </li>

              <li className="flex items-start gap-3 p-3 rounded-2xl bg-white border border-teal-100 shadow-sm">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Scalable &amp; Zero SIM Overhead</h4>
                  <p className="text-xs text-slate-600">Only 2 SIM cards per highway kilometer instead of 100+ SIM cards.</p>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Animated Visual Comparison Diagram */}
        <motion.div
          className="glass-card rounded-3xl p-8 border border-teal-200"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 border-b border-teal-100 pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Cluster Mesh Topology Diagram</h3>
              <p className="text-xs text-slate-500">Visualizing 500m cluster node mapping with central master gateway</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-600">Legend:</span>
              <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-teal-100 text-teal-800">Stud (LoRa)</span>
              <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold bg-cyan-100 text-cyan-800">Gateway (GPS+GSM)</span>
            </div>
          </div>

          <div className="relative w-full overflow-x-auto py-6">
            <div className="min-w-[650px] flex items-center justify-between gap-4 px-6 relative">
              {/* Highway Line background */}
              <div className="absolute top-1/2 left-8 right-8 h-3 bg-slate-800 rounded-full -translate-y-1/2 -z-10 flex items-center justify-around px-4">
                <div className="h-0.5 w-full bg-yellow-400 stroke-dash" />
              </div>

              {/* Cluster 1 Stud Nodes */}
              <div className="flex items-center gap-3">
                {[1, 2, 3].map((num) => (
                  <div key={num} className="flex flex-col items-center gap-1 group cursor-pointer">
                    <div className="w-9 h-9 rounded-2xl bg-teal-500 text-white flex items-center justify-center font-bold text-xs shadow-md group-hover:scale-110 transition-transform">
                      #{num}
                    </div>
                    <span className="text-[10px] font-bold text-slate-600">10m Stud</span>
                  </div>
                ))}
              </div>

              {/* LoRa Signal Arrow */}
              <div className="flex flex-col items-center text-teal-600 font-bold text-[10px]">
                <Radio className="w-4 h-4 animate-pulse" />
                <span>LoRa Radio</span>
              </div>

              {/* MASTER GATEWAY NODE */}
              <div className="flex flex-col items-center gap-1 z-10">
                <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-teal-500 to-cyan-500 text-white flex flex-col items-center justify-center font-extrabold text-xs shadow-xl shadow-teal-500/30 ring-4 ring-white animate-pulse">
                  <Server className="w-6 h-6 mb-0.5" />
                  <span>GW-01</span>
                </div>
                <span className="text-xs font-black text-slate-900 bg-white px-2 py-0.5 rounded-lg border border-teal-200 shadow-xs">
                  Gateway (500m)
                </span>
                <span className="text-[10px] text-teal-700 font-bold">GPS + 4G LTE</span>
              </div>

              {/* LoRa Signal Arrow */}
              <div className="flex flex-col items-center text-teal-600 font-bold text-[10px]">
                <Radio className="w-4 h-4 animate-pulse" />
                <span>LoRa Radio</span>
              </div>

              {/* Cluster 2 Stud Nodes */}
              <div className="flex items-center gap-3">
                {[4, 5, 6].map((num) => (
                  <div key={num} className="flex flex-col items-center gap-1 group cursor-pointer">
                    <div className="w-9 h-9 rounded-2xl bg-teal-500 text-white flex items-center justify-center font-bold text-xs shadow-md group-hover:scale-110 transition-transform">
                      #{num}
                    </div>
                    <span className="text-[10px] font-bold text-slate-600">10m Stud</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
