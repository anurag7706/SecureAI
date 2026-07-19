import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-800/60 mt-16">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />
      <div className="px-4 md:px-10 lg:px-16 max-w-6xl mx-auto py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-black" />
            </div>
            <div>
              <div className="font-bold text-slate-100">AI Security Field Guide</div>
              <div className="text-xs text-slate-500">The definitive reference for securing AI systems · v2.0</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-6 text-xs mono text-slate-500">
            <span>OWASP Top 10 for LLM</span>
            <span>NIST AI RMF</span>
            <span>MITRE ATLAS</span>
            <span>Arcanum PI Taxonomy</span>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-slate-800/60 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>Made with rigor. Redesigned by E1 · Last updated July 2026.</div>
          <div className="mono">CC BY 4.0 · Educational use</div>
        </div>
      </div>
    </footer>
  );
}
