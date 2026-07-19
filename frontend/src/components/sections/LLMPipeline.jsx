import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, Quote, InsightBox } from './_shared';
import { LLM_STAGES } from '../../data/mock';
import { ChevronRight, Type, Braces, Boxes, Sparkles, MessageSquare } from 'lucide-react';

const STAGE_ICONS = [Type, Braces, Boxes, Sparkles, MessageSquare];

export default function LLMPipeline() {
  return (
    <>
      <SectionHeader
        id="llm-pipeline"
        kicker="02 · Core Concepts"
        title="How LLMs Work: The Inference Pipeline"
        subtitle="The inference pipeline converts input text into output tokens through a sequence of mathematical transformations. At each step, there are opportunities for interception, manipulation, and information leakage."
      />

      {/* Visual pipeline */}
      <div className="mt-8 rounded-xl border border-slate-800 bg-gradient-to-b from-slate-900/40 to-transparent p-6 overflow-x-auto">
        <div className="flex items-stretch gap-2 min-w-max">
          {LLM_STAGES.map((stage, i) => {
            const Icon = STAGE_ICONS[i];
            return (
              <React.Fragment key={stage.id}>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex-1 min-w-[140px] rounded-lg border border-emerald-500/20 bg-emerald-500/[0.04] p-4 text-center"
                >
                  <div className="mx-auto w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-emerald-300" />
                  </div>
                  <div className="mt-3 text-sm font-semibold text-slate-100">{stage.name}</div>
                  <div className="mt-1 text-[10px] mono text-slate-500 uppercase tracking-wider">{stage.sub}</div>
                </motion.div>
                {i < LLM_STAGES.length - 1 && (
                  <div className="flex items-center">
                    <div className="relative w-6 h-px bg-emerald-500/30">
                      <div className="absolute inset-0 flow-line bg-gradient-to-r from-transparent via-emerald-400 to-transparent" />
                    </div>
                    <ChevronRight className="w-3 h-3 text-emerald-500/50 -ml-1" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Detailed stages */}
      <div className="mt-6 space-y-3">
        {LLM_STAGES.map((stage, i) => {
          const Icon = STAGE_ICONS[i];
          return (
            <motion.div
              key={stage.id}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.04 }}
              className="card-hover group flex gap-5 rounded-lg border border-slate-800 bg-slate-900/30 p-5"
            >
              <div className="flex-shrink-0">
                <div className="w-11 h-11 rounded-lg border border-emerald-500/30 bg-emerald-500/5 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-emerald-300" />
                </div>
                <div className="text-[10px] mono text-slate-500 text-center mt-2">STAGE {stage.id}</div>
              </div>
              <div className="flex-1">
                <h4 className="text-base font-semibold text-slate-100">{stage.name}</h4>
                <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">{stage.desc}</p>
                <div className="mt-3 flex items-start gap-2">
                  <span className="mt-0.5 text-[10px] mono uppercase tracking-widest px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">Risk</span>
                  <p className="text-xs text-slate-300 leading-relaxed">{stage.risk}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <Quote author="AI Security Field Guide, 2026">
        The security of an AI system is determined by its weakest processing stage. Understanding the full
        pipeline is not optional — it is foundational to building secure systems.
      </Quote>

      <InsightBox label="Why pipeline thinking wins" tone="emerald">
        Every arrow between stages is a potential interception point. Defense must cover the whole flow —
        not just the model.
      </InsightBox>
    </>
  );
}
