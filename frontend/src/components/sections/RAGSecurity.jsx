import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { FileText, Search, Layers, FilterX } from 'lucide-react';

const STAGES = [
  { icon: FileText, name: 'Ingestion', risk: 'Document tampering, hidden instructions, metadata injection' },
  { icon: Layers, name: 'Chunking & Embedding', risk: 'Adversarial embeddings, semantic collision, PII leakage' },
  { icon: Search, name: 'Retrieval', risk: 'Poisoned top-k results, relevance manipulation, retrieval hijacking' },
  { icon: FilterX, name: 'Generation', risk: 'Indirect injection propagation, source misattribution' },
];

export default function RAGSecurity() {
  return (
    <>
      <SectionHeader
        id="rag"
        kicker="10 · Retrieval-Augmented Generation"
        title="RAG Security"
        subtitle="RAG pipelines introduce unique security challenges at every stage — from document ingestion to answer generation. Each stage is a potential target."
      />

      <div className="mt-8 grid md:grid-cols-4 gap-3">
        {STAGES.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="card-hover rounded-xl border border-slate-800 bg-slate-900/40 p-5"
            >
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                <Icon className="w-5 h-5 text-emerald-300" />
              </div>
              <div className="mt-3 text-[10px] mono text-slate-500">STAGE {i + 1}</div>
              <div className="text-base font-semibold text-slate-100">{s.name}</div>
              <div className="mt-3 text-xs text-rose-300/80 leading-relaxed">{s.risk}</div>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5">
          <div className="text-[10px] mono text-rose-400 uppercase tracking-widest">Attack Surface</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li className="flex gap-2"><span className="text-rose-400">›</span>Direct document poisoning (upload malicious files)</li>
            <li className="flex gap-2"><span className="text-rose-400">›</span>Source manipulation on trusted external sites</li>
            <li className="flex gap-2"><span className="text-rose-400">›</span>Indirect prompt injection via retrieved content</li>
            <li className="flex gap-2"><span className="text-rose-400">›</span>Embedding collision with high-value queries</li>
            <li className="flex gap-2"><span className="text-rose-400">›</span>Chunk-boundary payload smuggling</li>
          </ul>
        </div>
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.03] p-5">
          <div className="text-[10px] mono text-emerald-400 uppercase tracking-widest">Defense</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li className="flex gap-2"><span className="text-emerald-400">✓</span>Sanitize documents pre-ingestion (strip scripts, hidden text)</li>
            <li className="flex gap-2"><span className="text-emerald-400">✓</span>Cryptographic source signing and provenance</li>
            <li className="flex gap-2"><span className="text-emerald-400">✓</span>RAG-specific guardrails (NeMo Guardrails)</li>
            <li className="flex gap-2"><span className="text-emerald-400">✓</span>Relevance thresholds; reject low-confidence retrievals</li>
            <li className="flex gap-2"><span className="text-emerald-400">✓</span>Embedding anomaly detection</li>
          </ul>
        </div>
      </div>

      <InsightBox label="PoisonedRAG Reality" tone="rose">
        The PoisonedRAG study showed 90% Attack Success Rate with only 5 poisoned texts in a 10K document
        knowledge base. Small poisoned inputs cause massive downstream impact.
      </InsightBox>
    </>
  );
}
