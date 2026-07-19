import React from 'react';

// Reusable SVG components for architecture diagrams with attack annotations.
// - Text uses CSS classes (not inline var()) for reliable theme switching.
// - All numeric-looking props are coerced with Number() so JSX string attrs like x="50" still math correctly.
// - 3D depth via drop-shadow filter + inner highlight stroke.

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
        <svg viewBox={viewBox} className="w-full svg-diagram" style={{ minWidth: 760, maxHeight: height }}>
          <defs>
            {/* Arrow markers */}
            <marker id="arrow-emerald" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="#10b981" />
            </marker>
            <marker id="arrow-rose" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="#f43f5e" />
            </marker>
            <marker id="arrow-sky" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="#38bdf8" />
            </marker>
            <marker id="arrow-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,0 L10,5 L0,10 z" fill="#fbbf24" />
            </marker>

            {/* 3D drop shadow + inner highlight filter */}
            <filter id="node-3d" x="-20%" y="-20%" width="140%" height="160%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="2.2" />
              <feOffset dx="0" dy="3" result="shadow" />
              <feComponentTransfer in="shadow" result="shadow2"><feFuncA type="linear" slope="0.55" /></feComponentTransfer>
              <feMerge>
                <feMergeNode in="shadow2" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Gradient fills - stronger for readable depth */}
            <linearGradient id="box-grad-emerald" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(16,185,129,0.32)" />
              <stop offset="100%" stopColor="rgba(16,185,129,0.06)" />
            </linearGradient>
            <linearGradient id="box-grad-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(56,189,248,0.32)" />
              <stop offset="100%" stopColor="rgba(56,189,248,0.06)" />
            </linearGradient>
            <linearGradient id="box-grad-amber" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(251,191,36,0.32)" />
              <stop offset="100%" stopColor="rgba(251,191,36,0.06)" />
            </linearGradient>
            <linearGradient id="box-grad-rose" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(244,63,94,0.32)" />
              <stop offset="100%" stopColor="rgba(244,63,94,0.06)" />
            </linearGradient>
            <linearGradient id="box-grad-violet" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(167,139,250,0.32)" />
              <stop offset="100%" stopColor="rgba(167,139,250,0.06)" />
            </linearGradient>
            <linearGradient id="box-grad-slate" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(148,163,184,0.28)" />
              <stop offset="100%" stopColor="rgba(148,163,184,0.06)" />
            </linearGradient>

            {/* Radial gradient for attack markers to give them 3D pop */}
            <radialGradient id="marker-grad" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="rgba(244,63,94,0.55)" />
              <stop offset="70%" stopColor="rgba(244,63,94,0.20)" />
              <stop offset="100%" stopColor="rgba(244,63,94,0)" />
            </radialGradient>

            <style>{`
              .flow-dash { stroke-dasharray: 6 4; animation: flow-dash 1.4s linear infinite; }
              @keyframes flow-dash { to { stroke-dashoffset: -20; } }
              .marker-pulse { transform-origin: center; transform-box: fill-box; animation: mp 1.7s ease-in-out infinite; }
              @keyframes mp { 0%,100% { opacity: 0.85; transform: scale(1); } 50% { opacity: 1; transform: scale(1.18); } }
            `}</style>
          </defs>
          {children}
        </svg>
      </div>
    </div>
  );
}

// Build a numeric box we can pass to connect()
export function box(x, y, w, h) {
  return { x: +x, y: +y, w: +w, h: +h,
    cx: +x + +w / 2, cy: +y + +h / 2,
    left:  { x: +x,          y: +y + +h / 2 },
    right: { x: +x + +w,     y: +y + +h / 2 },
    top:   { x: +x + +w / 2, y: +y          },
    bot:   { x: +x + +w / 2, y: +y + +h     },
  };
}

