import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './_shared';
import { BookOpen, ExternalLink, Copyright } from 'lucide-react';

const CREDITS = [
  { name: 'OWASP Top 10 for LLM Applications', by: 'OWASP Foundation', license: 'Apache 2.0', url: 'https://genai.owasp.org/' },
  { name: 'Arcanum Prompt Injection Taxonomy', by: 'Jason Haddix', license: 'CC BY 4.0', url: 'https://github.com/arcanum-pi/taxonomy' },
  { name: 'MITRE ATLAS', by: 'The MITRE Corporation', license: 'Public reference', url: 'https://atlas.mitre.org/' },
  { name: 'NIST AI Risk Management Framework', by: 'NIST (US Dept of Commerce)', license: 'Public', url: 'https://www.nist.gov/itl/ai-risk-management-framework' },
  { name: 'EU AI Act', by: 'European Union', license: 'Public regulation', url: 'https://artificialintelligenceact.eu/' },
  { name: 'ISO/IEC 42001:2023', by: 'ISO / IEC', license: 'Copyright ISO', url: 'https://www.iso.org/standard/81230.html' },
  { name: 'CoSAI Security Response Framework', by: 'Coalition for Secure AI (Google, Microsoft, OpenAI, Anthropic, Amazon)', license: 'Public', url: 'https://www.coalitionforsecureai.org/' },
  { name: 'Google Secure AI Framework (SAIF)', by: 'Google', license: 'Reference framework', url: 'https://safety.google/cybersecurity-advancements/saif/' },
  { name: 'Microsoft Responsible AI Principles', by: 'Microsoft', license: 'Reference framework', url: 'https://www.microsoft.com/en-us/ai/responsible-ai' },
  { name: 'PoisonedRAG (research paper)', by: 'Zou et al.', license: 'Academic', url: 'https://arxiv.org/abs/2402.07867' },
  { name: 'Many-Shot Jailbreaking (research)', by: 'Anil et al. · Anthropic', license: 'Research disclosure', url: 'https://www.anthropic.com/research/many-shot-jailbreaking' },
  { name: 'Model Context Protocol (MCP)', by: 'Anthropic + community', license: 'Open specification', url: 'https://modelcontextprotocol.io/' },
];

export default function Credits() {
  return (
    <>
      <SectionHeader
        id="credits"
        kicker="27 · Attribution"
        title="Credits & Copyright"
        subtitle="This guide stands on the shoulders of open standards, community frameworks, and public research. All external material referenced here belongs to its original authors."
      />

      <div className="mt-8 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.03] p-5">
        <div className="flex items-center gap-2 text-emerald-400 text-[10px] mono uppercase tracking-widest">
          <Copyright className="w-3.5 h-3.5" /> This Guide
        </div>
        <div className="mt-2 text-slate-200">
          © 2026 <span className="font-semibold text-emerald-300">Anurag Mishra</span>. SecureAI v1.0 — The AI Security Field Guide.
        </div>
        <div className="mt-1 text-xs text-slate-400">
          Contact: <a href="mailto:anurag7706@gmail.com" className="text-emerald-400 hover:text-emerald-300 mono">anurag7706@gmail.com</a> · Content licensed under CC BY 4.0 for educational reuse.
        </div>
      </div>

      <h3 className="mt-10 text-lg font-semibold text-slate-100 flex items-center gap-2">
        <BookOpen className="w-4 h-4 text-emerald-400" /> External Frameworks &amp; Research Referenced
      </h3>
      <div className="mt-3 grid md:grid-cols-2 gap-3">
        {CREDITS.map((c, i) => (
          <motion.a
            key={c.name}
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{opacity:0, y:8}}
            whileInView={{opacity:1, y:0}}
            viewport={{once:true}}
            transition={{delay: i*0.03}}
            className="card-hover block rounded-xl border border-slate-800 bg-slate-900/40 p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-slate-100 text-sm">{c.name}</div>
                <div className="mt-1 text-[11px] mono text-emerald-400 uppercase tracking-widest">by {c.by}</div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500 flex-shrink-0 mt-1" />
            </div>
            <div className="mt-2 text-[10px] mono text-slate-500 uppercase tracking-widest">{c.license}</div>
          </motion.a>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/40 p-5 text-xs text-slate-400">
        <div className="text-[10px] mono text-slate-400 uppercase tracking-widest">Disclaimer</div>
        <p className="mt-2 leading-relaxed">
          This guide references publicly available frameworks and research for educational purposes. All
          trademarks, standards, and copyrights belong to their respective owners. Nothing here constitutes
          legal, regulatory, or professional security advice. Consult qualified professionals for compliance,
          audit, or incident response matters.
        </p>
      </div>
    </>
  );
}
