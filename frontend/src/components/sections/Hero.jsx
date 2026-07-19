import React from 'react';
import { motion } from 'framer-motion';
import { STATS } from '../../data/mock';
import { ShieldCheck, ArrowDown, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32">
      <div className="absolute inset-0 hero-glow pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />

      <div className="relative px-4 md:px-10 lg:px-16 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/5 text-emerald-300 text-xs mono uppercase tracking-widest"
        >
          <Sparkles className="w-3.5 h-3.5" />
          SecureAI-G v1.0 &middot; by Anurag Mishra
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 text-4xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05]"
        >
          Securing the systems that <span className="text-gradient-emerald">think for themselves</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 text-lg md:text-xl text-slate-400 max-w-3xl leading-relaxed"
        >
          The definitive reference for AI Security — from foundational concepts and the LLM inference
          pipeline to attack surfaces, defense architectures, regulatory frameworks, and real-world incident
          analysis. Built for red teamers, defenders, architects, and AI researchers.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <button
            onClick={() => document.getElementById('foundations')?.scrollIntoView({ behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 px-5 py-3 rounded-md bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm transition-colors"
          >
            Start reading
            <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </button>
          <button
            onClick={() => document.getElementById('attacks')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-slate-700 hover:border-emerald-500/40 hover:bg-slate-800/40 text-slate-200 text-sm font-medium transition-colors"
          >
            <ShieldCheck className="w-4 h-4" />
            View attack patterns
          </button>
        </motion.div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-5 gap-px bg-slate-800/60 border border-slate-800 rounded-xl overflow-hidden">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.06 }}
              className="bg-[#0a0f1a] p-5"
            >
              <div className="text-3xl md:text-4xl font-black text-gradient-emerald">{s.value}</div>
              <div className="mt-1 text-[11px] mono uppercase tracking-widest text-slate-500">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-2 text-xs mono">
          {['Foundational Concepts', 'Attack Patterns', 'Defense Architectures', 'Regulatory Frameworks', 'Real Incidents', 'Interactive Tools'].map((t) => (
            <span key={t} className="px-2.5 py-1 rounded-full border border-slate-800 text-slate-400 hover:border-emerald-500/30 hover:text-emerald-300 transition-colors">
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
