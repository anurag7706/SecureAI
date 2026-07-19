import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { DiagramFrame, Node, AttackMarker, Connect, LayerBand, box } from './_diagrams';

export default function TransformerDeepDive() {
  const embed = box(50, 40, 150, 50);
  const pos = box(230, 40, 150, 50);
  const ln = box(410, 40, 150, 50);

  const wq = box(70, 165, 130, 50);
  const wk = box(230, 165, 130, 50);
  const wv = box(390, 165, 130, 50);
  const attn = box(560, 165, 210, 50);

  const lin1 = box(80, 300, 150, 50);
  const act = box(260, 300, 150, 50);
  const lin2 = box(440, 300, 150, 50);
  const resid = box(620, 300, 180, 50);

  const head = box(280, 415, 340, 46);

  return (
    <>
      <SectionHeader
        id="transformer"
        kicker="03 · Deep Dive"
        title="Inside the Transformer"
        subtitle="The Transformer architecture is the engine of every modern LLM. Understanding self-attention, multi-head projection, and feed-forward layers reveals precisely where attackers can hijack behavior."
      />

      <DiagramFrame title="Multi-Head Self-Attention with Attack Vectors" subtitle="attention block internals" viewBox="0 0 860 490" height={540}>
        <LayerBand x="20" y="20" w="780" h="95" label="Input Embeddings (batch × seq_len × d_model)" tone="sky" />
        <Node x={embed.x} y={embed.y} w={embed.w} h={embed.h} title="Token Embeds" sub="E ∈ R^(n×d)" tone="sky" />
        <Node x={pos.x} y={pos.y} w={pos.w} h={pos.h} title="+ Positional" sub="sin/cos or RoPE" tone="sky" />
        <Node x={ln.x} y={ln.y} w={ln.w} h={ln.h} title="Layer Norm" sub="pre-attention" tone="slate" />

        <LayerBand x="20" y="140" w="780" h="110" label="Multi-Head Attention (h heads)" tone="emerald" />
        <Node x={wq.x} y={wq.y} w={wq.w} h={wq.h} title="W_Q" sub="query" tone="emerald" />
        <Node x={wk.x} y={wk.y} w={wk.w} h={wk.h} title="W_K" sub="key" tone="emerald" />
        <Node x={wv.x} y={wv.y} w={wv.w} h={wv.h} title="W_V" sub="value" tone="emerald" />
        <Node x={attn.x} y={attn.y} w={attn.w} h={attn.h} title="softmax(QKᵀ / √d_k) · V" sub="attention output" tone="amber" />

        <LayerBand x="20" y="275" w="780" h="100" label="Feed-Forward + Residual" tone="violet" />
        <Node x={lin1.x} y={lin1.y} w={lin1.w} h={lin1.h} title="Linear ↑ 4d" sub="expand" tone="violet" />
        <Node x={act.x} y={act.y} w={act.w} h={act.h} title="GELU / SwiGLU" sub="activation" tone="violet" />
        <Node x={lin2.x} y={lin2.y} w={lin2.w} h={lin2.h} title="Linear ↓ d" sub="project back" tone="violet" />
        <Node x={resid.x} y={resid.y} w={resid.w} h={resid.h} title="+ Residual + LN" sub="stabilize" tone="slate" />

        <text x="420" y="405" textAnchor="middle" className="svg-text-muted" fontSize="11" fontFamily="JetBrains Mono">↓ repeated N × (typically 24–96 layers) ↓</text>
        <Node x={head.x} y={head.y} w={head.w} h={head.h} title="LM Head → Logits → Sampling" sub="vocab · T · top-k · top-p" tone="rose" />

        <Connect from={embed} to={pos} tone="sky" animated />
        <Connect from={pos} to={ln} tone="sky" animated />
        <Connect from={ln} to={wq} tone="emerald" animated />
        <Connect from={ln} to={wk} tone="emerald" animated />
        <Connect from={ln} to={wv} tone="emerald" animated />
        <Connect from={wq} to={attn} tone="emerald" animated />
        <Connect from={wk} to={attn} tone="emerald" animated />
        <Connect from={wv} to={attn} tone="emerald" animated />
        <Connect from={attn} to={lin1} tone="amber" animated />
        <Connect from={lin1} to={act} tone="amber" animated />
        <Connect from={act} to={lin2} tone="amber" animated />
        <Connect from={lin2} to={resid} tone="amber" animated />
        <Connect from={resid} to={head} tone="rose" animated />

        <AttackMarker x={815} y={65} id="A1" labelAbove label="Position bias" />
        <AttackMarker x={815} y={190} id="A2" labelAbove label="Attention hijack" />
        <AttackMarker x={815} y={325} id="A3" labelAbove label="FFN backdoor" />
        <AttackMarker x={640} y={438} id="A4" label="Logit steering" />
      </DiagramFrame>

      <div className="mt-6 grid md:grid-cols-2 gap-3">
        {[
          { id: 'A1', name: 'Position Bias Attack', desc: 'Attackers exploit positional encoding schemes to make injected tokens appear as high-priority context, overriding the system prompt.' },
          { id: 'A2', name: 'Attention Hijacking', desc: 'Adversarial tokens crafted so the softmax(QKᵀ) distribution concentrates attention on attacker content, ignoring legitimate instructions.' },
          { id: 'A3', name: 'FFN Backdoor', desc: 'Weights fine-tuned with hidden triggers cause specific token sequences to activate malicious behavior baked into the FFN layer.' },
          { id: 'A4', name: 'Logit Steering', desc: 'Sampling-time attacks manipulate temperature/top-k to surface low-probability harmful tokens or leak private info via probability distributions.' },
        ].map((a, i) => (
          <motion.div key={a.id} initial={{opacity:0, y:8}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay: i*0.05}} className="rounded-xl border border-rose-500/20 bg-rose-500/[0.04] p-4">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-rose-500/15 border border-rose-500/40 flex items-center justify-center mono text-[10px] font-bold text-rose-400">{a.id}</span>
              <div className="font-semibold text-slate-100">{a.name}</div>
            </div>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">{a.desc}</p>
          </motion.div>
        ))}
      </div>

      <InsightBox label="Why architecture matters" tone="emerald">
        Every arrow in the Transformer is a potential control point. Defenses must reach beyond the input
        layer — attention monitoring, weight attestation, and sampling controls all belong in the modern AI
        security stack.
      </InsightBox>
    </>
  );
}
