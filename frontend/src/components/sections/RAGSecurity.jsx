import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { DiagramFrame, Node, AttackMarker, Arrow, LayerBand } from './_diagrams';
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
        kicker="14 · Retrieval-Augmented Generation"
        title="RAG Security"
        subtitle="RAG pipelines introduce unique security challenges at every stage — from document ingestion to answer generation. Each stage is a potential target."
      />

      {/* Animated SVG diagram */}
      <DiagramFrame
        title="RAG Pipeline Attack Surface"
        subtitle="ingest · embed · retrieve · rerank · generate"
        viewBox="0 0 900 460"
        height={500}
      >
        <LayerBand x="20" y="20" w="860" h="90" label="Ingestion" tone="sky" />
        <Node x="60" y="42" w="150" h="50" title="Data Sources" sub="urls · files · apis" tone="sky" />
        <Node x="250" y="42" w="150" h="50" title="Loader" sub="parsers · ocr" tone="sky" />
        <Node x="440" y="42" w="150" h="50" title="Cleaner / Sanitizer" sub="strip hidden text" tone="sky" />
        <Node x="630" y="42" w="200" h="50" title="Chunker" sub="split · overlap" tone="sky" />
        <AttackMarker x="500" y="118" id="R1" label="Hidden instructions in docs" />

        <LayerBand x="20" y="130" w="860" h="90" label="Embedding & Indexing" tone="emerald" />
        <Node x="60" y="152" w="180" h="50" title="Embedding Model" sub="text → vector d" tone="emerald" />
        <Node x="280" y="152" w="180" h="50" title="Vector DB" sub="faiss · pinecone" tone="emerald" />
        <Node x="500" y="152" w="180" h="50" title="Metadata Index" sub="source · acl · date" tone="emerald" />
        <Node x="720" y="152" w="140" h="50" title="Signing" sub="provenance" tone="emerald" />
        <AttackMarker x="230" y="230" id="R2" label="Adversarial embedding" />

        <LayerBand x="20" y="240" w="860" h="90" label="Retrieval" tone="amber" />
        <Node x="60" y="262" w="180" h="50" title="Query Embedder" sub="user query → vec" tone="amber" />
        <Node x="280" y="262" w="180" h="50" title="Similarity Search" sub="top-k · threshold" tone="amber" />
        <Node x="500" y="262" w="180" h="50" title="Reranker" sub="cross-encoder" tone="amber" />
        <Node x="720" y="262" w="140" h="50" title="ACL Filter" sub="per-user" tone="amber" />
        <AttackMarker x="400" y="340" id="R3" label="Poisoned top-k" />

        <LayerBand x="20" y="350" w="860" h="90" label="Generation" tone="rose" />
        <Node x="120" y="372" w="200" h="50" title="Prompt Assembler" sub="ctx + query + system" tone="rose" />
        <Node x="360" y="372" w="200" h="50" title="LLM" sub="grounded response" tone="rose" />
        <Node x="600" y="372" w="200" h="50" title="Citation Verifier" sub="source attestation" tone="rose" />

        {/* Flow arrows animated */}
        <Arrow x1="210" y1="67" x2="250" y2="67" tone="sky" animated />
        <Arrow x1="400" y1="67" x2="440" y2="67" tone="sky" animated />
        <Arrow x1="590" y1="67" x2="630" y2="67" tone="sky" animated />
        <Arrow x1="730" y1="92" x2="150" y2="150" tone="emerald" animated />

        <Arrow x1="240" y1="177" x2="280" y2="177" tone="emerald" animated />
        <Arrow x1="460" y1="177" x2="500" y2="177" tone="emerald" animated />
        <Arrow x1="680" y1="177" x2="720" y2="177" tone="emerald" animated />

        <Arrow x1="240" y1="287" x2="280" y2="287" tone="amber" animated />
        <Arrow x1="460" y1="287" x2="500" y2="287" tone="amber" animated />
        <Arrow x1="680" y1="287" x2="720" y2="287" tone="amber" animated />

        <Arrow x1="320" y1="397" x2="360" y2="397" tone="rose" animated />
        <Arrow x1="560" y1="397" x2="600" y2="397" tone="rose" animated />
      </DiagramFrame>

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
