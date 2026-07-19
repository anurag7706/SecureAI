import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { DiagramFrame, Node, AttackMarker, Arrow, LayerBand } from './_diagrams';
import { Package, GitBranch, Rocket, Database } from 'lucide-react';

const LINKS = [
  { name: 'Base Model Weights', risk: 'Backdoored open-weights model with hidden triggers. Look-alike names on HuggingFace.', mitigation: 'SHA-256 hash verification, signed provenance, model card review, sandbox eval before use.' },
  { name: 'Training / Fine-tuning Data', risk: 'Poisoned datasets injected into open corpora; scraper picks up malicious pages.', mitigation: 'Data provenance, deduplication, canary tokens, differential privacy training.' },
  { name: 'Model Registry', risk: 'Registry compromise replaces trusted model with backdoored version silently.', mitigation: 'Immutable versioning, mandatory approvals, audit logs, cryptographic signing.' },
  { name: 'CI/CD Pipeline', risk: 'Compromised build agent injects malicious weights or config during deploy.', mitigation: 'Ephemeral runners, secret scoping, reproducible builds, SLSA attestation.' },
  { name: 'Python / JS Dependencies', risk: 'Typosquatted packages, malicious transitive deps in inference or eval code.', mitigation: 'Lockfiles, dependency pinning, automated vuln scanning, SBOM.' },
  { name: 'Plugins / MCP Servers', risk: 'Third-party tools change behavior after trust (rug pull), or leak tool outputs.', mitigation: 'Pin versions, reputation scoring, egress controls, sandbox execution.' },
  { name: 'Inference Container', risk: 'Compromised base image, unpatched CVE in GPU driver stack, privileged capabilities.', mitigation: 'Minimal base images, distroless containers, CVE gating, seccomp / AppArmor.' },
];

export default function SupplyChain() {
  return (
    <>
      <SectionHeader
        id="supply-chain"
        kicker="15 · AI Supply Chain"
        title="AI Supply Chain Security"
        subtitle="AI systems inherit risk from every artifact they consume — model weights, datasets, packages, containers, and plugins. A single compromised link poisons every downstream deployment."
      />

      <DiagramFrame title="AI Software Bill of Materials — Attack Surface" subtitle="Build → Sign → Register → Deploy" viewBox="0 0 820 440" height={480}>
        <LayerBand x="20" y="20" w="780" h="90" label="Ingredients" tone="sky" animated />
        <Node x="50" y="45" w="150" h="46" title="Base Weights" sub="HF hub / vendor" tone="sky" animated />
        <Node x="220" y="45" w="150" h="46" title="Fine-tune Data" sub="jsonl / parquet" tone="sky" animated />
        <Node x="390" y="45" w="150" h="46" title="System Prompt" sub="policy / rails" tone="sky" animated />
        <Node x="560" y="45" w="210" h="46" title="Dependencies / Containers" sub="pypi · npm · docker" tone="sky" animated />
        <AttackMarker x="200" y="115" id="SC1" label="Poisoned weights" />
        <AttackMarker x="720" y="115" id="SC2" label="Typosquat / trojan" />

        <LayerBand x="20" y="140" w="780" h="90" label="Build Pipeline" tone="emerald" animated />
        <Node x="50" y="165" w="170" h="46" title="CI Trainer" sub="ephemeral runner" tone="emerald" animated />
        <Node x="240" y="165" w="170" h="46" title="Eval Suite" sub="Garak / Promptfoo" tone="emerald" animated />
        <Node x="430" y="165" w="170" h="46" title="Model Card + SBOM" sub="provenance manifest" tone="emerald" animated />
        <Node x="620" y="165" w="150" h="46" title="Signing (SLSA)" sub="cosign / DSSE" tone="emerald" animated />
        <AttackMarker x="120" y="235" id="SC3" label="Compromised runner" />

        <LayerBand x="20" y="260" w="780" h="90" label="Registry" tone="amber" animated />
        <Node x="200" y="285" w="200" h="46" title="Model Registry" sub="versioned + immutable" tone="amber" animated />
        <Node x="420" y="285" w="200" h="46" title="Vector DB Index" sub="embedding artifacts" tone="amber" animated />
        <AttackMarker x="120" y="355" id="SC4" label="Registry hijack" />

        <LayerBand x="20" y="380" w="780" h="55" label="Deployment" tone="rose" />
        <Node x="200" y="390" w="200" h="36" title="K8s / Serverless" sub="runtime" tone="rose" />
        <Node x="420" y="390" w="200" h="36" title="AI Gateway" sub="policy + guardrails" tone="rose" />

        <Arrow x1="400" y1="110" x2="400" y2="162" tone="emerald" dashed />
        <Arrow x1="400" y1="230" x2="400" y2="282" tone="emerald" dashed />
        <Arrow x1="400" y1="350" x2="400" y2="388" tone="emerald" dashed />
      </DiagramFrame>

      <div className="mt-6 grid md:grid-cols-2 gap-3">
        {LINKS.map((l, i) => (
          <motion.div key={l.name} initial={{opacity:0, y:8}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay: i*0.04}} className="card-hover rounded-xl border border-slate-800 bg-slate-900/40 p-4">
            <div className="font-semibold text-slate-100 text-sm">{l.name}</div>
            <div className="mt-2 grid gap-2">
              <div className="rounded-md bg-rose-500/[0.04] border border-rose-500/15 px-3 py-2 text-xs">
                <div className="text-[9px] mono text-rose-400 uppercase">Risk</div>
                <div className="text-slate-300 mt-0.5">{l.risk}</div>
              </div>
              <div className="rounded-md bg-emerald-500/[0.04] border border-emerald-500/15 px-3 py-2 text-xs">
                <div className="text-[9px] mono text-emerald-400 uppercase">Mitigation</div>
                <div className="text-slate-300 mt-0.5">{l.mitigation}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <InsightBox label="SBOM for AI" tone="emerald">
        An AI SBOM lists every model, dataset, prompt, tool, container image, and library your system depends
        on — with hashes and provenance. Without it, you cannot answer “what exactly is running in production?”
        when an incident hits.
      </InsightBox>
    </>
  );
}
