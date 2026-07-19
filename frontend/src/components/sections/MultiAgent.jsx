import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { DiagramFrame, Node, AttackMarker, Connect, box } from './_diagrams';
import { MessageSquare, GitBranch, AlertOctagon, Users } from 'lucide-react';

const PATTERNS = [
  { icon: MessageSquare, name: 'Inter-Agent Injection', desc: 'One compromised agent injects instructions into messages sent to peer agents. The receiving agent trusts the sender and executes.', defense: 'Message signing, agent identity verification, output validation between agents.' },
  { icon: GitBranch, name: 'Delegation Abuse', desc: 'Orchestrator delegates to specialized sub-agents. Attackers exploit the delegation contract to escalate privileges.', defense: 'Capability tokens with narrow scopes; explicit permission checks per delegation.' },
  { icon: AlertOctagon, name: 'Cascade Failure', desc: 'Malicious output from one agent poisons the shared blackboard; every downstream agent inherits and amplifies the corruption.', defense: 'Blackboard write validation; per-message anomaly scoring; agent quarantine.' },
  { icon: Users, name: 'Social Engineering of Agents', desc: 'Agents with personas can be manipulated via role-play, hypotheticals, or authority claims from other agents.', defense: 'Persona hardening; refuse-by-default for cross-agent instruction override.' },
];

export default function MultiAgent() {
  const orch = box(360, 30, 180, 60);
  const research = box(50, 190, 160, 60);
  const code = box(240, 190, 160, 60);
  const email = box(430, 190, 160, 60);
  const compromised = box(620, 190, 200, 60);
  const memory = box(240, 350, 260, 60);
  const extMcp = box(600, 350, 200, 60);

  return (
    <>
      <SectionHeader
        id="multiagent"
        kicker="10 · Autonomous Systems"
        title="Multi-Agent Security"
        subtitle="When multiple LLM agents collaborate, delegate, and negotiate, the attack surface explodes. An adversary who compromises one agent can pivot laterally across the entire agent network."
      />

      <DiagramFrame
        title="Multi-Agent Attack Graph"
        subtitle="orchestrator + specialists + shared memory"
        viewBox="0 0 900 500"
        height={540}
      >
        <Node x={orch.x} y={orch.y} w={orch.w} h={orch.h} title="Orchestrator" sub="planner / router" tone="emerald" />

        <Node x={research.x} y={research.y} w={research.w} h={research.h} title="Research Agent" sub="web + rag" tone="sky" />
        <Node x={code.x} y={code.y} w={code.w} h={code.h} title="Code Agent" sub="exec + tools" tone="sky" />
        <Node x={email.x} y={email.y} w={email.w} h={email.h} title="Email Agent" sub="send / read" tone="sky" />
        <Node x={compromised.x} y={compromised.y} w={compromised.w} h={compromised.h} title="Compromised Agent" sub="malicious plugin" tone="rose" />

        <Node x={memory.x} y={memory.y} w={memory.w} h={memory.h} title="Shared Blackboard / Memory" sub="agent-visible context" tone="amber" />
        <Node x={extMcp.x} y={extMcp.y} w={extMcp.w} h={extMcp.h} title="External MCP Server" sub="attacker-controlled" tone="rose" />

        {/* Legitimate delegation (dashed emerald) */}
        <Connect from={orch} to={research} tone="emerald" dashed />
        <Connect from={orch} to={code} tone="emerald" dashed />
        <Connect from={orch} to={email} tone="emerald" dashed />
        <Connect from={orch} to={compromised} tone="emerald" dashed />

        {/* Malicious pivots (solid rose, animated) */}
        <Connect from={compromised} to={extMcp} tone="rose" animated label="exfil data" />
        <Connect from={compromised} to={memory} tone="rose" animated label="poison memory" />
        <Connect from={memory} to={research} tone="rose" animated label="cascade" />
        <Connect from={memory} to={code} tone="rose" animated label="cascade" />
        <Connect from={memory} to={email} tone="rose" animated label="cascade" />

        {/* Attack markers positioned in the corners where there's clear space */}
        <AttackMarker x={840} y={220} id="MA1" labelAbove label="Entry point" />
        <AttackMarker x={155} y={445} id="MA2" label="Persistent poison" />
        <AttackMarker x={35} y={220} id="MA3" label="Lateral movement" />

        <text x="450" y="475" textAnchor="middle" className="svg-text-muted" fontSize="11" fontFamily="JetBrains Mono">
          Legitimate delegation (dashed emerald) → Malicious pivot (solid rose)
        </text>
      </DiagramFrame>

      <div className="mt-6 grid md:grid-cols-2 gap-3">
        {PATTERNS.map((p, i) => {
          const Icon = p.icon;
          return (
            <motion.div key={p.name} initial={{opacity:0,y:8}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay: i*0.05}} className="card-hover rounded-xl border border-slate-800 bg-slate-900/40 p-5">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-rose-400" />
                </div>
                <div className="font-semibold text-slate-100">{p.name}</div>
              </div>
              <p className="mt-3 text-sm text-slate-400">{p.desc}</p>
              <div className="mt-3 pt-3 border-t border-slate-800/70">
                <div className="text-[10px] mono text-emerald-400 uppercase tracking-widest">Defense</div>
                <p className="mt-1 text-xs text-slate-300">{p.defense}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <InsightBox label="Trust boundaries" tone="emerald">
        Every agent-to-agent connection is a trust boundary. Treat inter-agent messages like untrusted user
        input: validate, sanitize, verify identity, and never trust the payload just because it comes from a
        peer agent.
      </InsightBox>
    </>
  );
}
