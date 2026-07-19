import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { DiagramFrame, Node, AttackMarker, Connect, LayerBand, box } from './_diagrams';
import { FileText, Search, Layers, FilterX } from 'lucide-react';

const STAGES = [
  { icon: FileText, name: 'Ingestion', risk: 'Document tampering, hidden instructions, metadata injection' },
  { icon: Layers, name: 'Chunking & Embedding', risk: 'Adversarial embeddings, semantic collision, PII leakage' },
  { icon: Search, name: 'Retrieval', risk: 'Poisoned top-k results, relevance manipulation, retrieval hijacking' },
  { icon: FilterX, name: 'Generation', risk: 'Indirect injection propagation, source misattribution' },
];

export default function RAGSecurity() {
  const src = box(60, 55, 150, 55);
  const loader = box(240, 55, 150, 55);
  const clean = box(420, 55, 170, 55);
  const chunk = box(620, 55, 200, 55);

  const emb = box(60, 175, 180, 55);
  const vdb = box(270, 175, 170, 55);
  const meta = box(470, 175, 180, 55);
  const sign = box(680, 175, 140, 55);

  const qemb = box(60, 295, 180, 55);
  const sim = box(270, 295, 170, 55);
  const rerank = box(470, 295, 170, 55);
  const acl = box(670, 295, 150, 55);

  const passem = box(120, 415, 200, 55);
  const llm = box(360, 415, 180, 55);
  const cite = box(600, 415, 200, 55);

  return (
    <>
      <SectionHeader
        id="rag"
        kicker="14 · Retrieval-Augmented Generation"
        title="RAG Security"
        subtitle="RAG pipelines introduce unique security challenges at every stage — from document ingestion to answer generation. Each stage is a potential target."
      />

      <DiagramFrame
        title="RAG Pipeline Attack Surface"
        subtitle="ingest → embed → retrieve → generate"
        viewBox="0 0 900 510"
        height={560}
      >
        <LayerBand x="20" y="20" w="860" h="100" label="1 · Ingestion" tone="sky" />
        <LayerBand x="20" y="140" w="860" h="100" label="2 · Embedding & Indexing" tone="emerald" />
        <LayerBand x="20" y="260" w="860" h="100" label="3 · Retrieval" tone="amber" />
        <LayerBand x="20" y="380" w="860" h="110" label="4 · Generation" tone="rose" />

        <Node x={src.x} y={src.y} w={src.w} h={src.h} title="Data Sources" sub="urls · files · apis" tone="sky" />
        <Node x={loader.x} y={loader.y} w={loader.w} h={loader.h} title="Loader" sub="parsers · ocr" tone="sky" />
        <Node x={clean.x} y={clean.y} w={clean.w} h={clean.h} title="Sanitizer" sub="strip hidden text" tone="sky" />
        <Node x={chunk.x} y={chunk.y} w={chunk.w} h={chunk.h} title="Chunker" sub="split · overlap" tone="sky" />

        <Node x={emb.x} y={emb.y} w={emb.w} h={emb.h} title="Embedding Model" sub="text → vector d" tone="emerald" />
        <Node x={vdb.x} y={vdb.y} w={vdb.w} h={vdb.h} title="Vector DB" sub="faiss · pinecone" tone="emerald" />
        <Node x={meta.x} y={meta.y} w={meta.w} h={meta.h} title="Metadata Index" sub="source · acl · date" tone="emerald" />
        <Node x={sign.x} y={sign.y} w={sign.w} h={sign.h} title="Signing" sub="provenance" tone="emerald" />

        <Node x={qemb.x} y={qemb.y} w={qemb.w} h={qemb.h} title="Query Embedder" sub="user query → vec" tone="amber" />
        <Node x={sim.x} y={sim.y} w={sim.w} h={sim.h} title="Similarity Search" sub="top-k · threshold" tone="amber" />
        <Node x={rerank.x} y={rerank.y} w={rerank.w} h={rerank.h} title="Reranker" sub="cross-encoder" tone="amber" />
        <Node x={acl.x} y={acl.y} w={acl.w} h={acl.h} title="ACL Filter" sub="per-user" tone="amber" />

        <Node x={passem.x} y={passem.y} w={passem.w} h={passem.h} title="Prompt Assembler" sub="ctx + query + system" tone="rose" />
        <Node x={llm.x} y={llm.y} w={llm.w} h={llm.h} title="LLM" sub="grounded response" tone="rose" />
        <Node x={cite.x} y={cite.y} w={cite.w} h={cite.h} title="Citation Verifier" sub="source attestation" tone="rose" />

        {/* Ingestion pipeline */}
        <Connect from={src} to={loader} tone="sky" animated />
        <Connect from={loader} to={clean} tone="sky" animated />
        <Connect from={clean} to={chunk} tone="sky" animated />
        <Connect from={chunk} to={emb} tone="emerald" animated />

        {/* Embedding */}
        <Connect from={emb} to={vdb} tone="emerald" animated />
        <Connect from={vdb} to={meta} tone="emerald" animated />
        <Connect from={meta} to={sign} tone="emerald" animated />

        {/* Retrieval */}
        <Connect from={qemb} to={sim} tone="amber" animated />
        <Connect from={sim} to={rerank} tone="amber" animated />
        <Connect from={rerank} to={acl} tone="amber" animated />
        <Connect from={vdb} to={sim} tone="emerald" animated />

        {/* Generation */}
        <Connect from={acl} to={passem} tone="rose" animated />
        <Connect from={passem} to={llm} tone="rose" animated />
        <Connect from={llm} to={cite} tone="rose" animated />

        {/* Attack markers */}
        <AttackMarker x={510} y={130} id="R1" label="Hidden instructions in docs" />
        <AttackMarker x={155} y={250} id="R2" label="Adversarial embedding" />
        <AttackMarker x={355} y={370} id="R3" label="Poisoned top-k" />
        <AttackMarker x={455} y={495} id="R4" labelAbove label="Indirect injection in generation" />
      </DiagramFrame>

      <div className="mt-8 grid md:grid-cols-4 gap-3">
        {STAGES.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div key={s.name} initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay: i*0.06}} className="card-hover rounded-xl border border-slate-800 bg-slate-900/40 p-5">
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
