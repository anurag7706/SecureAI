import React from 'react';

// Reusable SVG components for architecture diagrams with attack annotations.
// Text uses CSS classes (not inline var()) for reliable theme switching.

export function DiagramFrame({ children, height = 480, viewBox = '0 0 800 480', title, subtitle }) {
  return (
    <div className="mt-6 rounded-xl border border-slate-800 bg-slate-900/30 overflow-hidden">
      {(title || subtitle) && (
        <div className="px-5 py-3 border-b border-slate-800/60 flex items-center justify-between flex-wrap gap-2">
          <div>
            {title && <div className="text-sm font-semibold text-slate-100">{title}</div>}
            {subtitle && <div className="text-[11px] mono text-slate-500 uppercase tracking-widest">{subtitle}</div>}
          </div>
          <div className="flex items-center gap-4 text-[10px] mono uppercase tracking-widest">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span><span className="text-slate-400">Component</span></span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500"></span><span className="text-slate-400">Attack point</span></span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-sky-500"></span><span className="text-slate-400">Data flow</span></span>
          </div>
        </div>
      )}
      <div className="p-4 overflow-x-auto">
        <svg viewBox={viewBox} className="w-full svg-diagram" style={{ minWidth: 720, maxHeight: height }}>
          <defs>
            <marker id="arrow-emerald" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="#10b981" />
            </marker>
            <marker id="arrow-rose" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="#f43f5e" />
            </marker>
            <marker id="arrow-sky" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="#38bdf8" />
            </marker>
            <linearGradient id="box-grad-emerald" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(16,185,129,0.20)" />
              <stop offset="100%" stopColor="rgba(16,185,129,0.05)" />
            </linearGradient>
            <linearGradient id="box-grad-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(56,189,248,0.20)" />
              <stop offset="100%" stopColor="rgba(56,189,248,0.05)" />
            </linearGradient>
            <linearGradient id="box-grad-amber" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(251,191,36,0.20)" />
              <stop offset="100%" stopColor="rgba(251,191,36,0.05)" />
            </linearGradient>
            <linearGradient id="box-grad-rose" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(244,63,94,0.20)" />
              <stop offset="100%" stopColor="rgba(244,63,94,0.05)" />
            </linearGradient>
            <linearGradient id="box-grad-violet" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(167,139,250,0.20)" />
              <stop offset="100%" stopColor="rgba(167,139,250,0.05)" />
            </linearGradient>
            <linearGradient id="box-grad-slate" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(148,163,184,0.16)" />
              <stop offset="100%" stopColor="rgba(148,163,184,0.04)" />
            </linearGradient>
            {/* Data-flow dash animation */}
            <style>{`
              .flow-dash { stroke-dasharray: 6 4; animation: flow-dash 1.4s linear infinite; }
              @keyframes flow-dash { to { stroke-dashoffset: -20; } }
              .marker-pulse { transform-origin: center; transform-box: fill-box; animation: mp 1.6s ease-in-out infinite; }
              @keyframes mp { 0%,100% { opacity: 0.9; transform: scale(1); } 50% { opacity: 1; transform: scale(1.12); } }
            `}</style>
          </defs>
          {children}
        </svg>
      </div>
    </div>
  );
}

export function Node({ x, y, w = 140, h = 60, title, sub, tone = 'emerald' }) {
  // Coerce to numbers because JSX attrs default to strings (x="50" would break arithmetic)
  x = Number(x); y = Number(y); w = Number(w); h = Number(h);
  const strokes = { emerald: '#10b981', sky: '#38bdf8', violet: '#a78bfa', amber: '#fbbf24', rose: '#f43f5e', slate: '#64748b' };
  const fills = {
    emerald: 'url(#box-grad-emerald)', sky: 'url(#box-grad-sky)', violet: 'url(#box-grad-violet)',
    amber: 'url(#box-grad-amber)', rose: 'url(#box-grad-rose)', slate: 'url(#box-grad-slate)',
  };
  const stroke = strokes[tone] || strokes.emerald;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={fills[tone] || fills.emerald} stroke={stroke} strokeOpacity={0.75} strokeWidth="1.4" />
      <text x={x + w / 2} y={y + h / 2 - (sub ? 6 : 0)} textAnchor="middle" className="svg-text-primary" fontSize="12" fontWeight="600" fontFamily="Inter">{title}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" className="svg-text-muted" fontSize="9" fontFamily="JetBrains Mono" letterSpacing="1">{sub.toUpperCase()}</text>}
    </g>
  );
}

export function AttackMarker({ x, y, label, id }) {
  x = Number(x); y = Number(y);
  return (
    <g>
      <circle cx={x} cy={y} r="16" fill="rgba(244,63,94,0.10)" stroke="#f43f5e" strokeOpacity="0.4" strokeWidth="1" className="marker-pulse" />
      <circle cx={x} cy={y} r="11" fill="rgba(244,63,94,0.18)" stroke="#f43f5e" strokeWidth="1.5" />
      <text x={x} y={y + 4} textAnchor="middle" fill="#fb7185" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">{id}</text>
      {label && <text x={x + 22} y={y + 4} fill="#fda4af" fontSize="11" fontFamily="Inter" fontWeight="500">{label}</text>}
    </g>
  );
}

export function Arrow({ x1, y1, x2, y2, tone = 'emerald', dashed = false, animated = false, label }) {
  x1 = Number(x1); y1 = Number(y1); x2 = Number(x2); y2 = Number(y2);
  const markers = { emerald: 'url(#arrow-emerald)', rose: 'url(#arrow-rose)', sky: 'url(#arrow-sky)' };
  const strokes = { emerald: '#10b981', rose: '#f43f5e', sky: '#38bdf8' };
  const cls = animated ? 'flow-dash' : '';
  return (
    <g>
      <line
        x1={x1} y1={y1} x2={x2} y2={y2}
        stroke={strokes[tone]} strokeOpacity={0.8} strokeWidth="1.5"
        markerEnd={markers[tone]}
        strokeDasharray={dashed && !animated ? '4 3' : ''}
        className={cls}
      />
      {label && <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 6} textAnchor="middle" className="svg-text-muted" fontSize="10" fontFamily="JetBrains Mono">{label}</text>}
    </g>
  );
}

export function LayerBand({ x, y, w, h, label, tone = 'slate' }) {
  x = Number(x); y = Number(y); w = Number(w); h = Number(h);
  const fills = { slate: 'rgba(148,163,184,0.05)', emerald: 'rgba(16,185,129,0.06)', rose: 'rgba(244,63,94,0.06)', sky: 'rgba(56,189,248,0.06)', amber: 'rgba(251,191,36,0.06)' };
  const strokes = { slate: 'rgba(148,163,184,0.25)', emerald: 'rgba(16,185,129,0.35)', rose: 'rgba(244,63,94,0.30)', sky: 'rgba(56,189,248,0.30)', amber: 'rgba(251,191,36,0.30)' };
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill={fills[tone]} stroke={strokes[tone]} strokeDasharray="4 3" strokeWidth="1" />
      {label && <text x={x + 10} y={y + 16} className="svg-text-muted" fontSize="10" fontFamily="JetBrains Mono" letterSpacing="1">{label.toUpperCase()}</text>}
    </g>
  );
}
