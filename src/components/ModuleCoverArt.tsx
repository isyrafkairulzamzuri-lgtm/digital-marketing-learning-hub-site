import { useState } from 'react';
import { BarChart3, Compass, Layers, LayoutGrid, Megaphone, Search, Share2 } from 'lucide-react';
import type { LearningModule } from '../types/curriculum';

const FALLBACK_ICONS: Record<number, typeof Share2> = {
  1: Share2,
  2: Layers,
  3: Compass,
  4: LayoutGrid,
  5: Search,
  6: BarChart3,
  7: Megaphone,
};

export function ModuleCoverArt({
  module,
  className = 'w-full h-44',
}: {
  module: LearningModule;
  className?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  if (module.coverSvgType === 'analytics') {
    return (
      <div
        className={`relative overflow-hidden bg-[#0E172A] ${className} flex items-center justify-center p-5`}
      >
        <div className="w-full max-w-[300px] rounded-xl border border-indigo-400/25 bg-[#131F38] p-4 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-mono text-indigo-300">Sample GA4 View</span>
            <span className="text-[10px] font-mono text-slate-400 tabular-nums">7 Days</span>
          </div>
          <div className="grid grid-cols-3 gap-2 mb-3">
            {[
              { label: 'Users', val: '4.2k' },
              { label: 'Engaged', val: '68%' },
              { label: 'Conv.', val: '3.4%' },
            ].map((item) => (
              <div key={item.label} className="rounded-lg bg-[#0B1220] border border-slate-700/60 p-2">
                <div className="text-[9px] text-slate-400">{item.label}</div>
                <div className="text-xs font-mono font-semibold text-white tabular-nums mt-0.5">
                  {item.val}
                </div>
              </div>
            ))}
          </div>
          <svg viewBox="0 0 240 60" className="w-full h-14 overflow-visible" aria-hidden="true">
            <defs>
              <linearGradient id="mod6Fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366F1" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#6366F1" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <line x1="0" y1="54" x2="240" y2="54" stroke="#334155" strokeWidth="1" />
            <path
              d="M0 44 L38 38 L78 40 L118 22 L158 26 L198 12 L240 16 L240 54 L0 54 Z"
              fill="url(#mod6Fill)"
            />
            <path
              d="M0 44 L38 38 L78 40 L118 22 L158 26 L198 12 L240 16"
              fill="none"
              stroke="#818CF8"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {[
              [118, 22],
              [198, 12],
            ].map(([cx, cy]) => (
              <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="3.5" fill="#C7D2FE" />
            ))}
          </svg>
        </div>
      </div>
    );
  }

  if (module.coverSvgType === 'webdesign') {
    return (
      <div
        className={`relative overflow-hidden bg-[#0F1729] ${className} flex items-center justify-center p-5`}
      >
        <div className="relative flex items-end gap-3 w-full max-w-[310px] justify-center">
          {/* Desktop wireframe */}
          <div className="w-[215px] rounded-xl border border-amber-400/25 bg-[#152038] p-3 shadow-lg">
            <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-slate-700/70">
              <div className="h-2 w-12 rounded bg-amber-400/70" />
              <div className="flex gap-1.5">
                <div className="h-1.5 w-6 rounded bg-slate-600" />
                <div className="h-1.5 w-6 rounded bg-slate-600" />
                <div className="h-1.5 w-6 rounded bg-slate-600" />
              </div>
            </div>
            <div className="grid grid-cols-5 gap-2 mb-2.5">
              <div className="col-span-3 space-y-1.5">
                <div className="h-2.5 w-full rounded bg-slate-200/80" />
                <div className="h-2.5 w-3/4 rounded bg-slate-400/50" />
                <div className="h-5 w-16 rounded bg-amber-500/85 mt-2" />
              </div>
              <div className="col-span-2 rounded-lg bg-[#0B1220] border border-slate-700/70 h-16" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="h-7 rounded bg-slate-700/50" />
              <div className="h-7 rounded bg-slate-700/50" />
              <div className="h-7 rounded bg-slate-700/50" />
            </div>
          </div>
          {/* Mobile wireframe */}
          <div className="w-[74px] rounded-xl border border-amber-300/35 bg-[#192642] p-2 shadow-xl">
            <div className="h-1 w-6 mx-auto rounded bg-slate-500 mb-2" />
            <div className="h-7 rounded bg-[#0B1220] border border-slate-700/70 mb-1.5" />
            <div className="h-1.5 w-full rounded bg-slate-300/70 mb-1" />
            <div className="h-1.5 w-4/5 rounded bg-slate-500/60 mb-2" />
            <div className="h-3.5 w-full rounded bg-amber-500/85 mb-1.5" />
            <div className="h-3.5 w-full rounded bg-slate-700/60" />
          </div>
        </div>
      </div>
    );
  }

  if (module.heroImage && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#0E172A] ${className}`}>
        <img
          src={module.heroImage}
          alt={`${module.title} visual illustration`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1220]/55 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>
    );
  }

  const Icon = FALLBACK_ICONS[module.number] || Share2;
  return (
    <div
      className={`relative overflow-hidden ${className} flex flex-col items-center justify-center bg-gradient-to-br from-[#0F1B33] via-[#132240] to-[#1A1E3E] text-white p-6`}
    >
      <div
        className="flex h-12 w-12 items-center justify-center rounded-xl mb-3"
        style={{ backgroundColor: `${module.accent.solid}33` }}
      >
        <Icon className="h-6 w-6" style={{ color: module.accent.dotColor }} />
      </div>
      <span className="font-display text-sm font-semibold text-slate-200 text-center">
        {module.title}
      </span>
    </div>
  );
}
