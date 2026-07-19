import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { UserCircle, FileEdit, Fingerprint, EyeOff, Zap, TrendingUp, Brain } from 'lucide-react';

const STRIDE = [
  { letter: 'S', icon: UserCircle, cat: 'Spoofing', ai: 'MCP server impersonation, fake RAG documents, identity theft', ctrl: 'Mutual TLS, API key rotation, digital signatures' },
  { letter: 'T', icon: FileEdit, cat: 'Tampering', ai: 'RAG poisoning, memory store manipulation, prompt injection', ctrl: 'Content integrity, data provenance, write-once storage' },
  { letter: 'R', icon: Fingerprint, cat: 'Repudiation', ai: 'Untraceable tool calls, anonymized injections, memory edits', ctrl: 'Immutable audit logs, cryptographic attestation' },
  { letter: 'I', icon: EyeOff, cat: 'Information Disclosure', ai: 'System prompt leakage, PII exposure via RAG, model inversion', ctrl: 'Output filtering, differential privacy, data classification' },
  { letter: 'D', icon: Zap, cat: 'Denial of Service', ai: 'Context overflow, tool recursion loops, prompt flooding', ctrl: 'Rate limiting, input length caps, cost budgeting' },
  { letter: 'E', icon: TrendingUp, cat: 'Elevation of Privilege', ai: 'Tool abuse, function call injection, MCP privilege escalation', ctrl: 'Least privilege, HITL, tool sandboxing' },
  { letter: 'AI', icon: Brain, cat: 'AI Alignment', ai: 'Jailbreaks, goal misgeneralization, reward hacking', ctrl: 'RLHF, constitutional AI, red teaming, behavioral monitoring' },
];

export default function ThreatModeling() {
  return (
    <>
      <SectionHeader
        id="threat-modeling"
        kicker="15 · Methodology"
        title="Threat Modeling for AI (STRIDE-AI)"
        subtitle="An extension of the classic STRIDE methodology, adapted for AI systems. Each category maps to specific AI attack patterns and defenses."
      />

      <div className="mt-8 space-y-3">
        {STRIDE.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.cat}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="card-hover rounded-xl border border-slate-800 bg-slate-900/40 p-4 flex gap-4"
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 border border-emerald-500/30 flex flex-col items-center justify-center">
                <Icon className="w-4 h-4 text-emerald-300" />
                <span className="mono text-xs font-black text-emerald-300 mt-0.5">{s.letter}</span>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-slate-100">{s.cat}</h4>
                <div className="mt-2 grid md:grid-cols-2 gap-3 text-xs">
                  <div>
                    <div className="text-[9px] mono text-rose-400 uppercase tracking-widest">AI Examples</div>
                    <div className="text-slate-300 mt-1">{s.ai}</div>
                  </div>
                  <div>
                    <div className="text-[9px] mono text-emerald-400 uppercase tracking-widest">Controls</div>
                    <div className="text-slate-300 mt-1">{s.ctrl}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <InsightBox label="Best Practice" tone="emerald">
        Threat models should be living documents updated with each major system change. Schedule quarterly
        reviews and ad-hoc reviews for significant changes.
      </InsightBox>
    </>
  );
}
