"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Zap, Radio, CheckCircle2, Navigation, Cloud, LayoutDashboard, Hospital as HospitalIcon, Ambulance, ShieldCheck, Clock } from "lucide-react";

export const TimelineSection: React.FC = () => {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  const steps = [
    { step: 1, title: "Accident Occurs", desc: "Vehicle impact occurs against highway guardrail or stud cluster.", icon: AlertTriangle, latency: "0 ms" },
    { step: 2, title: "Sensor Detects Vibration", desc: "Piezoelectric element & MPU6050 detect 8g+ shock wave & acoustic noise.", icon: Zap, latency: "< 5 ms" },
    { step: 3, title: "LoRa Communication", desc: "Stud transmits encrypted sub-GHz telemetry packet to neighboring nodes.", icon: Radio, latency: "< 50 ms" },
    { step: 4, title: "Gateway Verifies", desc: "Master Gateway correlates multi-stud shock patterns to filter false alarms.", icon: CheckCircle2, latency: "< 120 ms" },
    { step: 5, title: "GPS Attached", desc: "NEO-6M GPS embeds precise latitude, longitude, and highway kilometer marker.", icon: Navigation, latency: "< 180 ms" },
    { step: 6, title: "Cloud Update", desc: "Gateway uploads telemetry via 4G GSM MQTT to Firebase Cloud database.", icon: Cloud, latency: "< 350 ms" },
    { step: 7, title: "Dashboard Alert", desc: "Live incident pin pops up instantly on central emergency command room map.", icon: LayoutDashboard, latency: "< 450 ms" },
    { step: 8, title: "Hospital Notification", desc: "Nearest level-1 trauma center receives victim injury severity risk code.", icon: HospitalIcon, latency: "< 600 ms" },
    { step: 9, title: "Ambulance Dispatched", desc: "Automated dispatch routes nearest ALS ambulance directly to exact GPS coordinates.", icon: Ambulance, latency: "< 1.2 mins" },
    { step: 10, title: "Emergency Response", desc: "First responders arrive on site during the Golden Hour window.", icon: ShieldCheck, latency: "< 4.2 mins total" },
  ];

  return (
    <section id="process" className="py-20 md:py-28 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200">
            <Clock className="w-3.5 h-3.5 text-teal-600" />
            <span>Sequence of Operations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            10-Step <span className="gradient-text">Automated Incident Workflow</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            From physical crash impact to ambulance arrival on site: how Smart RoadSOS automates the entire emergency chain under 4.2 minutes.
          </p>
        </div>

        {/* Vertical Interactive Timeline */}
        <div className="relative">
          {/* Vertical Center Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-teal-200 via-cyan-400 to-emerald-400 rounded-full -translate-x-1/2 shadow-xs" />

          <div className="space-y-8 sm:space-y-12">
            {steps.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const IconComp = item.icon;

              return (
                <motion.div
                  key={item.step}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center ${
                    isEven ? "sm:flex-row-reverse" : ""
                  }`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  onMouseEnter={() => setHoveredStep(item.step)}
                  onMouseLeave={() => setHoveredStep(null)}
                >
                  {/* Content Box */}
                  <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:px-8">
                    <div
                      className={`glass-card rounded-3xl p-6 transition-all duration-300 ${
                        hoveredStep === item.step
                          ? "border-teal-400 shadow-xl shadow-teal-500/15 -translate-y-1 bg-white"
                          : "border-teal-100"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                          Step {item.step} of 10
                        </span>
                        <span className="text-xs font-bold text-cyan-600 bg-cyan-50 px-2 py-0.5 rounded-md">
                          {item.latency}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed font-normal">{item.desc}</p>
                    </div>
                  </div>

                  {/* Center Node Circle Badge */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-10 h-10 rounded-2xl bg-white border-2 border-teal-500 text-teal-600 flex items-center justify-center font-bold text-xs shadow-md shadow-teal-500/20 z-10 hover:scale-110 transition-transform">
                    <IconComp className="w-5 h-5 text-teal-600" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
