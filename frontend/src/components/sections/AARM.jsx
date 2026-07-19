import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { DiagramFrame, Node, AttackMarker, Connect, LayerBand, box } from './_diagrams';
import { Bot, Scale, Shield, ScrollText, XCircle, CheckCircle2 } from 'lucide-react';

const STAGES = [
  { icon: Bot, name: 'Intent Extraction', desc: 'Parse the proposed action into structured intent: verb, object, target, side-effects.' },
  { icon: Scale, name: 'Risk Scoring', desc: 'Score against blast radius, reversibility, data sensitivity, and user consent history.' },
  { icon: Shield, name: 'Policy Enforcement', desc: 'Evaluate against declared policies (allow / deny / require HITL / rate-limit).' },
  { icon: ScrollText, name: 'Tamper-Evident Log', desc: 'Every decision recorded to an append-only, cryptographically-chained audit trail.' },
];

export default function AARM() {
  const agent = box(40, 55, 140, 55);
  const intent = box(220, 55, 140, 55);
  const risk = box(400, 55, 140, 55);
  const policy = box(580, 55, 200, 55);

  const allow = box(80, 195, 170, 55);
  const hitl = box(310, 195, 170, 55);
  const reject = box(540, 195, 170, 55);

  const log = box(260, 315, 300, 50);

  return (
    <>
      <SectionHeader
        id="aarm"
        kicker="16 · Runtime Control"
        title="AARM — Autonomous Action Runtime Management"
        subtitle="AARM is a runtime security framework for agents. It intercepts every action the LLM proposes, evaluates intent and risk against policy, executes only what is authorized, and records every decision in a tamper-evident log."
      />

      <DiagramFrame title="AARM Decision Flow" subtitle="action → intent → risk → policy → execute or reject" viewBox="0 0 820 400" height={440}>
        <LayerBand x="20" y="20" w="780" h="360" label="AARM Runtime" tone="emerald" />

        <Node x={agent.x} y={agent.y} w={agent.w} h={agent.h} title="LLM Agent" sub="proposes action" tone="sky" />
        <Node x={intent.x} y={intent.y} w={intent.w} h={intent.h} title="Intent Parser" sub="verb + params" tone="emerald" />
        <Node x={risk.x} y={risk.y} w={risk.w} h={risk.h} title="Risk Scorer" sub="blast radius" tone="emerald" />
        <Node x={policy.x} y={policy.y} w={policy.w} h={policy.h} title="Policy Engine" sub="opa / rego / custom" tone="emerald" />

        <Node x={allow.x} y={allow.y} w={allow.w} h={allow.h} title="Allow → Execute" sub="low risk" tone="emerald" />
        <Node x={hitl.x} y={hitl.y} w={hitl.w} h={hitl.h} title="HITL Required" sub="medium risk" tone="amber" />
        <Node x={reject.x} y={reject.y} w={reject.w} h={reject.h} title="Reject + Alert" sub="policy violation" tone="rose" />

        <Node x={log.x} y={log.y} w={log.w} h={log.h} title="Tamper-Evident Audit Log" sub="hash-chained · append-only" tone="slate" />

        <Connect from={agent} to={intent} tone="sky" animated />
        <Connect from={intent} to={risk} tone="emerald" animated />
        <Connect from={risk} to={policy} tone="emerald" animated />
        <Connect from={policy} to={allow} tone="emerald" animated />
        <Connect from={policy} to={hitl} tone="amber" animated />
        <Connect from={policy} to={reject} tone="rose" animated />
        <Connect from={allow} to={log} tone="emerald" dashed />
        <Connect from={hitl} to={log} tone="amber" dashed />
        <Connect from={reject} to={log} tone="rose" dashed />

        <AttackMarker x={30} y={145} id="R1" label="Prompt injection tries to skip policy" />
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
            <li>• No SIEM integration — alerts disappear</li>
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
