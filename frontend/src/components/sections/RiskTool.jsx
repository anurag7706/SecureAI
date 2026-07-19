import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './_shared';
import { Slider } from '../ui/slider';
import { Gauge } from 'lucide-react';

const DIMS = [
  { key: 'data', label: 'Data Sensitivity', weight: 0.30, low: 'Public Data', high: 'Regulated PII/PHI' },
  { key: 'access', label: 'Model Access Level', weight: 0.25, low: 'Internal Only', high: 'Public API' },
  { key: 'integration', label: 'Integration Depth', weight: 0.20, low: 'Low-Risk Automation', high: 'Autonomous Decisions' },
  { key: 'reg', label: 'Regulatory Exposure', weight: 0.25, low: 'Minimal', high: 'EU AI Act + HIPAA' },
];

function level(score) {
  if (score < 30) return { label: 'Low', tone: 'emerald', rec: 'Basic AI security practices are sufficient. Focus on foundational guardrails.' };
  if (score < 55) return { label: 'Moderate', tone: 'sky', rec: 'Standard AI security controls should be sufficient. Implement basic guardrails and monitoring.' };
  if (score < 75) return { label: 'High', tone: 'amber', rec: 'Comprehensive AI security program required: guardrails, red teaming, monitoring, HITL for sensitive actions.' };
  return { label: 'Critical', tone: 'rose', rec: 'Full defense-in-depth: guardrails, AARM, red teaming, HITL, incident response drills, and compliance audits.' };
}

const TONES = {
  emerald: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/[0.05]',
  sky: 'text-sky-400 border-sky-500/40 bg-sky-500/[0.05]',
  amber: 'text-amber-400 border-amber-500/40 bg-amber-500/[0.05]',
  rose: 'text-rose-400 border-rose-500/40 bg-rose-500/[0.05]',
};

export default function RiskTool() {
  const [vals, setVals] = useState({ data: 30, access: 30, integration: 30, reg: 35 });

  const score = useMemo(() => {
    return DIMS.reduce((sum, d) => sum + vals[d.key] * d.weight, 0);
  }, [vals]);

  const lvl = level(score);
  const percent = Math.min(100, Math.max(0, score));

  return (
    <>
      <SectionHeader
        id="risk-tool"
        kicker="17 · Interactive"
        title="Risk Assessment Tool"
        subtitle="Assess your AI system's security risk posture across four key dimensions. Adjust the sliders to calculate a weighted real-time risk score."
      />

      <div className="mt-8 grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-xl border border-slate-800 bg-slate-900/40 p-6 space-y-6">
          {DIMS.map((d) => (
            <div key={d.key}>
              <div className="flex items-baseline justify-between">
                <label className="text-sm font-semibold text-slate-100">{d.label}</label>
                <span className="text-[10px] mono text-emerald-400 uppercase tracking-widest">Weight {(d.weight * 100)}%</span>
              </div>
              <div className="mt-3">
                <Slider
                  value={[vals[d.key]]}
                  onValueChange={(v) => setVals({ ...vals, [d.key]: v[0] })}
                  min={0} max={100} step={1}
                />
              </div>
              <div className="mt-2 flex justify-between text-[10px] mono text-slate-500">
                <span>{d.low}</span>
                <span className="text-emerald-400">{vals[d.key]}</span>
                <span>{d.high}</span>
              </div>
            </div>
          ))}
        </div>

        <motion.div
          animate={{ scale: [1, 1.01, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className={`rounded-xl border ${TONES[lvl.tone]} p-6 flex flex-col items-center justify-center text-center`}
        >
          <Gauge className="w-10 h-10 mb-3" />
          <div className="text-[10px] mono uppercase tracking-widest opacity-80">Risk Score</div>
          <div className="text-6xl font-black mono mt-1">{score.toFixed(1)}</div>
          <div className="text-xs mono uppercase tracking-widest mt-2">of 100 · {lvl.label}</div>

          <div className="mt-5 w-full h-2 rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500" style={{ width: `${percent}%` }} />
          </div>

          <p className="mt-5 text-xs text-slate-300 leading-relaxed">{lvl.rec}</p>
        </motion.div>
      </div>

      <div className="mt-6 text-[11px] mono text-slate-500 text-center">
        Formula: (Data × 0.30) + (Access × 0.25) + (Integration × 0.20) + (Regulatory × 0.25) — Educational tool only.
      </div>
    </>
  );
}
