import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './_shared';
import { INCIDENTS } from '../../data/mock';
import { AlertTriangle } from 'lucide-react';

const SEV = {
  Critical: 'border-rose-500/40 bg-rose-500/[0.06] text-rose-300',
  High: 'border-amber-500/40 bg-amber-500/[0.06] text-amber-300',
  Medium: 'border-sky-500/40 bg-sky-500/[0.06] text-sky-300',
};

export default function Incidents() {
  return (
    <>
      <SectionHeader
        id="incidents"
        kicker="16 · 2023–2026"
        title="Real Incidents Timeline"
        subtitle="A timeline of significant AI security incidents that shaped the field. A 56.4% year-over-year increase in AI-related security incidents from 2023 to 2024."
      />

      <div className="relative mt-10">
        <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-rose-500/50 via-amber-500/30 to-slate-800" />

        <div className="space-y-4">
          {INCIDENTS.map((inc, i) => (
            <motion.div
              key={inc.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="relative pl-12 md:pl-16"
            >
              <div className="absolute left-4 md:left-6 -translate-x-1/2 top-4 w-3 h-3 rounded-full bg-rose-500 ring-4 ring-[#05070d]" />
              <div className={`rounded-xl border p-4 ${SEV[inc.severity]}`}>
                <div className="flex items-start justify-between flex-wrap gap-2">
                  <div>
                    <div className="text-[10px] mono uppercase tracking-widest opacity-70">{inc.year}</div>
                    <h4 className="mt-0.5 text-base font-bold text-slate-100 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      {inc.title}
                    </h4>
                  </div>
                  <span className="text-[9px] mono uppercase tracking-widest px-1.5 py-0.5 rounded border border-current">{inc.severity}</span>
                </div>
                <p className="mt-2 text-sm text-slate-300">{inc.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/40 p-5">
        <div className="text-[10px] mono text-slate-400 uppercase tracking-widest">Trend Analysis</div>
        <p className="mt-2 text-sm text-slate-300">
          The AI threat landscape has evolved from simple prompt injection (2023) to sophisticated multi-stage
          attacks combining prompt injection, tool abuse, and supply chain compromise (2026). Attackers are
          investing in AI-specific capabilities faster than most organizations are investing in AI defenses.
        </p>
      </div>
    </>
  );
}