export function Node({ x, y, w = 140, h = 60, title, sub, tone = 'emerald' }) {
  x = +x; y = +y; w = +w; h = +h;
  const strokes = { emerald: '#10b981', sky: '#38bdf8', violet: '#a78bfa', amber: '#fbbf24', rose: '#f43f5e', slate: '#64748b' };
  const fills = {
    emerald: 'url(#box-grad-emerald)', sky: 'url(#box-grad-sky)', violet: 'url(#box-grad-violet)',
    amber: 'url(#box-grad-amber)', rose: 'url(#box-grad-rose)', slate: 'url(#box-grad-slate)',
  };
  const stroke = strokes[tone] || strokes.emerald;
  return (
    <g filter="url(#node-3d)">
      <rect x={x} y={y} width={w} height={h} rx="8" fill={fills[tone] || fills.emerald} stroke={stroke} strokeOpacity={0.85} strokeWidth="1.5" />
      {/* Inner top highlight for 3D depth */}
      <rect x={x + 1.5} y={y + 1.5} width={w - 3} height={h / 3} rx="6" fill="rgba(255,255,255,0.06)" />
      <text x={x + w / 2} y={y + h / 2 - (sub ? 6 : 0)} textAnchor="middle" className="svg-text-primary" fontSize="12" fontWeight="600" fontFamily="Inter">{title}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" className="svg-text-muted" fontSize="9" fontFamily="JetBrains Mono" letterSpacing="1">{sub.toUpperCase()}</text>}
    </g>
  );
}

export function AttackMarker({ x, y, label, id, labelAbove = false }) {
  x = +x; y = +y;
  return (
    <g>
      {/* Glow aura */}
      <circle cx={x} cy={y} r="22" fill="url(#marker-grad)" className="marker-pulse" />
      {/* Main marker */}
      <circle cx={x} cy={y} r="12" fill="rgba(244,63,94,0.28)" stroke="#f43f5e" strokeWidth="1.8" filter="url(#node-3d)" />
      <text x={x} y={y + 4} textAnchor="middle" fill="#ffe4e6" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">{id}</text>
      {label && !labelAbove && <text x={x + 22} y={y + 4} fill="#fda4af" fontSize="11" fontFamily="Inter" fontWeight="500">{label}</text>}
      {label && labelAbove && <text x={x} y={y - 20} textAnchor="middle" fill="#fda4af" fontSize="11" fontFamily="Inter" fontWeight="500">{label}</text>}
    </g>
  );
}

// Compute the intersection of a line from `from` to `to` with the rectangle of `boxNode`.
// Simpler variant: pick the side of source and dest that is closest, then take midpoint of that side.
function edgePoint(rect, targetCx, targetCy) {
  // Determine which side of the rect the target lies relative to. Pick that side midpoint.
  const dx = targetCx - rect.cx;
  const dy = targetCy - rect.cy;
  // Choose horizontal vs vertical side based on angle
  if (Math.abs(dx) * rect.h >= Math.abs(dy) * rect.w) {
    // horizontal side
    return dx >= 0 ? rect.right : rect.left;
  } else {
    return dy >= 0 ? rect.bot : rect.top;
  }
}

// Determine if two boxes are "aligned" (mostly horizontal or vertical relationship)
// so a straight arrow will look clean. If not, use orthogonal L-path.
function isAligned(from, to) {
  const dx = Math.abs(to.cx - from.cx);
  const dy = Math.abs(to.cy - from.cy);
  const rowOverlap = Math.min(from.y + from.h, to.y + to.h) - Math.max(from.y, to.y);
  const colOverlap = Math.min(from.x + from.w, to.x + to.w) - Math.max(from.x, to.x);
  // Consider aligned when strong vertical or horizontal dominance AND some overlap on the other axis
  if (dx > dy * 2 && rowOverlap > 4) return 'horizontal';
  if (dy > dx * 2 && colOverlap > 4) return 'vertical';
  return null;
}

// Build an orthogonal (right-angle) path between two boxes.
// Exits from source's right/left/top/bottom based on relative geometry, uses one bend.
function orthoPath(from, to) {
  const dx = to.cx - from.cx;
  const dy = to.cy - from.cy;
  const preferHorizontal = Math.abs(dx) >= Math.abs(dy);
  let s, e, mid;
  if (preferHorizontal) {
    s = dx > 0 ? from.right : from.left;
    e = dx > 0 ? to.left : to.right;
    // 3-segment path: horizontal → vertical → horizontal, bending at midX
    mid = (s.x + e.x) / 2;
    return { d: `M ${s.x} ${s.y} L ${mid} ${s.y} L ${mid} ${e.y} L ${e.x} ${e.y}`, endPoint: e };
  } else {
    s = dy > 0 ? from.bot : from.top;
    e = dy > 0 ? to.top : to.bot;
    mid = (s.y + e.y) / 2;
    return { d: `M ${s.x} ${s.y} L ${s.x} ${mid} L ${e.x} ${mid} L ${e.x} ${e.y}`, endPoint: e };
  }
}

