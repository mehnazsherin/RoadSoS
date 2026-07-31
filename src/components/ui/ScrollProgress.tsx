"use client";

import React from "react";
import { useScrollProgress } from "../../hooks/useScroll";

export const ScrollProgress: React.FC = () => {
  const { progress } = useScrollProgress();

  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-teal-100/40">
      <div
        className="h-full bg-gradient-to-r from-teal-500 via-cyan-500 to-emerald-400 transition-all duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};
