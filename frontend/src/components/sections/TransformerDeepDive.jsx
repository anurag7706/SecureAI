import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { DiagramFrame, Node, AttackMarker, Arrow, LayerBand } from './_diagrams';

export default function TransformerDeepDive() {
  return (
    <>
      <SectionHeader
        id="transformer"
        kicker="03 · Deep Dive"
        title="Inside the Transformer"
        subtitle="The Transformer architecture is the engine of every modern LLM. Understanding self-attention, multi-head projection, and feed-forward layers reveals precisely where attackers can hijack behavior."
      />

      <DiagramFrame title="Multi-Head Self-Attention with Attack Vectors" subtitle="Attention block internals" viewBox="0 0 820 460" height={520}>
        {/* Input layer */}
        <LayerBand x="20" y="20" w="780" h="80" label="Input Embeddings (batch × seq_len × d_model)" tone="slate" />
        <Node x="60" y="38" w="120" h="46" title="Token Embeds" sub="E ∈ R^(n×d)" tone="sky" animated />
        <Node x="210" y="38" w="120" h="46" title="+ Positional" sub="sin/cos or RoPE" tone="sky" animated />
        <Node x="360" y="38" w="140" h="46" title="Layer Norm" sub="pre-attention" tone="slate" />
        <AttackMarker x="680" y="60" id="A1" label="Position bias" />

        {/* Q K V projections */}
        <LayerBand x="20" y="130" w="780" h="110" label="Multi-Head Projections (h heads)" tone="emerald" animated />
        <Node x="70" y="152" w="110" h="46" title="W_Q" sub="query proj" tone="emerald" animated />
        <Node x="210" y="152" w="110" h="46" title="W_K" sub="key proj" tone="emerald" animated />
        <Node x="350" y="152" w="110" h="46" title="W_V" sub="value proj" tone="emerald" animated />
        <Node x="500" y="152" w="140" h="46" title="Softmax(QKᵀ/√d_k)" sub="attention weights" tone="amber" animated />
        <Node x="660" y="152" w="120" h="46" title="× V" sub="weighted sum" tone="amber" animated />
        <AttackMarker x="580" y="215" id="A2" label="Attention manipulation via injected tokens" />

        {/* FFN */}
        <LayerBand x="20" y="270" w="780" h="90" label="Feed-Forward Network + Residual" tone="sky" animated />
        <Node x="90" y="292" w="140" h="46" title="Linear ↑ 4d" sub="expand" tone="sky" animated />
        <Node x="260" y="292" w="120" h="46" title="GELU / SwiGLU" sub="activation" tone="sky" animated />
        <Node x="410" y="292" w="140" h="46" title="Linear ↓ d" sub="project back" tone="sky" animated />
        <Node x="580" y="292" w="170" h="46" title="+ Residual + LN" sub="stabilize" tone="slate" />
        <AttackMarker x="400" y="370" id="A3" label="Backdoor triggers in FFN weights" />

        {/* Stack indicator */}
        <text x="400" y="400" textAnchor="middle" fill="var(--app-text-muted)" fontSize="11" fontFamily="JetBrains Mono">↓  repeated N × (typically 24–96 layers)  ↓</text>
        <Node x="260" y="415" w="280" h="36" title="LM Head → Logits → Sampling" sub="vocab × T temp · top-k · top-p" tone="rose" />
        <AttackMarker x="570" y="433" id="A4" label="Logit steering, sampling exploits" />

        {/* Flow arrows */}
        <Arrow x1="180" y1="61" x2="210" y2="61" />
        <Arrow x1="330" y1="61" x2="360" y2="61" />
        <Arrow x1="500" y1="85" x2="500" y2="148" tone="sky" animated />
        <Arrow x1="460" y1="175" x2="500" y2="175" />
        <Arrow x1="640" y1="175" x2="660" y2="175" />
        <Arrow x1="720" y1="200" x2="720" y2="268" tone="sky" dashed />
        <Arrow x1="230" y1="315" x2="260" y2="315" />
        <Arrow x1="380" y1="315" x2="410" y2="315" />
        <Arrow x1="550" y1="315" x2="580" y2="315" />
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
