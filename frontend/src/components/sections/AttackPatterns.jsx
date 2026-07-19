import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { ATTACK_PATTERNS } from '../../data/mock';
import { Play, RotateCcw, Zap, ChevronRight } from 'lucide-react';

export default function AttackPatterns() {
  const [active, setActive] = useState('T1');
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const timerRef = useRef(null);

  const current = ATTACK_PATTERNS.find((p) => p.id === active);

  useEffect(() => {
    if (running && step < current.steps.length - 1) {
      timerRef.current = setTimeout(() => setStep((s) => s + 1), 1100);
    } else if (step >= current.steps.length - 1) {
      setRunning(false);
    }
    return () => clearTimeout(timerRef.current);
  }, [running, step, current]);

  const start = () => { setStep(0); setRunning(true); };
  const reset = () => { clearTimeout(timerRef.current); setStep(-1); setRunning(false); };

  useEffect(() => { reset(); }, [active]);

  return (
    <>
      <SectionHeader
        id="attacks"
        kicker="06 · 7 Critical Attacks"
        title="Attack Patterns — Interactive Simulations"
        subtitle="Step through each attack sequence to see how real-world adversaries manipulate AI systems. Every attack is drawn from documented public incidents and research."
      />

      {/* Tabs */}
      <div className="mt-8 flex gap-2 overflow-x-auto pb-2">
        {ATTACK_PATTERNS.map((p) => (
          <button
            key={p.id}
            onClick={() => setActive(p.id)}
            className={`flex-shrink-0 px-4 py-2 rounded-lg border text-xs font-medium mono transition-all ${
              active === p.id
                ? 'border-emerald-500 bg-emerald-500/10 text-emerald-300 glow-emerald'
                : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700'
            }`}
          >
            <span className="text-emerald-400">{p.id}:</span> {p.name}
          </button>
        ))}
      </div>

      <motion.div
        key={active}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-4 rounded-xl border border-emerald-500/20 bg-gradient-to-b from-emerald-500/[0.03] to-transparent p-6"
      >
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <div className="text-[10px] mono uppercase tracking-widest text-emerald-400">{current.id}</div>
            <h3 className="mt-1 text-2xl font-bold text-slate-100">{current.name}</h3>
            <p className="mt-2 text-sm text-slate-400 max-w-2xl">{current.desc}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={start} disabled={running} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-semibold disabled:opacity-50 transition-colors">
              <Play className="w-3.5 h-3.5" /> {running ? 'Running...' : 'Start Simulation'}
            </button>
            <button onClick={reset} className="inline-flex items-center gap-1.5 px-3 py-2 rounded-md border border-slate-700 hover:border-slate-600 text-sm text-slate-300 transition-colors">
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>

        {/* Terminal-like simulator */}
        <div className="mt-5 rounded-lg border border-slate-800 bg-[#04060b] p-5 mono text-xs">
          <div className="flex gap-1.5 pb-3 border-b border-slate-800">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
            <span className="ml-3 text-slate-500">attack-simulator — {current.id}.sh</span>
          </div>
          <div className="pt-3 space-y-2">
            {step === -1 && (
              <div className="text-slate-500">$ Waiting to start... <span className="blink text-emerald-400">_</span></div>
            )}
            {current.steps.slice(0, step + 1).map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex gap-3"
              >
                <span className="text-emerald-400 flex-shrink-0">[{String(i + 1).padStart(2, '0')}]</span>
                <span className="text-slate-300">{s}</span>
                {i === step && running && <span className="blink text-emerald-400">█</span>}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Progress */}
        <div className="mt-3 flex gap-1">
          {current.steps.map((_, i) => (
            <div key={i} className={`flex-1 h-0.5 rounded ${i <= step ? 'bg-emerald-500' : 'bg-slate-800'}`} />
          ))}
        </div>

        {/* Real case */}
        <div className="mt-5 rounded-lg border border-amber-500/20 bg-amber-500/[0.04] p-4">
          <div className="flex items-center gap-2 text-amber-400 text-[10px] mono uppercase tracking-widest">
            <Zap className="w-3.5 h-3.5" /> Real-World Case
          </div>
          <div className="mt-2 text-sm text-slate-300">{current.realCase}</div>
        </div>
      </motion.div>

      <InsightBox label="Half-life of a jailbreak defense" tone="rose">
        New jailbreak techniques appear weekly. Defense half-life is 2–4 weeks before bypass. Continuous red
        teaming is not optional.
      </InsightBox>
    </>
  );
}
