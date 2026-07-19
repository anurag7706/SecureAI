import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { DiagramFrame, Node, AttackMarker, Connect, LayerBand, box } from './_diagrams';
import { Crosshair, TrendingUp, ShieldOff } from 'lucide-react';

const ATTACKS = [
  { name: 'FGSM', box: 'White-box', desc: 'Fast Gradient Sign Method. Single-step perturbation ε·sign(∇_x J). Baseline attack.' },
  { name: 'PGD', box: 'White-box', desc: 'Projected Gradient Descent. Iterative FGSM projected onto ε-ball. Strongest generic attack.' },
  { name: 'Carlini-Wagner', box: 'White-box', desc: 'Optimization-based; minimizes L_p distance. Produces minimal-perturbation adversarial examples.' },
  { name: 'Transfer Attacks', box: 'Black-box', desc: 'Craft on surrogate model; adversarial examples transfer to unseen targets without gradients.' },
  { name: 'Adversarial Patches', box: 'Physical', desc: 'Localized patches that fool vision models regardless of position. Real-world stop-sign attacks.' },
  { name: 'Text Perturbation', box: 'Black-box (LLMs)', desc: 'Small textual edits (typos, synonyms, zero-width) flip LLM outputs while remaining human-benign.' },
];

export default function Adversarial() {
  const clean = box(50, 40, 140, 55);
  const nnClean = box(230, 40, 160, 55);
  const predClean = box(430, 40, 170, 55);

  const advInput = box(50, 175, 140, 55);
  const grad = box(230, 175, 170, 55);
  const pert = box(430, 175, 210, 55);
  const advOut = box(680, 175, 170, 55);

  const nnAdv = box(230, 290, 160, 55);
  const predAdv = box(430, 290, 210, 55);

  return (
    <>
      <SectionHeader
        id="adversarial"
        kicker="08 · Adversarial Machine Learning"
        title="Adversarial ML Deep Dive"
        subtitle="Adversarial examples are inputs crafted to cause misclassification with imperceptible perturbations. They exploit the local linearity of neural networks and generalize across models — a fundamental property, not a bug."
      />

      <DiagramFrame title="Adversarial Example Generation Pipeline" subtitle="white-box attack loop" viewBox="0 0 900 380" height={420}>
        <LayerBand x="20" y="20" w="860" h="100" label="Clean Input Path (baseline)" tone="emerald" />
        <Node x={clean.x} y={clean.y} w={clean.w} h={clean.h} title="Clean Input x" sub="e.g., stop sign" tone="emerald" />
        <Node x={nnClean.x} y={nnClean.y} w={nnClean.w} h={nnClean.h} title="Neural Network fθ" sub="forward pass" tone="emerald" />
        <Node x={predClean.x} y={predClean.y} w={predClean.w} h={predClean.h} title="Prediction: stop" sub="correct label" tone="emerald" />
        <Connect from={clean} to={nnClean} tone="emerald" animated />
        <Connect from={nnClean} to={predClean} tone="emerald" animated />

        <LayerBand x="20" y="140" w="860" h="210" label="Adversarial Path (attacker)" tone="rose" />
        <Node x={advInput.x} y={advInput.y} w={advInput.w} h={advInput.h} title="Clean Input x" sub="same input" tone="rose" />
        <Node x={grad.x} y={grad.y} w={grad.w} h={grad.h} title="Compute ∇_x J(θ,x,y)" sub="loss gradient" tone="rose" />
        <Node x={pert.x} y={pert.y} w={pert.w} h={pert.h} title="Perturb: η = ε·sign(∇)" sub="scaled by ε" tone="amber" />
        <Node x={advOut.x} y={advOut.y} w={advOut.w} h={advOut.h} title="Adv Input x + η" sub="clip valid" tone="amber" />
        <Node x={nnAdv.x} y={nnAdv.y} w={nnAdv.w} h={nnAdv.h} title="Neural Network fθ" sub="same model" tone="rose" />
        <Node x={predAdv.x} y={predAdv.y} w={predAdv.w} h={predAdv.h} title="Prediction: yield (✗)" sub="misclassified" tone="rose" />

        <Connect from={advInput} to={grad} tone="rose" animated />
        <Connect from={grad} to={pert} tone="rose" animated />
        <Connect from={pert} to={advOut} tone="amber" animated />
        <Connect from={advOut} to={nnAdv} tone="rose" animated />
        <Connect from={nnAdv} to={predAdv} tone="rose" animated />

        <AttackMarker x={545} y={130} id="P1" labelAbove label="Perturbation crafted invisible" />
        <AttackMarker x={100} y={330} id="P2" labelAbove label="Iterate for PGD / C&W" />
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
          { icon: Crosshair, t: 'Adversarial Training', d: 'Train on adversarially-perturbed data. Gold standard, but costly and can reduce clean accuracy.' },
          { icon: TrendingUp, t: 'Randomized Smoothing', d: 'Certifiable robustness by adding Gaussian noise; provides mathematical guarantees.' },
          { icon: ShieldOff, t: 'Input Transformation', d: 'Preprocessing (compression, quantization) breaks adversarial perturbations.' },
        ].map((d) => {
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
