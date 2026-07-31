"use client";

import React from "react";
import { motion } from "framer-motion";
import { HARDWARE_COMPONENTS } from "../../data/mockData";
import { DynamicIcon } from "../ui/DynamicIcon";
import { Cpu, Tag, Check, Shield } from "lucide-react";

export const HardwareSection: React.FC = () => {
  return (
    <section id="hardware" className="py-20 md:py-28 relative bg-gradient-to-b from-transparent via-teal-50/20 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200">
            <Cpu className="w-3.5 h-3.5 text-teal-600" />
            <span>Industrial Hardware Specification</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Embedded <span className="gradient-text">Hardware Components</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            High-grade, cost-optimized IoT component selection engineered for extreme highway durability, weatherproofing, and multi-year battery lifespans.
          </p>
        </div>

        {/* Hardware Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HARDWARE_COMPONENTS.map((item, idx) => (
            <motion.div
              key={item.id}
              className="glass-card rounded-3xl p-6 glass-card-hover border border-teal-100/90 flex flex-col justify-between relative group overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              {/* Category Pill Tag */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center border border-teal-100 group-hover:bg-teal-500 group-hover:text-white transition-colors">
                  <DynamicIcon name={item.iconName} className="w-6 h-6" />
                </div>
                <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-700 border border-slate-200">
                  {item.category}
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-2 mb-4">
                <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-teal-600 transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>

              {/* Specs Pills */}
              <div className="space-y-3 pt-3 border-t border-teal-100/70 mb-4">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Specifications</p>
                <div className="flex flex-wrap gap-1.5">
                  {item.specs.map((spec, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-xl text-[11px] font-semibold bg-teal-50/80 text-teal-900 border border-teal-100 flex items-center gap-1"
                    >
                      <Check className="w-3 h-3 text-teal-600" />
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* Price & Footer */}
              <div className="pt-4 border-t border-teal-100/70 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500">Estimated Unit Cost</span>
                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 font-extrabold text-sm">
                  <Tag className="w-3.5 h-3.5 text-teal-600" />
                  <span>{item.price}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
