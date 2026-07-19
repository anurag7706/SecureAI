import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { DiagramFrame, Node, AttackMarker, Connect, LayerBand, box } from './_diagrams';

const LINKS = [
  { name: 'Base Model Weights', risk: 'Backdoored open-weights model with hidden triggers.', mitigation: 'SHA-256 hash verification, signed provenance, sandbox eval.' },
  { name: 'Training / Fine-tuning Data', risk: 'Poisoned datasets injected into open corpora.', mitigation: 'Data provenance, deduplication, canary tokens, DP training.' },
  { name: 'Model Registry', risk: 'Registry compromise replaces trusted model silently.', mitigation: 'Immutable versioning, approvals, audit logs, cryptographic signing.' },
  { name: 'CI/CD Pipeline', risk: 'Compromised build agent injects malicious weights.', mitigation: 'Ephemeral runners, secret scoping, SLSA attestation.' },
  { name: 'Dependencies', risk: 'Typosquatted packages, malicious transitive deps.', mitigation: 'Lockfiles, dependency pinning, vuln scanning, SBOM.' },
  { name: 'Plugins / MCP Servers', risk: 'Third-party tools change behavior after trust (rug pull).', mitigation: 'Pin versions, reputation scoring, egress controls, sandbox.' },
];

export default function SupplyChain() {
  const bw = box(50, 45, 150, 50);
  const ft = box(220, 45, 150, 50);
  const sp = box(390, 45, 150, 50);
  const dep = box(560, 45, 210, 50);

  const ci = box(50, 160, 170, 50);
  const eval_ = box(240, 160, 170, 50);
  const sbom = box(430, 160, 170, 50);
  const sig = box(620, 160, 150, 50);

  const reg = box(200, 275, 200, 50);
  const idx = box(420, 275, 200, 50);

  const k8s = box(200, 395, 200, 46);
  const gw = box(420, 395, 200, 46);

  return (
    <>
      <SectionHeader
        id="supply-chain"
        kicker="15 · AI Supply Chain"
        title="AI Supply Chain Security"
        subtitle="AI systems inherit risk from every artifact they consume. A single compromised link poisons every downstream deployment."
      />

      <DiagramFrame title="AI SBOM — Attack Surface" subtitle="ingredients → build → registry → deploy" viewBox="0 0 820 470" height={510}>
        <LayerBand x="20" y="20" w="780" h="100" label="1 · Ingredients" tone="sky" />
        <LayerBand x="20" y="135" w="780" h="100" label="2 · Build Pipeline" tone="emerald" />
        <LayerBand x="20" y="250" w="780" h="100" label="3 · Registry" tone="amber" />
        <LayerBand x="20" y="370" w="780" h="80" label="4 · Deployment" tone="rose" />

        <Node x={bw.x} y={bw.y} w={bw.w} h={bw.h} title="Base Weights" sub="hf hub / vendor" tone="sky" />
        <Node x={ft.x} y={ft.y} w={ft.w} h={ft.h} title="Fine-tune Data" sub="jsonl / parquet" tone="sky" />
        <Node x={sp.x} y={sp.y} w={sp.w} h={sp.h} title="System Prompt" sub="policy / rails" tone="sky" />
        <Node x={dep.x} y={dep.y} w={dep.w} h={dep.h} title="Dependencies / Containers" sub="pypi · npm · docker" tone="sky" />

        <Node x={ci.x} y={ci.y} w={ci.w} h={ci.h} title="CI Trainer" sub="ephemeral runner" tone="emerald" />
        <Node x={eval_.x} y={eval_.y} w={eval_.w} h={eval_.h} title="Eval Suite" sub="garak / promptfoo" tone="emerald" />
        <Node x={sbom.x} y={sbom.y} w={sbom.w} h={sbom.h} title="Model Card + SBOM" sub="provenance manifest" tone="emerald" />
        <Node x={sig.x} y={sig.y} w={sig.w} h={sig.h} title="Signing (SLSA)" sub="cosign / DSSE" tone="emerald" />

        <Node x={reg.x} y={reg.y} w={reg.w} h={reg.h} title="Model Registry" sub="versioned + immutable" tone="amber" />
        <Node x={idx.x} y={idx.y} w={idx.w} h={idx.h} title="Vector DB Index" sub="embedding artifacts" tone="amber" />

        <Node x={k8s.x} y={k8s.y} w={k8s.w} h={k8s.h} title="K8s / Serverless" sub="runtime" tone="rose" />
        <Node x={gw.x} y={gw.y} w={gw.w} h={gw.h} title="AI Gateway" sub="policy + guardrails" tone="rose" />

        <Connect from={bw} to={ci} tone="emerald" animated />
        <Connect from={ft} to={ci} tone="emerald" animated />
        <Connect from={dep} to={eval_} tone="emerald" animated />
        <Connect from={ci} to={eval_} tone="emerald" animated />
        <Connect from={eval_} to={sbom} tone="emerald" animated />
        <Connect from={sbom} to={sig} tone="emerald" animated />
        <Connect from={sig} to={reg} tone="amber" animated />
        <Connect from={reg} to={idx} tone="amber" animated />
        <Connect from={reg} to={k8s} tone="rose" animated />
        <Connect from={idx} to={gw} tone="rose" animated />

        <AttackMarker x={155} y={125} id="SC1" labelAbove label="Poisoned weights" />
        <AttackMarker x={725} y={125} id="SC2" labelAbove label="Typosquat" />
        <AttackMarker x={30} y={185} id="SC3" label="Runner compromise" />
        <AttackMarker x={280} y={355} id="SC4" labelAbove label="Registry hijack" />
      </DiagramFrame>

      <div className="mt-6 grid md:grid-cols-2 gap-3">
        {LINKS.map((l, i) => (
          <motion.div key={l.name} initial={{opacity:0, y:8}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay: i*0.04}} className="card-hover rounded-xl border border-slate-800 bg-slate-900/40 p-4">
            <div className="font-semibold text-slate-100 text-sm">{l.name}</div>
            <div className="mt-2 grid gap-2">
              <div className="rounded-md bg-rose-500/[0.04] border border-rose-500/15 px-3 py-2 text-xs"><div className="text-[9px] mono text-rose-400 uppercase">Risk</div><div className="text-slate-300 mt-0.5">{l.risk}</div></div>
              <div className="rounded-md bg-emerald-500/[0.04] border border-emerald-500/15 px-3 py-2 text-xs"><div className="text-[9px] mono text-emerald-400 uppercase">Mitigation</div><div className="text-slate-300 mt-0.5">{l.mitigation}</div></div>
            </div>
          </motion.div>
        ))}
      </div>

      <InsightBox label="SBOM for AI" tone="emerald">
        An AI SBOM lists every model, dataset, prompt, tool, container image, and library. Without it, you
        cannot answer “what exactly is running in production?” when an incident hits.
      </InsightBox>
    </>
  );
}
