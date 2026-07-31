"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MOCK_INCIDENTS,
  MOCK_HOSPITALS,
  MOCK_AMBULANCES,
  MOCK_GATEWAYS,
  MONTHLY_ACCIDENTS_CHART,
  DISTRICT_ACCIDENTS_CHART,
  SENSOR_TELEMETRY_CHART,
} from "../../data/mockData";
import { Incident } from "../../types";
import { InteractiveMap } from "./InteractiveMap";
import { AccidentDetailsModal } from "./AccidentDetailsModal";
import {
  LayoutDashboard,
  AlertTriangle,
  Map,
  Hospital as HospitalIcon,
  BarChart3,
  Settings,
  Radio,
  Clock,
  Activity,
  Ambulance,
  ArrowUpRight,
  ArrowDownRight,
  Search,
  Filter,
  CheckCircle2,
  X,
  ExternalLink,
  ChevronRight,
  ShieldCheck,
  Zap,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  AreaChart,
  Area,
} from "recharts";

interface LiveDashboardProps {
  onBackToHome: () => void;
}

export const LiveDashboard: React.FC<LiveDashboardProps> = ({ onBackToHome }) => {
  const [activeTab, setActiveTab] = useState<
    "overview" | "incidents" | "map" | "hospitals" | "analytics" | "settings"
  >("overview");

  const [incidents, setIncidents] = useState<Incident[]>(MOCK_INCIDENTS);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(MOCK_INCIDENTS[0]);
  const [modalIncident, setModalIncident] = useState<Incident | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const handleUpdateStatus = (id: string, newStatus: Incident["status"]) => {
    setIncidents((prev) =>
      prev.map((inc) => (inc.id === id ? { ...inc, status: newStatus } : inc))
    );
    if (selectedIncident?.id === id) {
      setSelectedIncident((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
  };

  const filteredIncidents = incidents.filter(
    (inc) =>
      inc.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.roadName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.severity.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans selection:bg-teal-100 selection:text-teal-900">
      {/* Top Header Bar */}
      <header className="bg-slate-900 text-white px-4 sm:px-8 py-3 flex items-center justify-between border-b border-slate-800 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHome}
            className="flex items-center gap-2 font-bold text-xs text-slate-300 hover:text-white bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700 transition-colors"
          >
            ← Back to Landing Page
          </button>
          <div className="h-4 w-px bg-slate-700 hidden sm:block" />
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-teal-400 animate-pulse" />
            <span className="text-base font-extrabold tracking-tight">
              Smart <span className="text-teal-400">RoadSOS</span> Command Console
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Cloud Sync: ACTIVE</span>
          </div>

          <div className="w-8 h-8 rounded-full bg-teal-500 text-white font-bold text-xs flex items-center justify-center border border-teal-300">
            OP
          </div>
        </div>
      </header>

      {/* Main Body with Sidebar + Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-teal-200 hidden lg:flex flex-col justify-between p-4 shrink-0">
          <div className="space-y-6">
            <div className="px-3 py-2 bg-teal-50/70 rounded-2xl border border-teal-100">
              <p className="text-[10px] font-bold text-slate-400 uppercase">Highway Corridor</p>
              <p className="text-xs font-extrabold text-slate-900 mt-0.5">NH-44 &amp; Ring Road Grid</p>
            </div>

            <nav className="space-y-1">
              <button
                onClick={() => setActiveTab("overview")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeTab === "overview"
                    ? "bg-teal-500 text-white shadow-md shadow-teal-500/20"
                    : "text-slate-600 hover:bg-teal-50 hover:text-teal-700"
                }`}
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>Overview Dashboard</span>
              </button>

              <button
                onClick={() => setActiveTab("incidents")}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeTab === "incidents"
                    ? "bg-teal-500 text-white shadow-md shadow-teal-500/20"
                    : "text-slate-600 hover:bg-teal-50 hover:text-teal-700"
                }`}
              >
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Live Incidents</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-rose-500 text-white font-extrabold">
                  {incidents.filter((i) => i.status !== "RESOLVED").length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab("map")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeTab === "map"
                    ? "bg-teal-500 text-white shadow-md shadow-teal-500/20"
                    : "text-slate-600 hover:bg-teal-50 hover:text-teal-700"
                }`}
              >
                <Map className="w-4 h-4" />
                <span>GIS Incident Map</span>
              </button>

              <button
                onClick={() => setActiveTab("hospitals")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeTab === "hospitals"
                    ? "bg-teal-500 text-white shadow-md shadow-teal-500/20"
                    : "text-slate-600 hover:bg-teal-50 hover:text-teal-700"
                }`}
              >
                <HospitalIcon className="w-4 h-4" />
                <span>Hospitals &amp; Responders</span>
              </button>

              <button
                onClick={() => setActiveTab("analytics")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeTab === "analytics"
                    ? "bg-teal-500 text-white shadow-md shadow-teal-500/20"
                    : "text-slate-600 hover:bg-teal-50 hover:text-teal-700"
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>Analytics &amp; Telemetry</span>
              </button>

              <button
                onClick={() => setActiveTab("settings")}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                  activeTab === "settings"
                    ? "bg-teal-500 text-white shadow-md shadow-teal-500/20"
                    : "text-slate-600 hover:bg-teal-50 hover:text-teal-700"
                }`}
              >
                <Settings className="w-4 h-4" />
                <span>Gateway Settings</span>
              </button>
            </nav>
          </div>

          <div className="p-3 bg-slate-900 text-white rounded-2xl space-y-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-bold">Network Operator</span>
            </div>
            <p className="text-[11px] text-slate-400">Connected to 198 Smart Studs &amp; 4 Master Gateways</p>
          </div>
        </aside>

        {/* Workspace Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto space-y-8">
          {/* Top 5 KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Card 1: Today's Accidents */}
            <div className="glass-card rounded-2xl p-5 border border-teal-100 flex flex-col justify-between shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500">Today's Accidents</span>
                <div className="w-8 h-8 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <span className="text-3xl font-extrabold text-slate-900">04</span>
                <p className="text-[11px] text-emerald-600 font-bold flex items-center gap-1 mt-1">
                  <ArrowDownRight className="w-3.5 h-3.5" />
                  <span>-25% vs yesterday</span>
                </p>
              </div>
            </div>

            {/* Card 2: Active Alerts */}
            <div className="glass-card rounded-2xl p-5 border border-teal-100 flex flex-col justify-between shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500">Active Alerts</span>
                <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Activity className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <span className="text-3xl font-extrabold text-amber-600">02</span>
                <p className="text-[11px] text-amber-700 font-bold mt-1">2 Units En-Route</p>
              </div>
            </div>

            {/* Card 3: Ambulances Dispatched */}
            <div className="glass-card rounded-2xl p-5 border border-teal-100 flex flex-col justify-between shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500">Ambulances Dispatched</span>
                <div className="w-8 h-8 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
                  <Ambulance className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <span className="text-3xl font-extrabold text-slate-900">03</span>
                <p className="text-[11px] text-slate-500 font-medium mt-1">Active GPS Tracking</p>
              </div>
            </div>

            {/* Card 4: Sensor Health */}
            <div className="glass-card rounded-2xl p-5 border border-teal-100 flex flex-col justify-between shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500">Sensor Health</span>
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <Zap className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <span className="text-3xl font-extrabold text-emerald-600">99.8%</span>
                <p className="text-[11px] text-slate-500 font-medium mt-1">198 Studs Online</p>
              </div>
            </div>

            {/* Card 5: Average Response Time */}
            <div className="glass-card rounded-2xl p-5 border border-teal-100 flex flex-col justify-between shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500">Avg Response Time</span>
                <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                  <Clock className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-3">
                <span className="text-3xl font-extrabold text-teal-600">4.2 min</span>
                <p className="text-[11px] text-emerald-600 font-bold flex items-center gap-1 mt-1">
                  <ArrowDownRight className="w-3.5 h-3.5" />
                  <span>Golden Hour Target Met</span>
                </p>
              </div>
            </div>
          </div>

          {/* TAB 1: OVERVIEW MAIN VIEW */}
          {(activeTab === "overview" || activeTab === "map") && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Main Column: Interactive GIS Map & Incident Table */}
              <div className="lg:col-span-8 space-y-8">
                {/* GIS Map Box */}
                <div className="glass-card rounded-3xl p-6 border border-teal-200 shadow-md">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Map className="w-5 h-5 text-teal-600" />
                      <h3 className="text-lg font-extrabold text-slate-900">Live Highway Map &amp; Node Pins</h3>
                    </div>
                    <span className="text-xs font-bold text-slate-500">
                      Click any pin to inspect telemetry
                    </span>
                  </div>
                  <InteractiveMap
                    incidents={incidents}
                    selectedIncident={selectedIncident}
                    onSelectIncident={(inc) => setSelectedIncident(inc)}
                  />
                </div>

                {/* Incidents Table */}
                <div className="glass-card rounded-3xl p-6 border border-teal-200 shadow-md">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900">Recent Incident Records</h3>
                      <p className="text-xs text-slate-500">Real-time alerts received from LoRa gateways</p>
                    </div>

                    {/* Search Bar */}
                    <div className="relative w-full sm:w-64">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Filter by ID, road..."
                        className="w-full pl-9 pr-4 py-2 rounded-xl bg-white border border-teal-100 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-teal-500"
                      />
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-teal-100 text-[11px] font-bold text-slate-400 uppercase">
                          <th className="py-3 px-3">Incident ID</th>
                          <th className="py-3 px-3">Severity</th>
                          <th className="py-3 px-3">Road Location</th>
                          <th className="py-3 px-3">Status</th>
                          <th className="py-3 px-3">ETA</th>
                          <th className="py-3 px-3 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-teal-50 text-xs">
                        {filteredIncidents.map((inc) => (
                          <tr
                            key={inc.id}
                            onClick={() => setSelectedIncident(inc)}
                            className={`hover:bg-teal-50/50 cursor-pointer transition-colors ${
                              selectedIncident?.id === inc.id ? "bg-teal-50/80 font-semibold" : ""
                            }`}
                          >
                            <td className="py-3 px-3 font-bold text-slate-900">{inc.id}</td>
                            <td className="py-3 px-3">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                                inc.severity === "CRITICAL" ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-800"
                              }`}>
                                {inc.severity}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-slate-700 max-w-[180px] truncate">{inc.roadName}</td>
                            <td className="py-3 px-3">
                              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-teal-100 text-teal-800">
                                {inc.status}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-teal-700 font-bold">{inc.responseTime}</td>
                            <td className="py-3 px-3 text-right">
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setModalIncident(inc);
                                }}
                                className="px-2.5 py-1 rounded-lg bg-teal-50 text-teal-700 border border-teal-200 hover:bg-teal-100 font-bold text-[11px]"
                              >
                                Case View
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Right Panel: Selected Incident Telemetry & Action Drawer */}
              <div className="lg:col-span-4 space-y-6">
                {selectedIncident ? (
                  <div className="glass-card rounded-3xl p-6 border border-teal-200 shadow-md space-y-6 sticky top-24">
                    <div className="flex items-center justify-between pb-4 border-b border-teal-100">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Active Case Selection</span>
                        <h3 className="text-xl font-extrabold text-slate-900">{selectedIncident.id}</h3>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-rose-500 text-white">
                        {selectedIncident.severity}
                      </span>
                    </div>

                    <div className="space-y-3 text-xs">
                      <div>
                        <span className="font-bold text-slate-400">Road Corridor</span>
                        <p className="font-bold text-slate-900 mt-0.5">{selectedIncident.roadName}</p>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <div className="p-2.5 rounded-xl bg-teal-50/70 border border-teal-100">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Sensor Node</span>
                          <p className="font-bold text-teal-900 mt-0.5">{selectedIncident.sensorTriggered}</p>
                        </div>
                        <div className="p-2.5 rounded-xl bg-cyan-50/70 border border-cyan-100">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Gateway ID</span>
                          <p className="font-bold text-cyan-900 mt-0.5">{selectedIncident.gateway}</p>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-teal-100">
                        <span className="font-bold text-slate-400">Assigned Medical Response</span>
                        <p className="font-bold text-slate-900 mt-1">{selectedIncident.assignedHospital}</p>
                        <p className="text-[11px] text-teal-700 font-semibold">{selectedIncident.assignedAmbulance} (ETA: {selectedIncident.responseTime})</p>
                      </div>

                      {/* Timeline Preview */}
                      <div className="pt-3 border-t border-teal-100 space-y-2">
                        <span className="font-bold text-slate-400 uppercase text-[10px]">Progress Log</span>
                        {selectedIncident.timeline.slice(0, 3).map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-[11px]">
                            <div className="w-2 h-2 rounded-full bg-teal-500 shrink-0" />
                            <span className="font-bold text-slate-800">{item.title}</span>
                            <span className="text-[10px] text-slate-400">{item.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => setModalIncident(selectedIncident)}
                      className="w-full py-3 rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-extrabold text-xs shadow-md hover:opacity-95 flex items-center justify-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Open Full Incident Case File</span>
                    </button>
                  </div>
                ) : (
                  <div className="glass-card rounded-3xl p-6 text-center text-slate-400 text-xs">
                    Select an incident pin from the map or list to inspect details.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: ANALYTICS & CHARTS VIEW */}
          {(activeTab === "analytics" || activeTab === "overview") && (
            <div className="space-y-8 pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">Recharts Telemetry &amp; System Analytics</h3>
                  <p className="text-xs text-slate-500">Historical incident trends, district distributions, and sensor performance metrics</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Chart 1: Monthly Incidents Line Chart */}
                <div className="glass-card rounded-3xl p-6 border border-teal-200 shadow-md">
                  <h4 className="text-sm font-bold text-slate-900 mb-4">Accidents Trend &amp; Response Time Reduction</h4>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={MONTHLY_ACCIDENTS_CHART}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
                        <YAxis stroke="#64748B" fontSize={11} />
                        <Tooltip />
                        <Line type="monotone" dataKey="accidents" stroke="#0EA5A4" strokeWidth={3} name="Total Accidents" />
                        <Line type="monotone" dataKey="responseTime" stroke="#EF4444" strokeWidth={2} name="Response Time (m)" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Chart 2: District Bar Chart */}
                <div className="glass-card rounded-3xl p-6 border border-teal-200 shadow-md">
                  <h4 className="text-sm font-bold text-slate-900 mb-4">Accidents by Highway Corridor District</h4>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={DISTRICT_ACCIDENTS_CHART}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis dataKey="district" stroke="#64748B" fontSize={10} />
                        <YAxis stroke="#64748B" fontSize={11} />
                        <Tooltip />
                        <Bar dataKey="count" fill="#06B6D4" radius={[8, 8, 0, 0]} name="Incidents Logged" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Chart 3: Sensor Telemetry Radar Chart */}
                <div className="glass-card rounded-3xl p-6 border border-teal-200 shadow-md">
                  <h4 className="text-sm font-bold text-slate-900 mb-4">Sensor Health &amp; Telemetry Signal Score</h4>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={SENSOR_TELEMETRY_CHART}>
                        <PolarGrid stroke="#CBD5E1" />
                        <PolarAngleAxis dataKey="subject" stroke="#0F172A" fontSize={10} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} />
                        <Radar name="Signal Score" dataKey="value" stroke="#0EA5A4" fill="#0EA5A4" fillOpacity={0.4} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Chart 4: Response Time Area Chart */}
                <div className="glass-card rounded-3xl p-6 border border-teal-200 shadow-md">
                  <h4 className="text-sm font-bold text-slate-900 mb-4">Response Time Benchmark Trend</h4>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={MONTHLY_ACCIDENTS_CHART}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
                        <YAxis stroke="#64748B" fontSize={11} />
                        <Tooltip />
                        <Area type="monotone" dataKey="responseTime" stroke="#10B981" fill="#D1FAE5" name="Avg Minutes" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: HOSPITALS VIEW */}
          {activeTab === "hospitals" && (
            <div className="space-y-6">
              <h3 className="text-xl font-extrabold text-slate-900">Trauma Hospitals &amp; Dispatch Fleet</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {MOCK_HOSPITALS.map((hosp) => (
                  <div key={hosp.id} className="glass-card rounded-3xl p-6 border border-teal-200 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
                        <HospitalIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900">{hosp.name}</h4>
                        <p className="text-xs text-teal-700 font-semibold">{hosp.traumaLevel}</p>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-teal-100 flex items-center justify-between text-xs font-semibold text-slate-700">
                      <span>Available ICU Beds:</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">{hosp.icuAvailable} Beds</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: SETTINGS VIEW */}
          {activeTab === "settings" && (
            <div className="glass-card rounded-3xl p-8 border border-teal-200 max-w-2xl space-y-6">
              <h3 className="text-xl font-extrabold text-slate-900">Gateway &amp; LoRa Mesh Settings</h3>
              <div className="space-y-4 text-xs font-medium text-slate-700">
                <div className="flex items-center justify-between p-3 bg-white rounded-2xl border border-teal-100">
                  <span>LoRa Sub-GHz Frequency Band</span>
                  <span className="font-bold text-teal-700">868.1 MHz (EU/IN)</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white rounded-2xl border border-teal-100">
                  <span>Multi-Stud Impact Correlation Threshold</span>
                  <span className="font-bold text-teal-700">&gt; 6.5g Shock Wave</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-white rounded-2xl border border-teal-100">
                  <span>Firebase Cloud Firestore Real-Time Listener</span>
                  <span className="font-bold text-emerald-600">CONNECTED</span>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Modal render */}
      <AccidentDetailsModal
        incident={modalIncident}
        onClose={() => setModalIncident(null)}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
};
