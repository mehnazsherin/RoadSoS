"use client";

import React from "react";
import { motion } from "framer-motion";
import { AlertCircle, Clock, AlertTriangle, CheckCircle2, TrendingUp, ShieldAlert, Cpu, HeartPulse } from "lucide-react";
import { STATS_DATA } from "../../data/mockData";

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200">
            <HeartPulse className="w-3.5 h-3.5 text-teal-600" />
            <span>Understanding the Problem & Solution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Every Second Counts: <span className="gradient-text">The Golden Hour Crisis</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Over 1.3 million road accident fatalities occur globally every year. Over 50% of victims die not from the initial impact, but from delayed emergency dispatch.
          </p>
        </div>

        {/* Problem vs Golden Hour vs Smart RoadSOS Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Card 1: The Problem */}
          <motion.div
            className="glass-card rounded-3xl p-8 glass-card-hover border-t-4 border-t-rose-500 relative flex flex-col justify-between"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500 border border-rose-100 mb-6">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">The Problem Statement</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                Highway accidents in remote areas or late at night often go unnoticed for 20 to 45 minutes until a passing driver happens to spot the wreckage and dials emergency helpline numbers manually.
              </p>
            </div>
            <div className="pt-4 border-t border-rose-100/60 flex items-center gap-2 text-xs font-bold text-rose-600">
              <AlertTriangle className="w-4 h-4" />
              <span>Delayed Reporting = Loss of Human Life</span>
            </div>
          </motion.div>

          {/* Card 2: Golden Hour Importance */}
          <motion.div
            className="glass-card rounded-3xl p-8 glass-card-hover border-t-4 border-t-amber-500 relative flex flex-col justify-between"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600 border border-amber-100 mb-6">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Golden Hour Importance</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                The first 60 minutes after a traumatic injury is known as the "Golden Hour". Immediate medical intervention within this timeframe increases survival probability by over 80%.
              </p>
            </div>
            <div className="pt-4 border-t border-amber-100/60 flex items-center gap-2 text-xs font-bold text-amber-700">
              <TrendingUp className="w-4 h-4" />
              <span>80%+ Survival Rate inside Golden Hour</span>
            </div>
          </motion.div>

          {/* Card 3: Limitations of Existing Solutions */}
          <motion.div
            className="glass-card rounded-3xl p-8 glass-card-hover border-t-4 border-t-slate-400 relative flex flex-col justify-between"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-700 border border-slate-200 mb-6">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Existing Solution Limits</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                In-vehicle eCall systems require car owners to buy high-end luxury vehicles. Roadside cameras have line-of-sight dead zones and high maintenance costs ($50,000+/km).
              </p>
            </div>
            <div className="pt-4 border-t border-slate-200 flex items-center gap-2 text-xs font-bold text-slate-600">
              <AlertCircle className="w-4 h-4" />
              <span>Costly &amp; Leaves 90% Roads Unmonitored</span>
            </div>
          </motion.div>
        </div>

        {/* How Smart RoadSOS Solves It Highlight Box */}
        <motion.div
          className="glass-card rounded-3xl p-8 lg:p-10 border border-teal-200 bg-gradient-to-br from-white via-teal-50/40 to-cyan-50/30 mb-16 shadow-xl"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-100 text-teal-800">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                <span>The Smart RoadSOS Breakthrough</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Ubiquitous Road Stud Infrastructure Turned Intelligent
              </h3>
              <p className="text-slate-600 text-base leading-relaxed">
                By embedding low-cost tri-axial vibration, accelerometer, and acoustic sensors into standard passive cat-eye road studs placed every 10 meters, Smart RoadSOS creates an invisible, continuous accident detection grid along any highway without requiring vehicle-side hardware.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <div className="flex items-center gap-3 p-3 bg-white rounded-2xl border border-teal-100 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-teal-500 text-white flex items-center justify-center shrink-0">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Multi-Sensor Mesh</h4>
                  <p className="text-xs text-slate-500">Piezo + MPU6050 + Acoustic</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-white rounded-2xl border border-teal-100 shadow-sm">
                <div className="w-10 h-10 rounded-xl bg-cyan-500 text-white flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Instant Alert Pipeline</h4>
                  <p className="text-xs text-slate-500">Sub-second cloud dispatch</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Animated Statistic Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS_DATA.map((stat, idx) => (
            <motion.div
              key={stat.id}
              className="glass-card rounded-3xl p-6 border border-teal-100 text-center glass-card-hover"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
            >
              <div className="inline-block px-2.5 py-1 rounded-full text-[11px] font-bold bg-teal-50 text-teal-700 border border-teal-200 mb-3">
                {stat.change}
              </div>
              <p className="text-4xl font-black text-slate-900 gradient-text mb-1">{stat.value}</p>
              <p className="text-sm font-bold text-slate-800 mb-1">{stat.label}</p>
              <p className="text-xs text-slate-500">{stat.subtext}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
