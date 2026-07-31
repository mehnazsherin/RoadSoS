"use client";

import React, { useState } from "react";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/home/HeroSection";
import { AboutSection } from "../components/home/AboutSection";
import { InnovationSection } from "../components/home/InnovationSection";
import { ArchitectureSection } from "../components/home/ArchitectureSection";
import { HardwareSection } from "../components/home/HardwareSection";
import { TimelineSection } from "../components/home/TimelineSection";
import { CoverageSection } from "../components/home/CoverageSection";
import { TechStackSection } from "../components/home/TechStackSection";
import { AdvantagesSection } from "../components/home/AdvantagesSection";
import { FutureScopeSection } from "../components/home/FutureScopeSection";
import { ContactSection } from "../components/home/ContactSection";
import { Footer } from "../components/Footer";
import { LiveDashboard } from "../components/dashboard/LiveDashboard";
import { ScrollToTop } from "../components/ui/ScrollToTop";
import { ScrollProgress } from "../components/ui/ScrollProgress";

export default function Home() {
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);

  if (isDashboardOpen) {
    return <LiveDashboard onBackToHome={() => setIsDashboardOpen(false)} />;
  }

  return (
    <main className="min-h-screen flex flex-col bg-white text-slate-900 overflow-x-hidden selection:bg-teal-100 selection:text-teal-900">
      {/* Scroll Progress Bar */}
      <ScrollProgress />

      {/* Sticky Navigation Bar */}
      <Navbar onOpenDashboard={() => setIsDashboardOpen(true)} />

      {/* Landing Page Sections */}
      <HeroSection onOpenDashboard={() => setIsDashboardOpen(true)} />
      <AboutSection />
      <InnovationSection />
      <ArchitectureSection />
      <HardwareSection />
      <TimelineSection />
      <CoverageSection />
      <TechStackSection />
      <AdvantagesSection />
      <FutureScopeSection />
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* Floating Scroll-to-Top Button */}
      <ScrollToTop />
    </main>
  );
}
