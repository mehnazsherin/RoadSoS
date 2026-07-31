"use client";

import React from "react";
import { motion } from "framer-motion";
import { FUTURE_SCOPE_DATA } from "../../data/mockData";
import { DynamicIcon } from "../ui/DynamicIcon";
import { Rocket } from "lucide-react";

export const FutureScopeSection: React.FC = () => {
  return (
    <section id="future-scope" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200">
            <Rocket className="w-3.5 h-3.5 text-teal-600" />
            <span>Next Generation Innovations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Future Scope &amp; <span className="gradient-text">AI Roadmap</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Extending the intelligent road stud mesh into smart city AI vision, drone medical dispatch, pothole mapping, and automated signal override networks.
          </p>
        </div>

        {/* Future Scope Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FUTURE_SCOPE_DATA.map((item, idx) => (
            <motion.div
              key={item.id}
              className="glass-card rounded-3xl p-6 glass-card-hover border border-teal-100 flex flex-col justify-between"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-cyan-50 text-cyan-600 flex items-center justify-center border border-cyan-100 mb-4">
                  <DynamicIcon name={item.iconName} className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">{item.description}</p>
              </div>

              <div className="pt-3 border-t border-teal-100/70">
                <span className="inline-block px-2.5 py-1 rounded-xl text-[10px] font-extrabold bg-cyan-50 text-cyan-800 border border-cyan-200">
                  {item.impact}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
