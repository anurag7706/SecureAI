import React, { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Hero from './sections/Hero';
import Foundations from './sections/Foundations';
import LLMPipeline from './sections/LLMPipeline';
import TransformerDeepDive from './sections/TransformerDeepDive';
import Evolution from './sections/Evolution';
import AttackSurface from './sections/AttackSurface';
import Architecture from './sections/Architecture';
import AttackPatterns from './sections/AttackPatterns';
import Adversarial from './sections/Adversarial';
import Multimodal from './sections/Multimodal';
import MultiAgent from './sections/MultiAgent';
import OWASP from './sections/OWASP';
import Arcanum from './sections/Arcanum';
import MCPSecurity from './sections/MCPSecurity';
import RAGSecurity from './sections/RAGSecurity';
import SupplyChain from './sections/SupplyChain';
import AARM from './sections/AARM';
import RedTeaming from './sections/RedTeaming';
import Metrics from './sections/Metrics';
import Comparison from './sections/Comparison';
import Frameworks from './sections/Frameworks';
import Compliance from './sections/Compliance';
import ThreatModeling from './sections/ThreatModeling';
import Incidents from './sections/Incidents';
import RiskTool from './sections/RiskTool';
import Defense from './sections/Defense';
import Glossary from './sections/Glossary';
import About from './sections/About';
import Credits from './sections/Credits';
import Footer from './sections/Footer';
import { Menu, Sun, Moon, Shield } from 'lucide-react';
import { useTheme } from '../theme';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { theme, toggle } = useTheme();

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
            <div className="flex items-center gap-2.5">
              <div className="relative w-9 h-9 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
                <Shield className="w-4 h-4 text-black" strokeWidth={2.5} />
                <span className="absolute inset-0 rounded-lg ring-1 ring-emerald-400/40 pulse-ring"></span>
              </div>
              <div className="leading-tight">
                <div className="text-sm font-bold tracking-tight">
                  Secure<span className="text-emerald-400">AI</span>
                  <span className="ml-1.5 text-[10px] mono text-slate-500 font-medium">v1.0</span>
                </div>
                <div className="text-[10px] text-slate-500 mono tracking-widest uppercase">by Anurag Mishra</div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-6 text-xs mono text-slate-400">
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                LIVE THREAT INTEL
              </span>
              <span>JUL 2026</span>
            </div>
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="relative w-9 h-9 rounded-lg border border-slate-700 hover:border-emerald-500/50 hover:bg-slate-800/40 flex items-center justify-center transition-colors group"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400 group-hover:rotate-90 transition-transform duration-300" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-500 group-hover:-rotate-12 transition-transform duration-300" />
              )}
            </button>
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
            <TransformerDeepDive />
            <Evolution />
            <AttackSurface />
            <Architecture />
            <AttackPatterns />
            <Adversarial />
            <Multimodal />
            <MultiAgent />
            <OWASP />
            <Arcanum />
            <MCPSecurity />
            <RAGSecurity />
            <SupplyChain />
            <AARM />
            <RedTeaming />
            <Metrics />
            <Comparison />
            <Frameworks />
            <Compliance />
            <ThreatModeling />
            <Incidents />
            <RiskTool />
            <Defense />
            <Glossary />
            <About />
            <Credits />
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}
