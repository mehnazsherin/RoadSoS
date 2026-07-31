"use client";

import React from "react";
import { motion } from "framer-motion";
import { ADVANTAGES_DATA } from "../../data/mockData";
import { DynamicIcon } from "../ui/DynamicIcon";
import { Award } from "lucide-react";

export const AdvantagesSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 relative bg-gradient-to-b from-transparent via-teal-50/20 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200">
            <Award className="w-3.5 h-3.5 text-teal-600" />
            <span>Why Smart RoadSOS Wins</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Key Operational <span className="gradient-text">Advantages</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Engineered from the ground up to solve real-world highway emergency dispatch bottlenecks with unmatched affordability and speed.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ADVANTAGES_DATA.map((item, idx) => (
            <motion.div
              key={item.id}
              className="glass-card rounded-3xl p-6 glass-card-hover border border-teal-100 flex flex-col justify-between"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center border border-teal-100">
                    <DynamicIcon name={item.iconName} className="w-6 h-6" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-teal-100 text-teal-800">
                    {item.highlight}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
