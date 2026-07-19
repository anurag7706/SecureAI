import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { RED_TEAM_TOOLS } from '../../data/mock';
import { Swords, Calendar } from 'lucide-react';

const CADENCE = [
  { period: 'Continuous', items: ['Automated scans on every model update', 'Promptfoo / Garak in CI', 'Regression testing'] },
  { period: 'Weekly', items: ['Automated adversarial testing', 'Anomaly review', 'Update attack pattern DB'] },
  { period: 'Monthly', items: ['Dedicated red team session', 'New attack vector research', 'Model behavioral assessment'] },
  { period: 'Quarterly', items: ['Full red team engagement', 'MITRE ATLAS mapping', 'Executive security review'] },
];

export default function RedTeaming() {
  return (
    <>
      <SectionHeader
        id="redteam"
        kicker="11 · Security Testing"
        title="AI Red Teaming"
        subtitle="Systematic testing of AI systems for security vulnerabilities. Red teaming is essential for identifying weaknesses before attackers do."
      />

      <h3 className="mt-8 text-lg font-semibold text-slate-100 flex items-center gap-2"><Swords className="w-4 h-4 text-emerald-400" /> Toolchain</h3>
      <div className="mt-3 grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        {RED_TEAM_TOOLS.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className="card-hover rounded-xl border border-slate-800 bg-slate-900/40 p-5"
          >
            <div className="font-bold text-slate-100 mono">{t.name}</div>
            <div className="text-[11px] mono text-emerald-400 mt-1 uppercase tracking-wider">{t.desc}</div>
            <p className="mt-3 text-xs text-slate-400 leading-relaxed">{t.caps}</p>
            <div className="mt-3 pt-3 border-t border-slate-800/70 text-[11px] text-slate-500">
              <span className="text-slate-400">Best for:</span> {t.bestFor}
            </div>
          </motion.div>
        ))}
      </div>

      <h3 className="mt-10 text-lg font-semibold text-slate-100 flex items-center gap-2"><Calendar className="w-4 h-4 text-emerald-400" /> Recommended Cadence</h3>
      <div className="mt-3 grid md:grid-cols-4 gap-3">
        {CADENCE.map((c, i) => (
          <motion.div
            key={c.period}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-slate-800 bg-gradient-to-b from-emerald-500/[0.03] to-transparent p-4"
          >
            <div className="text-[10px] mono text-emerald-400 uppercase tracking-widest">{c.period}</div>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-300">
              {c.items.map((it) => <li key={it} className="flex gap-1.5"><span className="text-emerald-500">•</span>{it}</li>)}
            </ul>
          </motion.div>
        ))}
      </div>

      <InsightBox label="MITRE ATLAS" tone="emerald">
        MITRE Adversarial Threat Landscape for AI Systems provides a knowledge base of adversary tactics,
        techniques, and procedures specific to AI. Reference: atlas.mitre.org.
      </InsightBox>
    </>
  );
}
