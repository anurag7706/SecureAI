import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { EVOLUTION_PHASES } from '../../data/mock';
import { MessageCircle, Database, Wrench, Plug, Users } from 'lucide-react';

const ICONS = [MessageCircle, Database, Wrench, Plug, Users];

function PhaseCard({ phase, Icon }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 card-hover">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
          <Icon className="w-4 h-4 text-emerald-300" />
        </div>
        <div>
          <div className="text-[10px] mono uppercase tracking-widest text-emerald-400">Phase {phase.phase}</div>
          <div className="text-lg font-bold text-slate-100">{phase.name}</div>
        </div>
      </div>
      <p className="mt-3 text-sm text-slate-400">{phase.desc}</p>
      <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-md bg-rose-500/[0.05] border border-rose-500/20 p-2.5">
          <div className="text-[9px] mono text-rose-400 uppercase">Attacks</div>
          <div className="mt-0.5 text-slate-300 text-[11px] leading-snug">{phase.attacks}</div>
        </div>
        <div className="rounded-md bg-emerald-500/[0.05] border border-emerald-500/20 p-2.5">
          <div className="text-[9px] mono text-emerald-400 uppercase">Defenses</div>
          <div className="mt-0.5 text-slate-300 text-[11px] leading-snug">{phase.defenses}</div>
        </div>
      </div>
      <div className="mt-3 text-[10px] mono text-slate-500 uppercase tracking-wider">
        Blast radius: <span className="text-slate-300">{phase.blast}</span>
      </div>
    </div>
  );
}

export default function Evolution() {
  return (
    <>
      <SectionHeader
        id="evolution"
        kicker="04 · Timeline"
        title="Evolution of LLM Applications"
        subtitle="Each phase does not replace the previous — it adds to it. A modern multi-agent system still uses chatbots, RAG, tools, and MCP simultaneously, inheriting every vulnerability from the earlier phases."
      />

      <div className="relative mt-10">
        {/* Vertical rail: mobile at left-6, desktop at center */}
        <div className="absolute left-6 lg:left-1/2 lg:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500/50 via-cyan-500/30 to-slate-800" />

        <div className="space-y-10">
          {EVOLUTION_PHASES.map((p, i) => {
            const Icon = ICONS[i];
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={p.phase}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="relative"
              >
                {/* Timeline node (dot) — always on the rail */}
                <div className="absolute left-6 lg:left-1/2 -translate-x-1/2 top-4 z-10">
                  <div className="w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-[#05070d] shadow-[0_0_20px_rgba(16,185,129,0.6)]" />
                </div>

                {/* Mobile: single column starting at pl-16 */}
                <div className="pl-16 lg:hidden">
                  <PhaseCard phase={p} Icon={Icon} />
                </div>

                {/* Desktop: two columns, card alternates side */}
                <div className="hidden lg:grid lg:grid-cols-2 lg:gap-12">
                  {isLeft ? (
                    <>
                      <div className="pr-10 flex justify-end">
                        <div className="w-full max-w-md">
                          <PhaseCard phase={p} Icon={Icon} />
                        </div>
                      </div>
                      <div />
                    </>
                  ) : (
                    <>
                      <div />
                      <div className="pl-10">
                        <div className="w-full max-w-md">
                          <PhaseCard phase={p} Icon={Icon} />
                        </div>
                      </div>
                    </>
                  )}
                </div>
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
