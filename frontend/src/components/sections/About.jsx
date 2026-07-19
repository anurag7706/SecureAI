import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './_shared';
import { Mail, Github, Linkedin, Twitter, ExternalLink, ShieldCheck } from 'lucide-react';

export default function About() {
  return (
    <>
      <SectionHeader
        id="about"
        kicker="27 · Author"
        title="About the Author"
        subtitle="This guide is a living document — a distillation of thousands of hours of research, red teaming, and defender-side experience across LLM, agentic, and multi-modal AI systems."
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-8 rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/[0.06] via-transparent to-cyan-500/[0.04] p-8 relative overflow-hidden"
      >
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="relative flex flex-col md:flex-row gap-6 items-start">
          <div className="flex-shrink-0">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-black font-black text-4xl">
              A
            </div>
            <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] mono text-emerald-400 uppercase tracking-widest">
              <ShieldCheck className="w-3 h-3" />
              Author
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-3xl font-black tracking-tight">Anurag Mishra</h3>
            <div className="mt-1 text-emerald-300 mono text-sm">AI Security Researcher · Field Guide Author</div>
            <p className="mt-4 text-slate-300 leading-relaxed">
              Anurag Mishra is the author of the AI Security Field Guide, focused on the intersection of large
              language models, autonomous agents, and adversarial machine learning. His work spans red-teaming
              production AI systems, building defensive tooling, and translating academic research into playbooks
              that security teams can ship on Monday morning.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="mailto:anurag7706@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-sm transition-colors"
              >
                <Mail className="w-4 h-4" />
                anurag7706@gmail.com
              </a>
              <a
                href="https://github.com/anurag7706"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 hover:border-emerald-500/40 hover:bg-slate-800/40 text-slate-100 text-sm font-medium transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
              <a
                href="https://anurag7706.github.io/ai-sec/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-700 hover:border-emerald-500/40 hover:bg-slate-800/40 text-slate-100 text-sm font-medium transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Original Field Guide
              </a>
            </div>
          </div>
        </div>

        <div className="relative mt-8 grid md:grid-cols-3 gap-3">
          {[
            { k: 'Focus Areas', v: 'LLM red teaming, agent security, adversarial ML, RAG & MCP threats' },
            { k: 'Contributions', v: 'Open-source guardrails, incident writeups, community talks' },
            { k: 'Reachable For', v: 'Speaking, advisory, collaborations, security research inquiries' },
          ].map((c) => (
            <div key={c.k} className="rounded-lg border border-slate-800 bg-slate-950/60 p-4">
              <div className="text-[10px] mono text-emerald-400 uppercase tracking-widest">{c.k}</div>
              <div className="mt-1.5 text-sm text-slate-300 leading-relaxed">{c.v}</div>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/40 p-5 text-sm text-slate-400">
        <span className="text-slate-300 font-medium">Contribute:</span> spot a typo, missing attack vector, or
        a fresh incident to add? Send it to
        <a href="mailto:anurag7706@gmail.com" className="text-emerald-400 hover:text-emerald-300 mono mx-1">anurag7706@gmail.com</a>
        and it will land in the next revision.
      </div>
    </>
  );
}
