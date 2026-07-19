import React, { useState, useEffect } from 'react';
import { NAV_SECTIONS } from '../data/mock';
import * as Icons from 'lucide-react';
import { X } from 'lucide-react';

export default function Sidebar({ open, onClose }) {
  const [active, setActive] = useState('foundations');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );
    NAV_SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const handleClick = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    onClose?.();
  };

  return (
    <>
      {open && (
        <div
          className="lg:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-30"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed top-14 left-0 bottom-0 w-72 border-r border-slate-800/60 bg-[#070a12]/95 backdrop-blur-xl z-40 transition-transform lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800/60 lg:hidden">
          <div className="text-xs mono text-slate-500 uppercase tracking-wider">Navigation</div>
          <button onClick={onClose}><X className="w-4 h-4" /></button>
        </div>
        <div className="px-3 py-4 overflow-y-auto h-[calc(100vh-3.5rem)]">
          <div className="px-3 py-2 text-[10px] mono text-slate-500 uppercase tracking-widest">Table of Contents</div>
          <nav className="space-y-0.5">
            {NAV_SECTIONS.map((section, i) => {
              const Icon = Icons[section.icon] || Icons.Circle;
              const isActive = active === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => handleClick(section.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm text-left transition-all group ${
                    isActive
                      ? 'bg-emerald-500/10 text-emerald-300 border-l-2 border-emerald-400'
                      : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200 border-l-2 border-transparent'
                  }`}
                >
                  <span className={`text-[9px] mono w-6 ${isActive ? 'text-emerald-400' : 'text-slate-600'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{section.label}</span>
                </button>
              );
            })}
          </nav>
          <div className="mt-8 mx-3 p-4 rounded-lg border border-emerald-500/20 bg-gradient-to-br from-emerald-500/5 to-teal-500/5">
            <div className="text-[10px] mono text-emerald-400 uppercase tracking-wider mb-2">Updated</div>
            <div className="text-xs text-slate-300">Last synced with real-world incidents through July 2026</div>
          </div>
        </div>
      </aside>
    </>
  );
}
