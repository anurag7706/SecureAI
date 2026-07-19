import React from 'react';

export function SectionHeader({ id, kicker, title, subtitle }) {
  return (
    <div id={id} className="section-anchor pt-24 pb-8 border-t border-slate-800/60 mt-16 first:border-t-0 first:mt-0">
      <div className="flex items-center gap-3 text-xs mono uppercase tracking-widest text-emerald-400">
        <span className="w-8 h-px bg-emerald-500/40" />
        {kicker}
      </div>
      <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-slate-50">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-slate-400 max-w-3xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function Quote({ children, author }) {
  return (
    <div className="mt-10 rounded-xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/[0.03] to-transparent px-6 py-5">
      <div className="flex gap-4">
        <div className="text-emerald-400 text-3xl leading-none mono">"</div>
        <div>
          <p className="text-slate-300 italic">{children}</p>
          {author && <p className="mt-2 text-xs mono uppercase tracking-widest text-emerald-400">— {author}</p>}
        </div>
      </div>
    </div>
  );
}

export function InsightBox({ label = 'Insight', children, tone = 'emerald' }) {
  const tones = {
    emerald: 'border-emerald-500/30 bg-emerald-500/[0.04] text-emerald-300',
    amber: 'border-amber-500/30 bg-amber-500/[0.04] text-amber-300',
    rose: 'border-rose-500/30 bg-rose-500/[0.04] text-rose-300',
    sky: 'border-sky-500/30 bg-sky-500/[0.04] text-sky-300',
  };
  return (
    <div className={`mt-6 rounded-lg border px-5 py-4 ${tones[tone]}`}>
      <div className="text-[10px] mono uppercase tracking-widest opacity-80">{label}</div>
      <div className="mt-1.5 text-sm text-slate-300 leading-relaxed">{children}</div>
    </div>
  );
}
