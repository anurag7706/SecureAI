import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './_shared';
import { GLOSSARY } from '../../data/mock';
import { Search } from 'lucide-react';

export default function Glossary() {
  const [q, setQ] = useState('');
  const filtered = GLOSSARY.filter((g) =>
    g.term.toLowerCase().includes(q.toLowerCase()) || g.def.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <>
      <SectionHeader
        id="glossary"
        kicker="19 · Reference"
        title="AI Security Glossary"
        subtitle="Key terms and definitions used throughout this guide. Search to find any term instantly."
      />

      <div className="mt-8 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search terms... (e.g., RAG, TOMA, jailbreak)"
          className="w-full pl-10 pr-4 py-3 rounded-lg border border-slate-800 bg-slate-900/40 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500/40 focus:ring-1 focus:ring-emerald-500/30 mono"
        />
      </div>

      <div className="mt-4 grid md:grid-cols-2 gap-3">
        {filtered.map((g, i) => (
          <motion.div
            key={g.term}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: (i % 6) * 0.03 }}
            className="card-hover rounded-xl border border-slate-800 bg-slate-900/40 p-4"
          >
            <div className="font-bold text-emerald-300 mono">{g.term}</div>
            <p className="mt-2 text-sm text-slate-400 leading-relaxed">{g.def}</p>
          </motion.div>
        ))}
        {filtered.length === 0 && (
          <div className="md:col-span-2 text-center py-12 text-slate-500 text-sm">No terms match "{q}"</div>
        )}
      </div>
    </>
  );
}
