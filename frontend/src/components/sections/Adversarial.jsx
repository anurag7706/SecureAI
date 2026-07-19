import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { DiagramFrame, Node, AttackMarker, Arrow, LayerBand } from './_diagrams';
import { Crosshair, ImageIcon, TrendingUp, ShieldOff } from 'lucide-react';

const ATTACKS = [
  { name: 'FGSM (Fast Gradient Sign Method)', box: 'White-box', desc: 'Single-step gradient perturbation. Adds ε · sign(∇_x J(θ, x, y)) to input. Fast, low-cost baseline attack.' },
  { name: 'PGD (Projected Gradient Descent)', box: 'White-box', desc: 'Iterative FGSM projected onto ε-ball. State-of-the-art strength; used to measure model robustness.' },
  { name: 'Carlini-Wagner (C&W)', box: 'White-box', desc: 'Optimization-based attack minimizing L_p distance. Produces minimal-perturbation adversarial examples.' },
  { name: 'Transfer Attacks', box: 'Black-box', desc: 'Craft adversarial examples on a surrogate model; they transfer to the target without needing gradients.' },
  { name: 'Adversarial Patches', box: 'Physical', desc: 'Localized patches that fool vision models regardless of position. Real-world stop-sign attacks.' },
  { name: 'Prompt-Perturbation (LLMs)', box: 'Black-box', desc: 'Small textual edits (typos, synonyms, zero-width) that flip LLM outputs while looking benign to humans.' },
];

export default function Adversarial() {
  return (
    <>
      <SectionHeader
        id="adversarial"
        kicker="08 · Adversarial Machine Learning"
        title="Adversarial ML Deep Dive"
        subtitle="Adversarial examples are inputs crafted to cause misclassification with imperceptible perturbations. They exploit the local linearity of neural networks and generalize across models — a fundamental property, not a bug."
      />

      <DiagramFrame title="Adversarial Example Generation Pipeline" subtitle="White-box attack loop" viewBox="0 0 820 380" height={420}>
        <LayerBand x="20" y="20" w="780" h="90" label="Clean Input Path (baseline)" tone="emerald" animated />
        <Node x="60" y="40" w="120" h="50" title="Clean Input x" sub="e.g., stop sign" tone="emerald" animated />
        <Node x="220" y="40" w="140" h="50" title="Neural Network fθ" sub="forward pass" tone="emerald" animated />
        <Node x="400" y="40" w="140" h="50" title="Prediction: stop" sub="correct label" tone="emerald" animated />
        <Arrow x1="180" y1="65" x2="220" y2="65" />
        <Arrow x1="360" y1="65" x2="400" y2="65" />

        <LayerBand x="20" y="140" w="780" h="220" label="Adversarial Path (attacker)" tone="rose" />
        <Node x="60" y="170" w="120" h="50" title="Clean Input x" sub="same as above" tone="rose" />
        <Node x="220" y="170" w="140" h="50" title="Compute ∇_x J(θ,x,y)" sub="loss gradient" tone="rose" />
        <Node x="400" y="170" w="180" h="50" title="Perturbation η = ε·sign(∇)" sub="scaled by ε" tone="amber" animated />
        <Node x="620" y="170" w="160" h="50" title="Adv Input x' = x + η" sub="clip to valid range" tone="amber" animated />
        <Node x="220" y="280" w="140" h="50" title="Neural Network fθ" sub="same model" tone="rose" />
        <Node x="400" y="280" w="180" h="50" title="Prediction: yield (✗)" sub="misclassified" tone="rose" />
        <Arrow x1="180" y1="195" x2="220" y2="195" tone="rose" />
        <Arrow x1="360" y1="195" x2="400" y2="195" tone="rose" />
        <Arrow x1="580" y1="195" x2="620" y2="195" tone="rose" />
        <Arrow x1="700" y1="220" x2="290" y2="280" tone="rose" dashed label="feed back" />
        <Arrow x1="360" y1="305" x2="400" y2="305" tone="rose" />

        <AttackMarker x="490" y="140" id="P1" label="Perturbation crafted to remain imperceptible" />
        <AttackMarker x="140" y="340" id="P2" label="Iterate for PGD, C&W" />
      </DiagramFrame>

      <div className="mt-6 grid md:grid-cols-2 gap-3">
        {ATTACKS.map((a, i) => (
          <motion.div key={a.name} initial={{opacity:0, y:8}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{delay: i*0.04}} className="card-hover rounded-xl border border-slate-800 bg-slate-900/40 p-4">
            <div className="flex items-center justify-between">
              <div className="font-semibold text-slate-100 text-sm">{a.name}</div>
              <span className="text-[9px] mono uppercase tracking-widest px-1.5 py-0.5 rounded border border-rose-500/30 text-rose-400 bg-rose-500/[0.06]">{a.box}</span>
            </div>
            <p className="mt-2 text-xs text-slate-400 leading-relaxed">{a.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 grid md:grid-cols-3 gap-3">
        {[
          { icon: Crosshair, t: 'Adversarial Training', d: 'Train on adversarially-perturbed data. Gold standard defense, but costly and can reduce clean accuracy.' },
          { icon: TrendingUp, t: 'Randomized Smoothing', d: 'Certifiable robustness by adding Gaussian noise at inference; provides mathematical robustness guarantees.' },
          { icon: ShieldOff, t: 'Input Transformation', d: 'Preprocessing (compression, quantization, denoising) breaks adversarial perturbations — modest but easy.' },
        ].map((d, i) => {
          const Icon = d.icon;
          return (
            <div key={d.t} className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.04] p-4">
              <Icon className="w-4 h-4 text-emerald-300" />
              <div className="mt-2 font-semibold text-slate-100 text-sm">{d.t}</div>
              <p className="mt-1 text-xs text-slate-400">{d.d}</p>
            </div>
          );
        })}
      </div>

      <InsightBox label="Fundamental property" tone="amber">
        Adversarial examples are not bugs — they arise from the linear behavior of neural networks in
        high-dimensional input space. Perfect robustness may be impossible; layered defenses and detection are
        the pragmatic path forward.
      </InsightBox>
    </>
  );
}
