import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { FRAMEWORKS } from '../../data/mock';
import { Scale, Globe, CheckCircle2 } from 'lucide-react';

export default function Frameworks() {
  return (
    <>
      <SectionHeader
        id="frameworks"
        kicker="14 · Governance"
        title="Frameworks & Regulations"
        subtitle="The regulatory and governance landscape for AI security is evolving fast. Understanding these frameworks is essential for compliance and risk management."
      />

      <div className="mt-8 grid md:grid-cols-2 gap-3">
        {FRAMEWORKS.map((f, i) => (
          <motion.div
            key={f.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className="card-hover rounded-xl border border-slate-800 bg-slate-900/40 p-5"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-100">{f.name}</h3>
                <div className="text-[10px] mono text-emerald-400 uppercase tracking-widest mt-0.5">{f.kind} · {f.scope}</div>
              </div>
              <span className="text-[10px] mono px-2 py-1 rounded border border-slate-700 text-slate-400">{f.enforcement}</span>
            </div>
            <p className="mt-3 text-sm text-slate-400">{f.desc}</p>
            <div className="mt-4 pt-4 border-t border-slate-800/70 flex items-center gap-2 text-xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-slate-400">Focus:</span>
              <span className="text-slate-200">{f.focus}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <InsightBox label="Non-compliance costs" tone="amber">
        Under the EU AI Act, penalties reach €35M or 7% of global annual turnover for prohibited practices —
        whichever is higher. AI governance is now a board-level concern.
      </InsightBox>
    </>
  );
}
