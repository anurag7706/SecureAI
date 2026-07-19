import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Hero from './sections/Hero';
import Foundations from './sections/Foundations';
import LLMPipeline from './sections/LLMPipeline';
import Evolution from './sections/Evolution';
import AttackSurface from './sections/AttackSurface';
import Architecture from './sections/Architecture';
import AttackPatterns from './sections/AttackPatterns';
import OWASP from './sections/OWASP';
import Arcanum from './sections/Arcanum';
import MCPSecurity from './sections/MCPSecurity';
import RAGSecurity from './sections/RAGSecurity';
import RedTeaming from './sections/RedTeaming';
import Metrics from './sections/Metrics';
import Comparison from './sections/Comparison';
import Frameworks from './sections/Frameworks';
import ThreatModeling from './sections/ThreatModeling';
import Incidents from './sections/Incidents';
import RiskTool from './sections/RiskTool';
import Defense from './sections/Defense';
import Glossary from './sections/Glossary';
import Footer from './sections/Footer';
import { Menu } from 'lucide-react';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress((scrollTop / docHeight) * 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#05070d] text-slate-100 relative">
      {/* Scroll progress bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-slate-900/50 z-50">
        <div
          className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-400 transition-all duration-100"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Top bar */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#05070d]/80 border-b border-slate-800/60">
        <div className="px-4 md:px-8 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-md hover:bg-slate-800"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                <span className="text-black font-bold text-sm">AI</span>
                <span className="absolute inset-0 rounded-lg ring-1 ring-emerald-400/40 pulse-ring"></span>
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold">AI Security</div>
                <div className="text-[10px] text-slate-500 mono tracking-wider uppercase">Field Guide 2026</div>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-xs mono text-slate-400">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              LIVE THREAT INTEL
            </span>
            <span>v2.0 · JUL 2026</span>
          </div>
        </div>
      </header>

      <div className="flex">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="flex-1 min-w-0 lg:ml-72">
          <Hero />
          <div className="px-4 md:px-10 lg:px-16 max-w-6xl mx-auto pb-24">
            <Foundations />
            <LLMPipeline />
            <Evolution />
            <AttackSurface />
            <Architecture />
            <AttackPatterns />
            <OWASP />
            <Arcanum />
            <MCPSecurity />
            <RAGSecurity />
            <RedTeaming />
            <Metrics />
            <Comparison />
            <Frameworks />
            <ThreatModeling />
            <Incidents />
            <RiskTool />
            <Defense />
            <Glossary />
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}
