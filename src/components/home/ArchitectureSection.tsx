"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ARCHITECTURE_BLOCKS } from "../../data/mockData";
import { ArchitectureBlock } from "../../types";
import { ArrowRight, Cpu, Radio, Server, Cloud, Hospital as HospitalIcon, Shield, Ambulance, X, Check, Activity, Zap, Info } from "lucide-react";

export const ArchitectureSection: React.FC = () => {
  const [selectedBlock, setSelectedBlock] = useState<ArchitectureBlock | null>(null);

  const getBlockIcon = (id: string) => {
    switch (id) {
      case "sensor-node":
        return <Cpu className="w-6 h-6 text-teal-600" />;
      case "lora":
        return <Radio className="w-6 h-6 text-cyan-600" />;
      case "gateway-node":
        return <Server className="w-6 h-6 text-teal-600" />;
      case "cloud":
        return <Cloud className="w-6 h-6 text-sky-600" />;
      case "hospital":
        return <HospitalIcon className="w-6 h-6 text-teal-600" />;
      case "police":
        return <Shield className="w-6 h-6 text-cyan-600" />;
      case "ambulance":
        return <Ambulance className="w-6 h-6 text-rose-600" />;
      default:
        return <Activity className="w-6 h-6 text-teal-600" />;
    }
  };

  return (
    <section id="architecture" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200">
            <Zap className="w-3.5 h-3.5 text-teal-600" />
            <span>Interactive Flow Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            End-to-End <span className="gradient-text">Emergency Response Pipeline</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Hover over any block to inspect real-time data flow. Click any node to open full hardware, wireless protocol, and latency specifications.
          </p>
        </div>

        {/* Interactive Architecture Flowchart */}
        <div className="relative glass-card rounded-3xl p-6 sm:p-10 border border-teal-200 shadow-xl overflow-x-auto">
          <div className="min-w-[900px] flex items-center justify-between gap-2 py-4">
            {ARCHITECTURE_BLOCKS.map((block, index) => (
              <React.Fragment key={block.id}>
                {/* Flow Node Block */}
                <motion.div
                  onClick={() => setSelectedBlock(block)}
                  className={`flex flex-col items-center cursor-pointer group p-4 rounded-2xl transition-all duration-300 ${
                    selectedBlock?.id === block.id
                      ? "bg-teal-500 text-white shadow-lg shadow-teal-500/30 scale-105"
                      : "bg-white text-slate-900 border border-teal-100 hover:border-teal-400 hover:shadow-md hover:-translate-y-1"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-3 transition-colors ${
                      selectedBlock?.id === block.id
                        ? "bg-white/20 text-white"
                        : "bg-teal-50 text-teal-600 group-hover:bg-teal-100"
                    }`}
                  >
                    {getBlockIcon(block.id)}
                  </div>
                  <h4 className={`text-xs font-bold text-center mb-1 ${selectedBlock?.id === block.id ? "text-white" : "text-slate-900"}`}>
                    {block.title.split("(")[0]}
                  </h4>
                  <span className={`text-[10px] font-semibold ${selectedBlock?.id === block.id ? "text-teal-100" : "text-slate-500"}`}>
                    {block.latency}
                  </span>
                </motion.div>

                {/* Arrow Connector */}
                {index < ARCHITECTURE_BLOCKS.length - 1 && (
                  <div className="flex flex-col items-center justify-center shrink-0">
                    <ArrowRight className="w-5 h-5 text-teal-400 animate-pulse" />
                    <span className="text-[9px] font-bold text-teal-600 uppercase tracking-tighter">
                      {index === 0 ? "Mesh" : index === 1 ? "Gateway" : index === 2 ? "4G LTE" : "API"}
                    </span>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-teal-100/70 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1.5 font-semibold text-teal-700">
              <Info className="w-4 h-4" /> Click any architecture block to view technical specs panel
            </span>
            <span className="font-bold text-slate-700">Total System Latency: &lt; 850 ms</span>
          </div>
        </div>

        {/* Side Panel Drawer Modal for Component Specifications */}
        <AnimatePresence>
          {selectedBlock && (
            <motion.div
              className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex justify-end"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBlock(null)}
            >
              <motion.div
                className="w-full max-w-lg bg-white h-full shadow-2xl p-8 overflow-y-auto border-l border-teal-200 flex flex-col justify-between"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div>
                  {/* Drawer Header */}
                  <div className="flex items-center justify-between pb-6 border-b border-teal-100">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center border border-teal-200">
                        {getBlockIcon(selectedBlock.id)}
                      </div>
                      <div>
                        <h3 className="text-xl font-black text-slate-900">{selectedBlock.title}</h3>
                        <p className="text-xs font-bold text-teal-600">{selectedBlock.subtitle}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedBlock(null)}
                      className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Summary */}
                  <div className="py-6 border-b border-teal-100 space-y-2">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Overview</p>
                    <p className="text-sm text-slate-700 leading-relaxed font-medium">{selectedBlock.summary}</p>
                  </div>

                  {/* Key Metrics Grid */}
                  <div className="py-6 border-b border-teal-100 grid grid-cols-2 gap-4">
                    <div className="p-3 rounded-2xl bg-teal-50/60 border border-teal-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Primary Protocol</p>
                      <p className="text-xs font-bold text-teal-900 mt-1">{selectedBlock.protocol}</p>
                    </div>

                    <div className="p-3 rounded-2xl bg-cyan-50/60 border border-cyan-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Latency</p>
                      <p className="text-xs font-bold text-cyan-900 mt-1">{selectedBlock.latency}</p>
                    </div>

                    <div className="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-100 col-span-2">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Power Consumption</p>
                      <p className="text-xs font-bold text-emerald-900 mt-1">{selectedBlock.powerConsumption}</p>
                    </div>
                  </div>

                  {/* Specifications List */}
                  <div className="py-6 space-y-3">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Technical Specifications</p>
                    <ul className="space-y-2.5">
                      {selectedBlock.specs.map((spec, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                          <Check className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="pt-6 border-t border-teal-100">
                  <button
                    onClick={() => setSelectedBlock(null)}
                    className="w-full py-3 rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-xs font-bold shadow-md hover:opacity-95"
                  >
                    Close Specs Drawer
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
