import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { EVOLUTION_PHASES } from '../../data/mock';
import { MessageCircle, Database, Wrench, Plug, Users } from 'lucide-react';

const ICONS = [MessageCircle, Database, Wrench, Plug, Users];

export default function Evolution() {
  return (
    <>
      <SectionHeader
        id="evolution"
        kicker="03 · Timeline"
        title="Evolution of LLM Applications"
        subtitle="Each phase does not replace the previous — it adds to it. A modern multi-agent system still uses chatbots, RAG, tools, and MCP simultaneously, inheriting every vulnerability from the earlier phases."
      />

      <div className="relative mt-10">
        {/* Vertical rail */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500/50 via-cyan-500/30 to-slate-800" />

        <div className="space-y-8">
          {EVOLUTION_PHASES.map((p, i) => {
            const Icon = ICONS[i];
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={p.phase}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className={`relative pl-16 md:pl-0 md:grid md:grid-cols-2 md:gap-10 ${isLeft ? '' : 'md:[&>*:first-child]:col-start-2'}`}
              >
                {/* Node */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 top-4 w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-[#05070d] shadow-[0_0_20px_rgba(16,185,129,0.6)]" />

                <div className={`${isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                  <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 card-hover">
                    <div className={`flex items-center gap-3 ${isLeft ? 'md:justify-end' : ''}`}>
                      <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-emerald-300" />
                      </div>
                      <div>
                        <div className="text-[10px] mono uppercase tracking-widest text-emerald-400">Phase {p.phase}</div>
                        <div className="text-lg font-bold text-slate-100">{p.name}</div>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-slate-400">{p.desc}</p>
                    <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                      <div className="rounded-md bg-rose-500/[0.05] border border-rose-500/20 p-2.5">
                        <div className="text-[9px] mono text-rose-400 uppercase">Attacks</div>
                        <div className="mt-0.5 text-slate-300 text-[11px] leading-snug">{p.attacks}</div>
                      </div>
                      <div className="rounded-md bg-emerald-500/[0.05] border border-emerald-500/20 p-2.5">
                        <div className="text-[9px] mono text-emerald-400 uppercase">Defenses</div>
                        <div className="mt-0.5 text-slate-300 text-[11px] leading-snug">{p.defenses}</div>
                      </div>
                    </div>
                    <div className="mt-3 text-[10px] mono text-slate-500 uppercase tracking-wider">
                      Blast radius: <span className="text-slate-300">{p.blast}</span>
                    </div>
                  </div>
                </div>
                <div />
              </motion.div>
            );
          })}
        </div>
      </div>

      <InsightBox label="Compounding Attack Surface" tone="amber">
        A Phase 5 multi-agent system inherits every vulnerability from Phases 1–4 and introduces novel
        inter-agent attack vectors. Do not deploy Phase 3+ systems without Phase 1–2 security fundamentals
        in place.
      </InsightBox>
    </>
  );
}
