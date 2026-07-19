import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { GENERATIONS } from '../../data/mock';
import { Layers, Sparkles, Cpu, BrainCircuit } from 'lucide-react';

const ICONS = [Layers, Cpu, BrainCircuit, Sparkles];
const TINTS = {
  slate: { border: 'border-slate-600/40', bg: 'bg-slate-500/5', text: 'text-slate-300', ring: 'ring-slate-500/30' },
  sky: { border: 'border-sky-500/30', bg: 'bg-sky-500/5', text: 'text-sky-300', ring: 'ring-sky-500/30' },
  violet: { border: 'border-violet-500/30', bg: 'bg-violet-500/5', text: 'text-violet-300', ring: 'ring-violet-500/30' },
  emerald: { border: 'border-emerald-500/30', bg: 'bg-emerald-500/5', text: 'text-emerald-300', ring: 'ring-emerald-500/30' },
};

export default function Foundations() {
  return (
    <>
      <SectionHeader
        id="foundations"
        kicker="01 · Foundations"
        title="What is AI, really?"
        subtitle="Understanding the evolution of artificial intelligence from rule-based systems to today’s foundation models is essential for grasping the security landscape. Each generation introduced new capabilities — and new vulnerabilities."
      />

      <div className="grid md:grid-cols-2 gap-4 mt-6">
        {GENERATIONS.map((gen, i) => {
          const Icon = ICONS[i];
          const tint = TINTS[gen.tint];
          return (
            <motion.div
              key={gen.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`card-hover relative rounded-xl border ${tint.border} ${tint.bg} p-5\n                overflow-hidden`}
            >
              <div className="absolute top-0 right-0 text-[80px] font-black text-white/[0.03] leading-none">
                0{gen.n}
              </div>
              <div className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full ring-1 ${tint.ring} ${tint.bg}`}>
                <Icon className={`w-3.5 h-3.5 ${tint.text}`} />
                <span className={`text-[10px] mono uppercase tracking-widest ${tint.text}`}>Gen {gen.n} · {gen.period}</span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-100">{gen.title}</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">{gen.desc}</p>
              <div className="mt-4 pt-4 border-t border-slate-800/70">
                <div className="text-[10px] mono uppercase tracking-widest text-rose-400 mb-1">Security</div>
                <p className="text-xs text-slate-300 leading-relaxed">{gen.security}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <InsightBox label="Why it matters" tone="emerald">
        The shift from deterministic rule-based systems to probabilistic neural networks fundamentally
        changed the security paradigm. We moved from systems we could fully audit to systems whose internal
        decisions are opaque — even to their creators.
      </InsightBox>
    </>
  );
}
