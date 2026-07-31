"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, LayoutDashboard, ShieldCheck, Clock, Zap, Sparkles, ChevronDown } from "lucide-react";
import { HeroIllustrationSVG } from "./HeroIllustrationSVG";

interface HeroSectionProps {
  onOpenDashboard: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenDashboard }) => {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden min-h-screen flex items-center">
      {/* Dot-grid texture overlay */}
      <div className="absolute inset-0 hero-dot-grid pointer-events-none -z-10 opacity-60" />

      {/* Animated floating gradient blobs */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-teal-300/25 rounded-full blur-3xl pointer-events-none -z-10 animate-blob" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-cyan-300/20 rounded-full blur-3xl pointer-events-none -z-10 animate-blob animation-delay-2000" />
      <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none -z-10 animate-blob animation-delay-4000" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column — Text Content */}
          <motion.div
            className="lg:col-span-6 flex flex-col items-start space-y-7"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Premium Pill Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs font-bold bg-gradient-to-r from-teal-50 to-cyan-50 text-teal-700 border border-teal-200 shadow-sm btn-pulse"
            >
              <Sparkles className="w-4 h-4 text-teal-500" />
              <span>Smart India Hackathon Final Project — IoT Smart City</span>
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-ping" />
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              className="text-4xl sm:text-5xl lg:text-[3.4rem] xl:text-6xl font-black text-slate-900 tracking-tight leading-[1.08]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              Transforming Ordinary Road Studs into{" "}
              <span className="gradient-text">Intelligent Life-Saving Networks</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              className="text-lg text-slate-600 leading-relaxed max-w-xl"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              Smart RoadSOS automatically detects road accidents using IoT-enabled smart road studs and instantly alerts hospitals, ambulances, and emergency responders through a cloud-connected gateway.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap items-center gap-4 pt-1 w-full sm:w-auto"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              <a
                href="#innovation"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full text-sm font-bold text-teal-800 bg-white border-2 border-teal-200 hover:border-teal-500 hover:bg-teal-50/80 shadow-sm hover:shadow-md transition-all group"
              >
                <span>Explore Project</span>
                <ArrowRight className="w-4 h-4 text-teal-600 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={onOpenDashboard}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full text-sm font-bold text-white bg-gradient-to-r from-teal-500 via-teal-600 to-cyan-500 hover:opacity-95 shadow-lg shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-500/45 hover:-translate-y-0.5 active:translate-y-0 transition-all"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>View Live Dashboard</span>
              </button>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              className="pt-6 grid grid-cols-3 gap-5 border-t border-teal-100/90 w-full max-w-lg"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 border border-teal-100 shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">&lt; 4.2 min</p>
                  <p className="text-[11px] text-slate-500 font-medium">Response Time</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-cyan-50 flex items-center justify-center text-cyan-600 border border-cyan-100 shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">LoRa Mesh</p>
                  <p className="text-[11px] text-slate-500 font-medium">Sub-GHz Radio</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100 shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">85% Lower</p>
                  <p className="text-[11px] text-slate-500 font-medium">Deploy Cost</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column — Animated SVG Illustration */}
          <motion.div
            className="lg:col-span-6 w-full"
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <HeroIllustrationSVG />
          </motion.div>
        </div>

        {/* Scroll Cue Arrow */}
        <motion.div
          className="flex justify-center mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <a href="#about" className="flex flex-col items-center gap-1.5 text-slate-400 hover:text-teal-600 transition-colors group">
            <span className="text-[11px] font-semibold tracking-wider uppercase">Scroll to explore</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
