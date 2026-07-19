import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeader } from './_shared';
import { KPIS, KEY_STATS } from '../../data/mock';
import { Activity, Target } from 'lucide-react';

export default function Metrics() {
  return (
    <>
      <SectionHeader
        id="metrics"
        kicker="12 · Measurement"
        title="Security Metrics & KPIs"
        subtitle="Measuring AI security effectiveness requires specific metrics beyond traditional security KPIs. These metrics track the health of AI security controls and provide early warning of deteriorating posture."
      />

      {/* Key stats */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
        {KEY_STATS.map((s, i) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-emerald-500/[0.02] p-4"
          >
            <div className="text-3xl font-black text-gradient-emerald">{s.v}</div>
            <div className="mt-1 text-[11px] text-slate-400 leading-tight">{s.l}</div>
          </motion.div>
        ))}
      </div>

      <h3 className="mt-10 text-lg font-semibold text-slate-100 flex items-center gap-2"><Activity className="w-4 h-4 text-emerald-400" /> Security KPIs</h3>
      <div className="mt-3 grid md:grid-cols-2 gap-3">
        {KPIS.map((k, i) => (
          <motion.div
            key={k.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className="card-hover rounded-xl border border-slate-800 bg-slate-900/40 p-5"
          >
            <div className="font-semibold text-slate-100">{k.name}</div>
            <div className="mt-2 mono text-[11px] text-slate-500">{k.formula}</div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-md bg-emerald-500/[0.06] border border-emerald-500/20 p-2">
                <div className="text-[9px] mono text-emerald-400 uppercase">Target</div>
                <div className="text-slate-200 mt-0.5">{k.target}</div>
              </div>
              <div className="rounded-md bg-amber-500/[0.06] border border-amber-500/20 p-2">
                <div className="text-[9px] mono text-amber-400 uppercase">Warning</div>
                <div className="text-slate-200 mt-0.5">{k.warning}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.03] p-5">
        <div className="flex items-center gap-2 text-emerald-400"><Target className="w-4 h-4" /><span className="text-[10px] mono uppercase tracking-widest">Scorecard Framework</span></div>
        <div className="mt-3 grid grid-cols-5 gap-2 text-xs">
          {[{c:'Prevention',t:'>99.9%',w:'25%'},{c:'Detection',t:'>95%',w:'25%'},{c:'Response',t:'<15 min',w:'20%'},{c:'Coverage',t:'100%',w:'15%'},{c:'Governance',t:'100%',w:'15%'}].map(item => (
            <div key={item.c} className="rounded-md bg-slate-900/60 border border-slate-800 p-2 text-center">
              <div className="text-[9px] mono text-slate-500 uppercase">{item.c}</div>
              <div className="text-slate-100 font-semibold mt-1">{item.t}</div>
              <div className="text-[10px] text-emerald-400 mono">{item.w}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