// Connect two boxes with the best routing:
// - Aligned nodes (same row or same column): straight edge-to-edge line
// - Otherwise: orthogonal right-angle path
export function Connect({ from, to, tone = 'emerald', dashed = false, animated = false, label, force }) {
  const align = force === 'straight' ? 'horizontal' : (force === 'ortho' ? null : isAligned(from, to));
  if (align) {
    const a = edgePoint(from, to.cx, to.cy);
    const b = edgePoint(to, from.cx, from.cy);
    return <Arrow x1={a.x} y1={a.y} x2={b.x} y2={b.y} tone={tone} dashed={dashed} animated={animated} label={label} />;
  }
  return <OrthoArrow from={from} to={to} tone={tone} dashed={dashed} animated={animated} label={label} />;
}

export function OrthoArrow({ from, to, tone = 'emerald', dashed = false, animated = false, label }) {
  const { d, endPoint } = orthoPath(from, to);
  const markers = { emerald: 'url(#arrow-emerald)', rose: 'url(#arrow-rose)', sky: 'url(#arrow-sky)', amber: 'url(#arrow-amber)' };
  const strokes = { emerald: '#10b981', rose: '#f43f5e', sky: '#38bdf8', amber: '#fbbf24' };
  const cls = animated ? 'flow-dash' : '';
  return (
    <g>
      <path
        d={d}
        fill="none"
        stroke={strokes[tone]}
        strokeOpacity={0.85}
        strokeWidth="1.6"
        strokeLinejoin="round"
        markerEnd={markers[tone]}
        strokeDasharray={dashed && !animated ? '4 3' : ''}
        className={cls}
      />
      {label && <text x={endPoint.x - 8} y={endPoint.y - 8} textAnchor="end" className="svg-text-muted" fontSize="10" fontFamily="JetBrains Mono">{label}</text>}
    </g>
  );
}

export function Arrow({ x1, y1, x2, y2, tone = 'emerald', dashed = false, animated = false, label }) {
  x1 = +x1; y1 = +y1; x2 = +x2; y2 = +y2;
  const markers = { emerald: 'url(#arrow-emerald)', rose: 'url(#arrow-rose)', sky: 'url(#arrow-sky)', amber: 'url(#arrow-amber)' };
  const strokes = { emerald: '#10b981', rose: '#f43f5e', sky: '#38bdf8', amber: '#fbbf24' };
  const cls = animated ? 'flow-dash' : '';
  return (
    <g>
      <line
        x1={x1} y1={y1} x2={x2} y2={y2}
        stroke={strokes[tone]} strokeOpacity={0.85} strokeWidth="1.6"
        markerEnd={markers[tone]}
        strokeDasharray={dashed && !animated ? '4 3' : ''}
        className={cls}
      />
      {label && <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 6} textAnchor="middle" className="svg-text-muted" fontSize="10" fontFamily="JetBrains Mono">{label}</text>}
    </g>
  );
}

export function LayerBand({ x, y, w, h, label, tone = 'slate' }) {
  x = +x; y = +y; w = +w; h = +h;
  const fills = { slate: 'rgba(148,163,184,0.05)', emerald: 'rgba(16,185,129,0.06)', rose: 'rgba(244,63,94,0.06)', sky: 'rgba(56,189,248,0.06)', amber: 'rgba(251,191,36,0.06)', violet: 'rgba(167,139,250,0.06)' };
  const strokes = { slate: 'rgba(148,163,184,0.25)', emerald: 'rgba(16,185,129,0.35)', rose: 'rgba(244,63,94,0.30)', sky: 'rgba(56,189,248,0.30)', amber: 'rgba(251,191,36,0.30)', violet: 'rgba(167,139,250,0.30)' };
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill={fills[tone]} stroke={strokes[tone]} strokeDasharray="4 3" strokeWidth="1" />
      {label && <text x={x + 10} y={y + 16} className="svg-text-muted" fontSize="10" fontFamily="JetBrains Mono" letterSpacing="1">{label.toUpperCase()}</text>}
    </g>
  );
}
