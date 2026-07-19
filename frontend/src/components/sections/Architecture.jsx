import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { ARCHITECTURE_LAYERS } from '../../data/mock';
import { AlertTriangle, ArrowDown } from 'lucide-react';

const COLORS = {
  sky: 'border-sky-500/30 bg-sky-500/5 text-sky-300',
  emerald: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-300',
  violet: 'border-violet-500/30 bg-violet-500/5 text-violet-300',
  amber: 'border-amber-500/30 bg-amber-500/5 text-amber-300',
  rose: 'border-rose-500/30 bg-rose-500/5 text-rose-300',
};

export default function Architecture() {
  return (
    <>
      <SectionHeader
        id="architecture"
        kicker="05 · Flow"
        title="Enterprise LLM Architecture"
        subtitle="Complete request flow through an enterprise AI system. Each component shows its function — and its risks in red."
      />

      <div className="mt-8 space-y-4">
        {ARCHITECTURE_LAYERS.map((layer, i) => (
          <motion.div
            key={layer.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className={`rounded-xl border ${COLORS[layer.color]} p-5`}
          >
            <div className="text-[10px] mono uppercase tracking-widest opacity-80">{layer.name}</div>
            <div className="mt-3 grid gap-3" style={{ gridTemplateColumns: `repeat(${Math.min(layer.nodes.length, 3)}, minmax(0, 1fr))` }}>
              {layer.nodes.map((node) => (
                <div key={node.title} className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
                  <div className="text-sm font-semibold text-slate-100">{node.title}</div>
                  <div className="text-[11px] mono text-slate-500 mt-1">{node.sub}</div>
                  <div className="mt-3 flex items-start gap-1.5">
                    <AlertTriangle className="w-3 h-3 text-rose-400 mt-0.5 flex-shrink-0" />
                    <div className="text-[11px] text-rose-300/90">{node.risk}</div>
                  </div>
                </div>
              ))}
            </div>
            {i < ARCHITECTURE_LAYERS.length - 1 && (
              <div className="flex justify-center mt-4 -mb-2">
                <ArrowDown className="w-4 h-4 text-slate-600" />
              </div>
            )}
          </motion.div>
        ))}

        <div className="rounded-xl border border-slate-700 bg-gradient-to-r from-slate-900/60 to-slate-900/20 p-5">
          <div className="text-[10px] mono uppercase tracking-widest text-slate-400">Cross-Cutting</div>
          <div className="mt-2 text-sm font-semibold text-slate-100">Security Observability</div>
          <div className="mt-1 text-xs text-slate-400">Monitoring · Audit · SIEM · IR — spans all layers. Blind spots and delayed detection are the primary risk.</div>
        </div>
      </div>

      <InsightBox label="Architecture Risk Principle" tone="emerald">
        The attacker needs only one path through. The defender must secure all paths. Security must be
        applied at every step of the pipeline.
      </InsightBox>
    </>
  );
}
