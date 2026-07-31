"use client";

import React from "react";
import { Radio, FileText, Mail, Heart, GitBranch } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-12 relative overflow-hidden border-t border-teal-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-800">
          {/* Logo & Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-teal-500 text-white flex items-center justify-center font-bold">
                <Radio className="w-5 h-5 animate-pulse" />
              </div>
              <span className="text-xl font-extrabold tracking-tight">
                Smart <span className="text-teal-400">RoadSOS</span>
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              IoT-Based Intelligent Road Stud Network for Automatic Accident Detection and Emergency Response during the Golden Hour.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400">Quick Links</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li><a href="#about" className="hover:text-teal-400 transition-colors">About System</a></li>
              <li><a href="#innovation" className="hover:text-teal-400 transition-colors">Cluster Architecture</a></li>
              <li><a href="#architecture" className="hover:text-teal-400 transition-colors">Interactive Pipeline</a></li>
              <li><a href="#hardware" className="hover:text-teal-400 transition-colors">Hardware Components</a></li>
              <li><a href="#coverage" className="hover:text-teal-400 transition-colors">Highway Coverage</a></li>
            </ul>
          </div>

          {/* Resources & Docs */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-teal-400">Documentation &amp; Source</h4>
            <div className="flex flex-col gap-2.5">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs text-slate-300 hover:text-white bg-slate-800/80 px-3.5 py-2 rounded-xl border border-slate-700 w-fit"
              >
                <GitBranch className="w-4 h-4 text-teal-400" />
                <span>GitHub Repository</span>
              </a>

              <a
                href="#hero"
                className="inline-flex items-center gap-2 text-xs text-slate-300 hover:text-white bg-slate-800/80 px-3.5 py-2 rounded-xl border border-slate-700 w-fit"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>API &amp; Hardware Whitepaper</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Smart RoadSOS Project. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built for Smart City Life-Saving Infrastructure <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
          </p>
        </div>
      </div>
    </footer>
  );
};
