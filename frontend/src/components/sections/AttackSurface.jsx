import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { ATTACK_SURFACES } from '../../data/mock';
import { ChevronDown, Shield, Zap } from 'lucide-react';

const IMPACT_COLORS = {
  Critical: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
  High: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
  Medium: 'text-sky-400 bg-sky-500/10 border-sky-500/30',
  Easy: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  Hard: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
};

export default function AttackSurface() {
  const [open, setOpen] = useState('S1');

  return (
    <>
      <SectionHeader
        id="attack-surface"
        kicker="04 · Attack Surface"
        title="The 7 Stages of LLM Attack Surface"
        subtitle="Every modern LLM application has seven distinct stages where an attacker can influence, intercept, or manipulate the system. Expand each to see attack vectors and defense strategies."
      />

      <div className="mt-8 space-y-3">
        {ATTACK_SURFACES.map((s, i) => {
          const isOpen = open === s.id;
          return (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className={`rounded-xl border overflow-hidden transition-colors ${
                isOpen ? 'border-emerald-500/40 bg-emerald-500/[0.03]' : 'border-slate-800 bg-slate-900/30'
              }`}
            >
              <button
                onClick={() => setOpen(isOpen ? null : s.id)}
                className="w-full flex items-center gap-4 px-5 py-4 text-left"
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-black mono text-sm ${
                  isOpen ? 'bg-emerald-500 text-black' : 'bg-slate-800 text-slate-300'
                }`}>
                  {s.id}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-lg font-semibold text-slate-100">{s.name}</h4>
                    <span className={`text-[9px] mono uppercase tracking-widest px-1.5 py-0.5 rounded border ${IMPACT_COLORS[s.impact]}`}>{s.impact}</span>
                  </div>
                  <p className="text-sm text-slate-400 mt-1 line-clamp-1">{s.short}</p>
                </div>
                <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform flex-shrink-0 ${isOpen ? 'rotate-180 text-emerald-400' : ''}`} />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-1 border-t border-slate-800/60">
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {s.tags.map((t) => (
                          <span key={t} className="text-[10px] mono uppercase tracking-wider px-2 py-1 rounded bg-slate-800 text-slate-300">{t}</span>
                        ))}
                      </div>
                      <div className="mt-4 grid md:grid-cols-2 gap-4">
                        <div className="rounded-lg border border-rose-500/20 bg-rose-500/[0.03] p-4">
                          <div className="flex items-center gap-2 text-rose-400 text-[10px] mono uppercase tracking-widest">
                            <Zap className="w-3.5 h-3.5" /> Attack Vectors
                          </div>
                          <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
                            {s.vectors.map((v, idx) => (
                              <li key={idx} className="flex gap-2"><span className="text-rose-400 mono">›</span><span>{v}</span></li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/[0.03] p-4">
                          <div className="flex items-center gap-2 text-emerald-400 text-[10px] mono uppercase tracking-widest">
                            <Shield className="w-3.5 h-3.5" /> Defenses
                          </div>
                          <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
                            {s.defenses.map((v, idx) => (
                              <li key={idx} className="flex gap-2"><span className="text-emerald-400 mono">✓</span><span>{v}</span></li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="mt-4 flex gap-3 text-xs mono text-slate-400">
                        <span>Difficulty: <span className="text-slate-200">{s.difficulty}</span></span>
                        <span>·</span>
                        <span>Detection: <span className="text-slate-200">{s.detection}</span></span>
                        <span>·</span>
                        <span>Impact: <span className="text-slate-200">{s.impact}</span></span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      <InsightBox label="Defense in Depth" tone="emerald">
        Total attack surface = sum of all 7 stages. Securing one is insufficient. Each stage is a layer of
        defense — and each stage also needs its own layered defenses.
      </InsightBox>
    </>
  );
}
