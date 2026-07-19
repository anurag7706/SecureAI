import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { CheckSquare, ChevronRight } from 'lucide-react';

const PLAYBOOKS = [
  {
    title: 'EU AI Act — High-Risk System',
    tone: 'rose',
    items: [
      'Risk management system in place across the full lifecycle',
      'Data governance: training data quality, bias detection, documented lineage',
      'Technical documentation: architecture, training method, evaluation results',
      'Human oversight: intervention capability, override authority',
      'Accuracy, robustness & cybersecurity: adversarial robustness testing',
      'Registered in EU database; conformity assessment completed',
      'Post-market monitoring: incident logging & reporting to authorities',
    ],
  },
  {
    title: 'NIST AI RMF (Govern · Map · Measure · Manage)',
    tone: 'emerald',
    items: [
      'GOVERN: AI risk officer appointed; documented risk tolerance',
      'MAP: AI system inventory + context of intended use',
      'MEASURE: red teaming schedule + bias evaluation + drift monitoring',
      'MANAGE: risk register with owners, mitigations, residuals accepted',
      'Third-party risk: vendor AI attestations collected',
      'Trustworthiness metrics tracked over time',
    ],
  },
  {
    title: 'OWASP LLM Top 10 — Runtime',
    tone: 'sky',
    items: [
      'LLM01 Prompt Injection: input classifier + guardrails deployed',
      'LLM02 Sensitive Disclosure: PII detector + output filter',
      'LLM03 Supply Chain: SBOM + weight signing + dep scanning',
      'LLM04 Poisoning: RAG source verification + document signing',
      'LLM05 Output Handling: sandbox + parameterized queries downstream',
      'LLM06 Excessive Agency: least-privilege tools + HITL for destructive ops',
      'LLM07 Prompt Leakage: canary tokens + extraction detection',
      'LLM08 Vector Weaknesses: similarity monitoring + embedding sanitization',
      'LLM09 Misinformation: citations required for factual claims',
      'LLM10 Unbounded Consumption: rate + cost limits per user & session',
    ],
  },
  {
    title: 'ISO/IEC 42001 — AI Management System',
    tone: 'amber',
    items: [
      'AI policy documented and approved by leadership',
      'Impact assessments for each AI system',
      'Operational controls for dev, deploy, monitor phases',
      'Internal audit program with AI-specific scope',
      'Management review cadence — quarterly minimum',
      'Continual improvement loop with CAPA tracking',
    ],
  },
];

const TONE_MAP = {
  rose: 'border-rose-500/30 bg-rose-500/[0.03]',
  emerald: 'border-emerald-500/30 bg-emerald-500/[0.03]',
  sky: 'border-sky-500/30 bg-sky-500/[0.03]',
  amber: 'border-amber-500/30 bg-amber-500/[0.03]',
};
const BAR = { rose: 'bg-rose-500', emerald: 'bg-emerald-500', sky: 'bg-sky-500', amber: 'bg-amber-500' };

export default function Compliance() {
  return (
    <>
      <SectionHeader
        id="compliance"
        kicker="22 · Compliance"
        title="Compliance Playbook"
        subtitle="Actionable checklists mapped to the major frameworks. Use these as a starting point for internal audits and readiness reviews — not as legal advice."
      />

      <div className="mt-8 grid lg:grid-cols-2 gap-4">
        {PLAYBOOKS.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{opacity:0, y:12}}
            whileInView={{opacity:1, y:0}}
            viewport={{once:true, margin:'-40px'}}
            transition={{delay: i*0.05}}
            className={`rounded-xl border ${TONE_MAP[p.tone]} overflow-hidden`}
          >
            <div className="flex items-center gap-3 px-5 py-3 border-b border-slate-800/60">
              <div className={`w-1.5 h-6 rounded ${BAR[p.tone]}`} />
              <h3 className="font-semibold text-slate-100">{p.title}</h3>
            </div>
            <ul className="p-5 space-y-2">
              {p.items.map((it, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-300">
                  <CheckSquare className="w-3.5 h-3.5 mt-0.5 text-emerald-400 flex-shrink-0" />
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/40 p-5">
        <div className="text-[10px] mono text-slate-400 uppercase tracking-widest">Quick self-assessment</div>
        <div className="mt-3 grid md:grid-cols-3 gap-3 text-sm">
          {[
            'Do you have an AI system inventory with owners?',
            'Is there a red-team cadence for every model in production?',
            'Can you produce an SBOM for any deployed AI system in under 10 minutes?',
            'Are prompt injection attempts logged, alerted, and reviewed?',
            'Is there an incident-response playbook specific to AI incidents?',
            'Do you have documented risk tolerance thresholds signed by leadership?',
          ].map((q, i) => (
            <div key={i} className="flex items-start gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-3">
              <ChevronRight className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
              <div className="text-slate-300 text-xs">{q}</div>
            </div>
          ))}
        </div>
      </div>

      <InsightBox label="Compliance is a floor, not a ceiling" tone="amber">
        Passing an audit does not mean you are secure. Use these playbooks as the minimum baseline, then layer
        the technical defenses documented throughout this guide on top.
      </InsightBox>
    </>
  );
}
