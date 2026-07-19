import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, Quote, InsightBox } from './_shared';
import { ShieldCheck, Lock, Layers, Radar, Wrench, Eye, Zap } from 'lucide-react';

const LAYERS = [
  { icon: Radar, name: 'Network Security', desc: 'Firewalls, WAF, API gateways' },
  { icon: Lock, name: 'Identity & Access', desc: 'AuthN/AuthZ, MFA, RBAC' },
  { icon: Zap, name: 'Input Security', desc: 'Guardrails, injection detection, sanitization' },
  { icon: Layers, name: 'Model Security', desc: 'Alignment, adversarial training, red teaming' },
  { icon: ShieldCheck, name: 'Data Security', desc: 'Encryption, access controls, provenance' },
  { icon: Wrench, name: 'Output Security', desc: 'Validation, content filtering, rate limiting' },
  { icon: Eye, name: 'Monitoring', desc: 'Anomaly detection, audit logging, IR' },
];

const PRINCIPLES = [
  { n: 1, t: 'Verify Explicitly', d: 'Every AI interaction is authenticated and authorized. No implicit trust.' },
  { n: 2, t: 'Least Privilege', d: 'AI systems receive minimum permissions needed for their function.' },
  { n: 3, t: 'Assume Breach', d: 'Design assuming the LLM, user, or infra may be compromised.' },
  { n: 4, t: 'Continuous Monitoring', d: 'Monitor all AI interactions in real-time with AI-specific detection.' },
  { n: 5, t: 'Micro-Segmentation', d: 'Isolate AI components. No lateral movement from LLM to databases.' },
  { n: 6, t: 'Automate Security', d: 'Automated red teaming, continuous scanning, policy-as-code.' },
];

export default function Defense() {
  return (
    <>
      <SectionHeader
        id="defense"
        kicker="18 · Zero Trust for AI"
        title="Defense Strategy"
        subtitle="A comprehensive defense strategy combines multiple layers of protection with continuous monitoring and response. These principles form the foundation of a robust AI security program."
      />

      <h3 className="mt-8 text-lg font-semibold text-slate-100">Defense-in-Depth Layers</h3>
      <div className="mt-3 grid md:grid-cols-2 lg:grid-cols-4 gap-3">
        {LAYERS.map((l, i) => {
          const Icon = l.icon;
          return (
            <motion.div
              key={l.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="card-hover rounded-xl border border-emerald-500/20 bg-gradient-to-b from-emerald-500/[0.04] to-transparent p-4"
            >
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                <Icon className="w-4 h-4 text-emerald-300" />
              </div>
              <div className="mt-3 text-[10px] mono text-slate-500">L{i + 1}</div>
              <div className="text-sm font-semibold text-slate-100">{l.name}</div>
              <p className="mt-1 text-xs text-slate-400">{l.desc}</p>
            </motion.div>
          );
        })}
      </div>

      <h3 className="mt-10 text-lg font-semibold text-slate-100">Zero Trust Principles</h3>
      <div className="mt-3 grid md:grid-cols-2 lg:grid-cols-3 gap-3">
        {PRINCIPLES.map((p, i) => (
          <motion.div
            key={p.n}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className="rounded-xl border border-slate-800 bg-slate-900/40 p-4"
          >
            <div className="text-2xl font-black text-gradient-emerald mono">{String(p.n).padStart(2,'0')}</div>
            <div className="mt-1 text-sm font-semibold text-slate-100">{p.t}</div>
            <p className="mt-1 text-xs text-slate-400">{p.d}</p>
          </motion.div>
        ))}
      </div>

      <h3 className="mt-10 text-lg font-semibold text-slate-100">Incident Response for AI</h3>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {['Preparation', 'Detection', 'Containment', 'Eradication', 'Recovery', 'Lessons Learned'].map((step, i) => (
          <React.Fragment key={step}>
            <div className="px-3 py-2 rounded-lg border border-emerald-500/20 bg-emerald-500/[0.04] text-sm text-slate-200">
              <span className="mono text-[10px] text-emerald-400 mr-2">0{i + 1}</span>{step}
            </div>
            {i < 5 && <span className="text-emerald-500/40 mono">›</span>}
          </React.Fragment>
        ))}
      </div>

      <Quote author="AI Security Field Guide, Anurag Mishra (2026)">
        AI security is not a destination — it is a continuous journey of adaptation. The threat landscape
        evolves with every new capability, and our defenses must evolve with equal velocity.
      </Quote>

      <InsightBox label="The Future" tone="emerald">
        As AI systems evolve from chatbots to autonomous agents managing critical infrastructure, the security
        paradigm must shift from perimeter defense to identity-centric, continuous verification. The
        organizations that invest today will be the resilient ones of tomorrow.
      </InsightBox>
    </>
  );
}
