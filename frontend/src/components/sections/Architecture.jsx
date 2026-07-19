import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { DiagramFrame, Node, AttackMarker, Connect, LayerBand, box } from './_diagrams';
import { AlertTriangle } from 'lucide-react';

const LAYER_CARDS = [
  { name: 'USER & EDGE', tone: 'sky', nodes: [{ title: 'User / Client', sub: 'Web · Mobile · API', risk: 'Prompt Injection · Jailbreaks · Credential Theft' }] },
  { name: 'API & SECURITY GATEWAY', tone: 'emerald', nodes: [
    { title: 'API Gateway', sub: 'Rate Limit · Routing · LB', risk: 'DoS · Bypass · Resource Exhaustion' },
    { title: 'AI Firewall', sub: 'Input Guardrails · Prompt Inspection', risk: 'Evasion · Guardrail Bypass' },
    { title: 'Output Guard', sub: 'Content Safety · PII Detection', risk: 'Bypass · Data Leakage' },
  ] },
  { name: 'AI PLATFORM', tone: 'violet', nodes: [
    { title: 'Context Builder', sub: 'System Prompt · History', risk: 'TOMA · System Prompt Leak' },
    { title: 'LLM Inference Engine', sub: 'Transformer · Alignment', risk: 'Jailbreak · Model Extraction' },
  ] },
  { name: 'EXTERNAL SERVICES', tone: 'amber', nodes: [
    { title: 'RAG Pipeline', sub: 'Retrieve · Embed · Rank', risk: 'Document Poisoning · Indirect Injection' },
    { title: 'MCP / Function Tools', sub: 'External APIs · Tool Exec', risk: 'Tool Abuse · MCP Injection · Data Exfil' },
    { title: 'Memory Store', sub: 'Session · Long-term', risk: 'Memory Poisoning · Cross-Session Leakage' },
  ] },
  { name: 'DATA & INFRASTRUCTURE', tone: 'rose', nodes: [
    { title: 'Vector DB', sub: 'Embeddings · Similarity', risk: 'Data Leakage · Embedding Inversion' },
    { title: 'Document Store', sub: 'Source Docs · Chunks', risk: 'Tampering · Unauthorized Modification' },
    { title: 'External APIs', sub: 'Databases · Third-Party', risk: 'Data Exfiltration · Supply Chain' },
    { title: 'Cloud / K8s / GPU', sub: 'Compute · Network', risk: 'Privilege Escalation · Container Breakout' },
  ] },
];

const TONE_MAP = {
  sky: 'border-sky-500/30 bg-sky-500/5 text-sky-300',
  emerald: 'border-emerald-500/30 bg-emerald-500/5 text-emerald-300',
  violet: 'border-violet-500/30 bg-violet-500/5 text-violet-300',
  amber: 'border-amber-500/30 bg-amber-500/5 text-amber-300',
  rose: 'border-rose-500/30 bg-rose-500/5 text-rose-300',
};

