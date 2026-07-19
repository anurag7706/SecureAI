import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { DiagramFrame, Node, AttackMarker, Arrow } from './_diagrams';
import { Users, MessageSquare, GitBranch, AlertOctagon } from 'lucide-react';

const PATTERNS = [
  { icon: MessageSquare, name: 'Inter-Agent Injection', desc: 'One compromised agent injects instructions into messages sent to peer agents. The receiving agent trusts the sender and executes.', defense: 'Message signing, agent identity verification, output validation between agents.' },
  { icon: GitBranch, name: 'Delegation Abuse', desc: 'Orchestrator agent delegates to specialized sub-agents. Attackers exploit the delegation contract to escalate privileges.', defense: 'Capability tokens with narrow scopes; explicit permission checks per delegation.' },
  { icon: AlertOctagon, name: 'Cascade Failure', desc: 'Malicious output from one agent poisons the shared blackboard; every downstream agent inherits and amplifies the corruption.', defense: 'Blackboard write validation; per-message anomaly scoring; agent quarantine.' },
  { icon: Users, name: 'Social Engineering of Agents', desc: 'Agents with personas can be manipulated via role-play, hypotheticals, or authority claims from other agents.', defense: 'Persona hardening; refuse-by-default for cross-agent instruction override.' },
];

export default function MultiAgent() {
  return (
    <>
      <SectionHeader
        id="multiagent"
        kicker="10 · Autonomous Systems"
        title="Multi-Agent Security"
        subtitle="When multiple LLM agents collaborate, delegate, and negotiate, the attack surface explodes. An adversary who compromises one agent can pivot laterally across the entire agent network."
      />

      <DiagramFrame title="Multi-Agent Attack Graph" subtitle="Orchestrator + specialist agents + shared memory" viewBox="0 0 820 460" height={500}>
        {/* Orchestrator */}
        <Node x="340" y="30" w="140" h="56" title="Orchestrator" sub="planner / router" tone="emerald" animated />

        {/* Specialist agents in a ring */}
        <Node x="60" y="170" w="140" h="56" title="Research Agent" sub="web search + rag" tone="sky" animated />
        <Node x="240" y="170" w="140" h="56" title="Code Agent" sub="exec + tools" tone="sky" animated />
        <Node x="420" y="170" w="140" h="56" title="Email Agent" sub="send / read" tone="sky" animated />
        <Node x="600" y="170" w="170" h="56" title="Compromised Agent" sub="malicious plugin" tone="rose" />

        {/* Shared memory */}
        <Node x="280" y="310" w="260" h="60" title="Shared Blackboard / Memory" sub="agent-visible context" tone="amber" animated />

        {/* External tool cluster */}
        <Node x="600" y="310" w="170" h="60" title="External MCP Server" sub="attacker-controlled" tone="rose" />

        {/* Legitimate flow */}
        <Arrow x1="390" y1="90" x2="140" y2="166" tone="emerald" dashed />
        <Arrow x1="400" y1="90" x2="310" y2="166" tone="emerald" dashed />
        <Arrow x1="420" y1="90" x2="485" y2="166" tone="emerald" dashed />
        <Arrow x1="440" y1="90" x2="680" y2="166" tone="emerald" dashed />

        {/* Malicious pivots */}
        <Arrow x1="680" y1="228" x2="680" y2="308" tone="rose" label="exfil data" />
        <Arrow x1="620" y1="200" x2="545" y2="340" tone="rose" label="poison memory" />
        <Arrow x1="390" y1="340" x2="140" y2="228" tone="rose" dashed label="cascade" />
        <Arrow x1="420" y1="340" x2="310" y2="228" tone="rose" dashed label="cascade" />
        <Arrow x1="450" y1="340" x2="485" y2="228" tone="rose" dashed label="cascade" />

        <AttackMarker x="760" y="200" id="MA1" label="Entry point" />
        <AttackMarker x="280" y="375" id="MA2" label="Persistent poison" />
        <AttackMarker x="100" y="235" id="MA3" label="Lateral movement" />

        <text x="400" y="430" textAnchor="middle" fill="var(--app-text-muted)" fontSize="11" fontFamily="JetBrains Mono">Legitimate delegation (dashed emerald) → Malicious pivot (solid rose)</text>
      </DiagramFrame>

      <div className="mt-6 grid md:grid-cols-2 gap-3">
        {PATTERNS.map((p, i) => {
          const Icon = p.icon;
          return (
            <motion.div key={p.name} initial={{opacity:0, y:8}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay: i*0.05}} className="card-hover rounded-xl border border-slate-800 bg-slate-900/40 p-5">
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
