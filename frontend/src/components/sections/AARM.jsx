import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { DiagramFrame, Node, AttackMarker, Arrow, LayerBand } from './_diagrams';
import { Bot, Scale, Shield, ScrollText, XCircle, CheckCircle2 } from 'lucide-react';

const STAGES = [
  { icon: Bot, name: 'Intent Extraction', desc: 'Parse the proposed action into structured intent: verb, object, target, side-effects.' },
  { icon: Scale, name: 'Risk Scoring', desc: 'Score against blast radius, reversibility, data sensitivity, and user consent history.' },
  { icon: Shield, name: 'Policy Enforcement', desc: 'Evaluate against declared policies (allow / deny / require HITL / rate-limit).' },
  { icon: ScrollText, name: 'Tamper-Evident Log', desc: 'Every decision recorded to an append-only, cryptographically-chained audit trail.' },
];

export default function AARM() {
  return (
    <>
      <SectionHeader
        id="aarm"
        kicker="16 · Runtime Control"
        title="AARM — Autonomous Action Runtime Management"
        subtitle="AARM is a runtime security framework for agents. It intercepts every action the LLM proposes, evaluates intent and risk against policy, executes only what is authorized, and records every decision in a tamper-evident log."
      />

      <DiagramFrame title="AARM Decision Flow" subtitle="proposed action → intent → risk → policy → execute or reject" viewBox="0 0 820 380" height={420}>
        <LayerBand x="20" y="20" w="780" h="340" label="AARM Runtime" tone="emerald" animated />

        <Node x="40" y="60" w="140" h="56" title="LLM Agent" sub="proposes action" tone="sky" animated />
        <Node x="220" y="60" w="140" h="56" title="Intent Parser" sub="verb + params" tone="emerald" animated />
        <Node x="400" y="60" w="140" h="56" title="Risk Scorer" sub="blast radius" tone="emerald" animated />
        <Node x="580" y="60" w="200" h="56" title="Policy Engine" sub="OPA / Rego / custom" tone="emerald" animated />

        <Node x="110" y="180" w="170" h="56" title="Allow → Execute" sub="low risk" tone="emerald" animated />
        <Node x="320" y="180" w="170" h="56" title="HITL Required" sub="medium risk" tone="amber" animated />
        <Node x="530" y="180" w="170" h="56" title="Reject + Alert" sub="policy violation" tone="rose" />

        <Node x="260" y="290" w="300" h="46" title="Tamper-Evident Audit Log" sub="hash-chained · append-only" tone="slate" />

        <Arrow x1="180" y1="88" x2="220" y2="88" tone="sky" animated />
        <Arrow x1="360" y1="88" x2="400" y2="88" />
        <Arrow x1="540" y1="88" x2="580" y2="88" />
        <Arrow x1="640" y1="116" x2="195" y2="178" tone="emerald" animated />
        <Arrow x1="680" y1="116" x2="405" y2="178" tone="amber" animated />
        <Arrow x1="720" y1="116" x2="615" y2="178" tone="rose" />

        <Arrow x1="195" y1="236" x2="350" y2="288" tone="emerald" dashed />
        <Arrow x1="405" y1="236" x2="400" y2="288" tone="amber" dashed />
        <Arrow x1="615" y1="236" x2="450" y2="288" tone="rose" dashed />

        <AttackMarker x="760" y="120" id="R1" label="Prompt injection tries to skip policy" />
      </DiagramFrame>

      <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-4 gap-3">
        {STAGES.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div key={s.name} initial={{opacity:0, y:8}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay: i*0.05}} className="rounded-xl border border-emerald-500/20 bg-gradient-to-b from-emerald-500/[0.04] to-transparent p-4">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                <Icon className="w-4 h-4 text-emerald-300" />
              </div>
              <div className="mt-3 text-[10px] mono text-slate-500">STEP {i + 1}</div>
              <div className="font-semibold text-slate-100 text-sm">{s.name}</div>
              <p className="mt-1 text-xs text-slate-400">{s.desc}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 grid md:grid-cols-2 gap-3">
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-5">
          <div className="flex items-center gap-2 text-emerald-400 text-[10px] mono uppercase tracking-widest"><CheckCircle2 className="w-3.5 h-3.5" /> When AARM helps</div>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
            <li>• Agents with tool / MCP / code execution access</li>
            <li>• Systems where actions have real-world consequences</li>
            <li>• Multi-tenant deployments requiring per-user policies</li>
            <li>• Regulated environments needing auditable AI actions</li>
          </ul>
        </div>
        <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.04] p-5">
          <div className="flex items-center gap-2 text-rose-400 text-[10px] mono uppercase tracking-widest"><XCircle className="w-3.5 h-3.5" /> Common AARM pitfalls</div>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
            <li>• Policies written by devs, not security teams</li>
            <li>• No integration with SIEM — alerts disappear</li>
            <li>• Ignoring the audit log until an incident</li>
            <li>• HITL fatigue: too many prompts → rubber-stamping</li>
          </ul>
        </div>
      </div>

      <InsightBox label="AARM principle" tone="emerald">
        You can't align every LLM output, but you can control every LLM action. AARM shifts security from
        “hope the model behaves” to “the model can only do what policy allows”.
      </InsightBox>
    </>
  );
}
