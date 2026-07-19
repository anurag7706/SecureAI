import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { ARCANUM } from '../../data/mock';

const DIMENSIONS = [
  { key: 'intents', label: 'Intents', prefix: 'INT', tone: 'emerald' },
  { key: 'techniques', label: 'Techniques', prefix: 'TEC', tone: 'sky' },
  { key: 'evasions', label: 'Evasions', prefix: 'EVA', tone: 'amber' },
  { key: 'inputs', label: 'Inputs', prefix: 'INP', tone: 'violet' },
];

const TONES = {
  emerald: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/5',
  sky: 'text-sky-400 border-sky-500/30 bg-sky-500/5',
  amber: 'text-amber-400 border-amber-500/30 bg-amber-500/5',
  violet: 'text-violet-400 border-violet-500/30 bg-violet-500/5',
};

export default function Arcanum() {
  const [dim, setDim] = useState('intents');
  const active = DIMENSIONS.find((d) => d.key === dim);

  return (
    <>
      <SectionHeader
        id="arcanum"
        kicker="08 · by Jason Haddix"
        title="Arcanum PI Taxonomy"
        subtitle="The Arcanum Prompt Injection taxonomy classifies every attack across four dimensions. Combined, they produce a fingerprint (e.g., INT-03 / TEC-04 / EVA-01 / INP-01) that can be tracked across incidents."
      />

      <div className="mt-8 flex gap-2 flex-wrap">
        {DIMENSIONS.map((d) => (
          <button
            key={d.key}
            onClick={() => setDim(d.key)}
            className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all ${
              dim === d.key ? TONES[d.tone] : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700'
            }`}
          >
            {d.label} <span className="mono text-xs opacity-70">({ARCANUM[d.key].length})</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={dim}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="mt-4 rounded-xl border border-slate-800 bg-slate-900/30 overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th className="w-24">ID</th>
                  <th className="w-64">{active.label.slice(0, -1)}</th>
                  <th>Description</th>
                </tr>
              </thead>
              <tbody>
                {ARCANUM[dim].map(([id, name, desc]) => (
                  <tr key={id}>
                    <td className="mono text-emerald-400 text-xs">{id}</td>
                    <td className="font-medium text-slate-100">{name}</td>
                    <td className="text-slate-400">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </AnimatePresence>

      <InsightBox label="CC BY 4.0" tone="emerald">
        The Arcanum Prompt Injection Taxonomy is the work of Jason Haddix, licensed under Creative Commons
        Attribution 4.0 International.
      </InsightBox>
    </>
  );
}
