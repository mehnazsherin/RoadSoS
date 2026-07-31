"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Incident } from "../../types";
import { X, MapPin, Clock, Radio, Server, Hospital as HospitalIcon, Ambulance, ShieldCheck, AlertTriangle, CheckCircle2, Send, FileText } from "lucide-react";
import { toast } from "sonner";

interface AccidentDetailsModalProps {
  incident: Incident | null;
  onClose: () => void;
  onUpdateStatus?: (id: string, newStatus: Incident["status"]) => void;
}

export const AccidentDetailsModal: React.FC<AccidentDetailsModalProps> = ({
  incident,
  onClose,
  onUpdateStatus,
}) => {
  if (!incident) return null;

  const handleAction = (actionName: string, newStatus?: Incident["status"]) => {
    if (newStatus && onUpdateStatus) {
      onUpdateStatus(incident.id, newStatus);
    }
    toast.success(`${actionName} Initiated!`, {
      description: `Updates posted to incident ${incident.id} and synced to Cloud Firestore.`,
      icon: <CheckCircle2 className="w-5 h-5 text-teal-600" />,
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-teal-200 overflow-hidden flex flex-col max-h-[90vh]"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="px-6 py-5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-rose-500 text-white flex items-center justify-center font-bold">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-extrabold tracking-tight">{incident.id}</h3>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                    incident.severity === "CRITICAL" ? "bg-rose-500 text-white" : "bg-amber-500 text-white"
                  }`}>
                    {incident.severity} SEVERITY
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-teal-500 text-white">
                    {incident.status}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-medium">{incident.roadName}</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Modal Content Scrollable Area */}
          <div className="p-6 overflow-y-auto space-y-6">
            {/* Top Key Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-3.5 rounded-2xl bg-teal-50/60 border border-teal-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase">GPS Location</span>
                <p className="text-xs font-bold text-slate-900 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  {incident.gps}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-cyan-50/60 border border-cyan-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Sensor Triggered</span>
                <p className="text-xs font-bold text-slate-900 mt-1 flex items-center gap-1">
                  <Radio className="w-3.5 h-3.5 text-cyan-600 shrink-0" />
                  {incident.sensorTriggered}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Master Gateway</span>
                <p className="text-xs font-bold text-slate-900 mt-1 flex items-center gap-1">
                  <Server className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  {incident.gateway}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Impact Velocity</span>
                <p className="text-xs font-bold text-slate-900 mt-1">
                  {incident.impactVelocity || "78 km/h"} ({incident.angle || "45° Roll"})
                </p>
              </div>
            </div>

            {/* Emergency Assignments Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Hospital */}
              <div className="p-4 rounded-2xl bg-white border border-teal-200 shadow-xs flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                  <HospitalIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Assigned Hospital</span>
                  <h4 className="text-xs font-bold text-slate-900">{incident.assignedHospital}</h4>
                  <p className="text-[11px] text-teal-700 font-semibold">Trauma Room Allocated</p>
                </div>
              </div>

              {/* Ambulance */}
              <div className="p-4 rounded-2xl bg-white border border-rose-200 shadow-xs flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                  <Ambulance className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Assigned Ambulance</span>
                  <h4 className="text-xs font-bold text-slate-900">{incident.assignedAmbulance}</h4>
                  <p className="text-[11px] text-rose-600 font-semibold">ETA: {incident.responseTime}</p>
                </div>
              </div>

              {/* Police */}
              <div className="p-4 rounded-2xl bg-white border border-cyan-200 shadow-xs flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Police &amp; Traffic</span>
                  <h4 className="text-xs font-bold text-slate-900">{incident.policeStatus}</h4>
                  <p className="text-[11px] text-cyan-700 font-semibold">Green Corridor Override Active</p>
                </div>
              </div>
            </div>

            {/* Timeline & Notes Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left: Incident Timeline */}
              <div className="lg:col-span-7 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-teal-600" />
                  <span>Real-time Incident Progress Log</span>
                </h4>

                <div className="space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  {incident.timeline.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs">
                      <div className={`w-2.5 h-2.5 rounded-full mt-1 shrink-0 ${
                        item.completed ? "bg-teal-500" : "bg-slate-300"
                      }`} />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-slate-900">{item.title}</span>
                          <span className="text-[10px] text-slate-400 font-mono">{item.time}</span>
                        </div>
                        <p className="text-slate-600 text-[11px]">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Notes & Images Placeholder */}
              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-teal-600" />
                    <span>Telemetry Notes</span>
                  </h4>
                  <div className="p-3.5 rounded-2xl bg-white border border-teal-100 text-xs text-slate-700 leading-relaxed">
                    {incident.notes}
                  </div>
                </div>

                {/* Crash Image Placeholder */}
                <div className="space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Camera Optical Feed Placeholder
                  </h4>
                  <div className="h-32 rounded-2xl bg-slate-100 border border-slate-200 flex flex-col items-center justify-center text-slate-400 overflow-hidden relative group">
                    {incident.images && incident.images.length > 0 ? (
                      <img
                        src={incident.images[0]}
                        alt="Crash Site Feed"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    ) : (
                      <div className="text-center p-4">
                        <AlertTriangle className="w-6 h-6 mx-auto mb-1 text-slate-400" />
                        <span className="text-[11px] font-semibold">Optical Camera Snapshot Pending</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Action Buttons */}
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleAction("Green Corridor Signal Override")}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-cyan-50 text-cyan-700 border border-cyan-200 hover:bg-cyan-100"
              >
                Clear Signal Corridor
              </button>
              <button
                onClick={() => handleAction("Secondary ALS Unit Dispatch")}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200 hover:bg-teal-100"
              >
                Add Secondary Ambulance
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleAction("Mark Incident Resolved", "RESOLVED")}
                className="px-4 py-2 rounded-xl text-xs font-extrabold bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm"
              >
                Mark Resolved
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 border border-slate-300 hover:bg-slate-100"
              >
                Close Case
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
