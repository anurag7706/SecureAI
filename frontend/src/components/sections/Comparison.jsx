import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { COMPARISON } from '../../data/mock';

export default function Comparison() {
  return (
    <>
      <SectionHeader
        id="comparison"
        kicker="13 · Comparison"
        title="AI Security vs. Traditional Security"
        subtitle="AI security introduces fundamentally new challenges that traditional frameworks do not address. Understanding the differences is essential for security professionals transitioning to AI security."
      />

      <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/30 overflow-hidden">
        <div className="grid grid-cols-3 border-b border-slate-800 bg-slate-900/60">
          <div className="px-4 py-3 text-[10px] mono uppercase tracking-widest text-slate-400">Dimension</div>
          <div className="px-4 py-3 text-[10px] mono uppercase tracking-widest text-slate-400 border-l border-slate-800">Traditional</div>
          <div className="px-4 py-3 text-[10px] mono uppercase tracking-widest text-emerald-400 border-l border-slate-800">AI Security</div>
        </div>
        {COMPARISON.map((row, i) => (
          <motion.div
            key={row[0]}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.03 }}
            className="grid grid-cols-3 border-b border-slate-800/60 last:border-b-0 hover:bg-emerald-500/[0.02] transition-colors"
          >
            <div className="px-4 py-3.5 text-sm font-medium text-slate-100">{row[0]}</div>
            <div className="px-4 py-3.5 text-xs text-slate-400 border-l border-slate-800">{row[1]}</div>
            <div className="px-4 py-3.5 text-xs text-slate-300 border-l border-slate-800">{row[2]}</div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 grid md:grid-cols-3 gap-3">
        {[
          { t: 'WAF Cannot Detect Prompt Injection', d: 'WAFs detect SQLi and XSS — patterns. Prompt injection is natural language, undetectable to signature rules.' },
          { t: 'SIEM Rules Miss AI Threats', d: 'Traditional SIEM monitors network and auth. It does not analyze LLM interactions or context manipulations.' },
          { t: 'SAST/DAST Cannot Test Behavior', d: 'Code analyzers cannot test if an LLM can be jailbroken. AI needs Garak, PyRIT, Promptfoo.' },
        ].map((c) => (
          <div key={c.t} className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
            <div className="text-sm font-semibold text-rose-300">{c.t}</div>
            <p className="mt-2 text-xs text-slate-400">{c.d}</p>
          </div>
        ))}
      </div>

      <InsightBox label="Key Takeaway" tone="emerald">
        AI security is not a subset of application security — it is a new discipline with unique threats,
        tools, and techniques. Traditional-only controls create dangerous blind spots.
      </InsightBox>
    </>
  );
}
