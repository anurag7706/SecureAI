import React from 'react';
import { ShieldCheck, Mail, Heart } from 'lucide-react';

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
              <div className="font-bold text-slate-100">
                Secure<span className="text-emerald-400">AI</span>-G
                <span className="text-slate-500 mono text-xs font-medium ml-1">v1.0</span>
              </div>
              <div className="text-xs text-slate-500">The Ultimate AI Security Field Guide</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-6 text-xs mono text-slate-500">
            <span>OWASP LLM Top 10</span>
            <span>NIST AI RMF</span>
            <span>MITRE ATLAS</span>
            <span>ISO 42001</span>
            <span>EU AI Act</span>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/60 grid md:grid-cols-3 gap-6">
          <div>
            <div className="text-[10px] mono text-emerald-400 uppercase tracking-widest">Author</div>
            <div className="mt-1 text-sm text-slate-200 font-semibold">Anurag Mishra</div>
            <a
              href="mailto:anurag7706@gmail.com"
              className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-emerald-400 transition-colors"
            >
              <Mail className="w-3 h-3" />
              anurag7706@gmail.com
            </a>
          </div>
          <div>
            <div className="text-[10px] mono text-emerald-400 uppercase tracking-widest">Version</div>
            <div className="mt-1 text-sm text-slate-300">SecureAI-G v1.0 &middot; July 2026</div>
            <div className="text-xs text-slate-500 mt-1">27 sections &middot; 10+ attack patterns &middot; 9+ incidents</div>
          </div>
          <div>
            <div className="text-[10px] mono text-emerald-400 uppercase tracking-widest">License</div>
            <div className="mt-1 text-sm text-slate-300">CC BY 4.0 &middot; Educational use</div>
            <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
              Built with <Heart className="w-3 h-3 text-rose-400" /> for the AI security community
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
