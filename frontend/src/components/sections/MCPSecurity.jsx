import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader, InsightBox } from './_shared';
import { MCP_THREATS } from '../../data/mock';
import { Plug, Server, Bot, ExternalLink } from 'lucide-react';

const SEV = {
  Critical: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
  High: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
};

export default function MCPSecurity() {
  return (
    <>
      <SectionHeader
        id="mcp"
        kicker="09 · Model Context Protocol"
        title="MCP Security"
        subtitle="MCP standardizes how AI agents interact with tools and services. It introduces a new security boundary that requires dedicated analysis."
      />

      {/* Architecture diagram */}
      <div className="mt-8 rounded-xl border border-slate-800 bg-slate-900/30 p-6 overflow-x-auto">
        <div className="flex items-center gap-3 min-w-max">
          {[
            { icon: Bot, label: 'AI Agent', sub: 'LLM + Orchestrator' },
            { icon: Plug, label: 'MCP Client', sub: 'Protocol Handler' },
            { icon: Server, label: 'MCP Server', sub: 'Tool Provider' },
            { icon: ExternalLink, label: 'External API', sub: 'Service' },
          ].map((n, i, arr) => {
            const Icon = n.icon;
            return (
              <React.Fragment key={n.label}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex-1 min-w-[140px] rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4 text-center"
                >
                  <Icon className="w-6 h-6 text-emerald-300 mx-auto" />
                  <div className="mt-2 text-sm font-semibold text-slate-100">{n.label}</div>
                  <div className="mt-1 text-[10px] mono text-slate-500">{n.sub}</div>
                </motion.div>
                {i < arr.length - 1 && (
                  <div className="relative w-8 h-6">
                    <svg viewBox="0 0 32 24" className="w-full h-full">
                      <line x1="0" y1="12" x2="26" y2="12" stroke="#10b981" strokeWidth="1.5" strokeDasharray="4 3" className="flow-dash" markerEnd="url(#tri-em-mcp)" />
                      <defs>
                        <marker id="tri-em-mcp" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                          <path d="M0,0 L10,5 L0,10 z" fill="#10b981" />
                        </marker>
                      </defs>
                    </svg>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
        <div className="mt-4 text-center text-[10px] mono text-rose-400 uppercase tracking-widest">Attack Surface: Puppet · Rug Pull · Tool Poisoning · Supply Chain</div>
      </div>

      {/* Threats */}
      <h3 className="mt-8 text-lg font-semibold text-slate-100">Threat Taxonomy</h3>
      <div className="mt-3 grid md:grid-cols-2 gap-3">
        {MCP_THREATS.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className="card-hover rounded-xl border border-slate-800 bg-slate-900/40 p-4"
          >
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-slate-100">{t.name}</h4>
              <span className={`text-[9px] mono uppercase px-1.5 py-0.5 rounded border ${SEV[t.severity]}`}>{t.severity}</span>
            </div>
            <p className="mt-2 text-sm text-slate-400">{t.desc}</p>
            <div className="mt-3 pt-3 border-t border-slate-800/70">
              <div className="text-[10px] mono text-emerald-400 uppercase tracking-widest">Mitigation</div>
              <div className="text-xs text-slate-300 mt-1">{t.mitigation}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <InsightBox label="MCP Security Principle" tone="emerald">
        Treat every MCP server like any external service — authenticate, authorize, validate inputs, verify
        outputs. The consumer being an AI agent rather than a human does not reduce the security requirements;
        it amplifies them.
      </InsightBox>
    </>
  );
}