export default function Architecture() {
  // Define boxes with edge helpers for clean arrows
  const user = box(390, 45, 140, 55);
  const gw = box(70, 155, 170, 55);
  const fw = box(360, 155, 180, 55);
  const og = box(660, 155, 170, 55);
  const cb = box(220, 265, 200, 55);
  const llm = box(500, 265, 220, 55);
  const rag = box(70, 380, 170, 55);
  const mcp = box(360, 380, 180, 55);
  const mem = box(660, 380, 200, 55);
  const vdb = box(40, 495, 170, 55);
  const dstore = box(240, 495, 180, 55);
  const extapi = box(450, 495, 170, 55);
  const cloud = box(640, 495, 220, 55);
  const siem = box(310, 610, 300, 42);

  return (
    <>
      <SectionHeader
        id="architecture"
        kicker="06 · End-to-End Flow"
        title="Enterprise LLM Architecture"
        subtitle="Complete request flow through an enterprise AI system. Each component shows its function — and its risks. Animated data-flow lines indicate live request paths; pulsing red markers mark attack surface points."
      />

      <DiagramFrame
        title="Reference Architecture with Attack Surface"
        subtitle="Request → Gateway → LLM → External → Data"
        viewBox="0 0 900 680"
        height={720}
      >
        {/* Layer bands */}
        <LayerBand x="20" y="20" w="860" h="90" label="1 · User & Edge" tone="sky" />
        <LayerBand x="20" y="130" w="860" h="100" label="2 · API & Security Gateway" tone="emerald" />
        <LayerBand x="20" y="240" w="860" h="100" label="3 · AI Platform Core" tone="violet" />
        <LayerBand x="20" y="355" w="860" h="100" label="4 · External Services" tone="amber" />
        <LayerBand x="20" y="470" w="860" h="110" label="5 · Data & Infrastructure" tone="rose" />
        <LayerBand x="20" y="595" w="860" h="65" label="6 · Security Observability (spans all layers)" tone="slate" />

        {/* Nodes */}
        <Node x={user.x} y={user.y} w={user.w} h={user.h} title="User / Client" sub="web · api · mobile" tone="sky" />
        <Node x={gw.x} y={gw.y} w={gw.w} h={gw.h} title="API Gateway" sub="rate · route · lb" tone="emerald" />
        <Node x={fw.x} y={fw.y} w={fw.w} h={fw.h} title="AI Firewall" sub="input guardrails" tone="emerald" />
        <Node x={og.x} y={og.y} w={og.w} h={og.h} title="Output Guard" sub="PII · safety" tone="emerald" />
        <Node x={cb.x} y={cb.y} w={cb.w} h={cb.h} title="Context Builder" sub="system prompt · history" tone="violet" />
        <Node x={llm.x} y={llm.y} w={llm.w} h={llm.h} title="LLM Inference Engine" sub="transformer + alignment" tone="violet" />
        <Node x={rag.x} y={rag.y} w={rag.w} h={rag.h} title="RAG Pipeline" sub="retrieve · embed · rank" tone="amber" />
        <Node x={mcp.x} y={mcp.y} w={mcp.w} h={mcp.h} title="MCP / Tools" sub="function calling" tone="amber" />
        <Node x={mem.x} y={mem.y} w={mem.w} h={mem.h} title="Memory Store" sub="session · long-term" tone="amber" />
        <Node x={vdb.x} y={vdb.y} w={vdb.w} h={vdb.h} title="Vector DB" sub="embeddings" tone="rose" />
        <Node x={dstore.x} y={dstore.y} w={dstore.w} h={dstore.h} title="Document Store" sub="source docs" tone="rose" />
        <Node x={extapi.x} y={extapi.y} w={extapi.w} h={extapi.h} title="External APIs" sub="db · saas" tone="rose" />
        <Node x={cloud.x} y={cloud.y} w={cloud.w} h={cloud.h} title="Cloud / K8s / GPU" sub="compute · network · storage" tone="rose" />
        <Node x={siem.x} y={siem.y} w={siem.w} h={siem.h} title="SIEM · Audit · IR · Anomaly Detection" tone="slate" />

        {/* Clean edge-to-edge connections */}
        <Connect from={user} to={gw} tone="sky" animated />
        <Connect from={gw} to={fw} tone="sky" animated />
        <Connect from={fw} to={og} tone="sky" animated />
        <Connect from={fw} to={cb} tone="emerald" animated />
        <Connect from={cb} to={llm} tone="emerald" animated />
        <Connect from={llm} to={og} tone="emerald" animated />
        <Connect from={llm} to={rag} tone="amber" animated />
        <Connect from={llm} to={mcp} tone="amber" animated />
        <Connect from={llm} to={mem} tone="amber" animated />
        <Connect from={rag} to={vdb} tone="rose" animated />
        <Connect from={rag} to={dstore} tone="rose" animated />
        <Connect from={mcp} to={extapi} tone="rose" animated />
        <Connect from={mem} to={cloud} tone="rose" animated />

        {/* Attack markers — placed in clear spaces */}
        <AttackMarker x={555} y={72} id="A1" label="Prompt injection at entry" />
        <AttackMarker x={853} y={183} id="A2" label="Guardrail bypass" />
        <AttackMarker x={740} y={293} id="A3" label="Jailbreak / TOMA" />
        <AttackMarker x={260} y={408} id="A4" label="RAG poisoning" />
        <AttackMarker x={555} y={408} id="A5" label="Tool / MCP abuse" />
        <AttackMarker x={870} y={523} id="A6" labelAbove label="Container breakout" />
      </DiagramFrame>

      <div className="mt-8 grid gap-3">
        {LAYER_CARDS.map((layer, i) => (
          <motion.div
            key={layer.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className={`rounded-xl border ${TONE_MAP[layer.tone]} p-5`}
          >
            <div className="text-[10px] mono uppercase tracking-widest opacity-80">{layer.name}</div>
            <div className="mt-3 grid gap-3" style={{ gridTemplateColumns: `repeat(${Math.min(layer.nodes.length, 4)}, minmax(0, 1fr))` }}>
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
          </motion.div>
        ))}
      </div>

      <InsightBox label="Architecture Risk Principle" tone="emerald">
        The attacker needs only one path through. The defender must secure all paths. Security must be applied
        at every step of the pipeline — and observability must span every layer.
      </InsightBox>
    </>
  );
}
