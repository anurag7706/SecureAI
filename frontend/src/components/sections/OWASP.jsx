import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { OWASP_TOP10 } from '../../data/mock';
import { ShieldAlert } from 'lucide-react';

function rankBucket(rank) {
  if (rank <= 3) return { label: 'Highest Risk', tone: 'rose' };
  if (rank <= 7) return { label: 'High Risk', tone: 'amber' };
  return { label: 'Emerging', tone: 'sky' };
}

const TONES = {
  rose: 'border-rose-500/30 bg-rose-500/[0.04] text-rose-300',
  amber: 'border-amber-500/30 bg-amber-500/[0.04] text-amber-300',
  sky: 'border-sky-500/30 bg-sky-500/[0.04] text-sky-300',
};

export default function OWASP() {
  return (
    <>
      <SectionHeader
        id="owasp"
        kicker="07 · 2025 Edition"
        title="OWASP Top 10 for LLMs"
        subtitle="The definitive list of the most critical security risks in LLM applications, developed through community consensus and real-world incident analysis."
      />

      <div className="mt-8 grid gap-3">
        {OWASP_TOP10.map((item, i) => {
          const bucket = rankBucket(item.rank);
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              className="card-hover rounded-xl border border-slate-800 bg-slate-900/40 p-5"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 text-center">
                  <div className="text-3xl font-black text-gradient-emerald leading-none">#{item.rank}</div>
                  <div className="text-[10px] mono text-slate-500 mt-1">{item.id}</div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-lg font-semibold text-slate-100">{item.title}</h4>
                    <span className={`text-[9px] mono uppercase tracking-widest px-1.5 py-0.5 rounded border ${TONES[bucket.tone]}`}>{bucket.label}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-400">{item.desc}</p>
                  <div className="mt-3 grid md:grid-cols-2 gap-3">
                    <div className="rounded-md bg-rose-500/[0.04] border border-rose-500/15 px-3 py-2">
                      <div className="text-[9px] mono text-rose-400 uppercase tracking-widest">Impact</div>
                      <div className="text-xs text-slate-300 mt-0.5">{item.impact}</div>
                    </div>
                    <div className="rounded-md bg-emerald-500/[0.04] border border-emerald-500/15 px-3 py-2">
                      <div className="text-[9px] mono text-emerald-400 uppercase tracking-widest">Mitigations</div>
                      <div className="text-xs text-slate-300 mt-0.5">{item.mitigations}</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <InsightBox label="Reference" tone="emerald">
        Full details at OWASP genai.owasp.org. OWASP Top 10 for LLM Applications v1.1 (2025).
      </InsightBox>
    </>
  );
}
