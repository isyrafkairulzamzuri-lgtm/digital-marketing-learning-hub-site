import { Search, ArrowRight, CheckCircle2, XCircle, Globe, ShieldCheck } from 'lucide-react';

export function SeoCrawlingIndexing() {
  const stages = [
    { step: '01', title: 'Crawling', desc: 'Search bots follow links across websites to discover new and updated pages.' },
    { step: '02', title: 'Indexing', desc: 'Pages are analyzed (headings, text, alt tags) and stored in Google’s huge library.' },
    { step: '03', title: 'Ranking', desc: 'Algorithms order the most relevant, helpful, and trustworthy pages for each query.' },
  ];
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {stages.map((s, idx) => (
        <div key={s.step} className="relative rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              Stage {s.step}
            </span>
            {idx < 2 && <ArrowRight className="h-4 w-4 text-slate-400 hidden md:block" />}
          </div>
          <h5 className="font-display font-bold text-base text-slate-900 dark:text-white">{s.title}</h5>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">{s.desc}</p>
        </div>
      ))}
    </div>
  );
}

export function SeoSerpPreview() {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5 space-y-4">
      <div className="flex items-center gap-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#131F38] px-3.5 py-2.5 text-sm text-slate-800 dark:text-slate-200">
        <Search className="h-4 w-4 text-slate-400" />
        <span>best ergonomic study chair malaysia</span>
      </div>

      {/* Paid Ad */}
      <div className="rounded-lg border border-amber-300/40 dark:border-amber-500/25 bg-amber-50/40 dark:bg-amber-500/5 p-3.5">
        <div className="text-[11px] font-mono text-amber-700 dark:text-amber-400 mb-1">
          Sponsored · Paid Search Ad (Google Ads PPC)
        </div>
        <div className="font-medium text-sm text-blue-700 dark:text-blue-400">
          OfficeChairStore — Save 20% Today | Free Delivery Klang Valley
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
          Top position bought via bidding. Appears immediately while budget runs.
        </p>
      </div>

      {/* Organic Result */}
      <div className="rounded-lg border border-emerald-300/40 dark:border-emerald-500/25 bg-emerald-50/40 dark:bg-emerald-500/5 p-3.5">
        <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-700 dark:text-emerald-400 mb-1">
          <Globe className="h-3.5 w-3.5" /> Organic SEO Result · studyguide.example/ergonomic-chairs
        </div>
        <div className="font-medium text-sm text-blue-700 dark:text-blue-400">
          7 Best Ergonomic Study Chairs in Malaysia (2026 Tested Guide)
        </div>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
          Honest lumbar support comparison for students working long desk hours under RM500.
        </p>
      </div>
    </div>
  );
}

export function SeoKeywordResearch() {
  const rows = [
    { kw: 'chairs', vol: 'Very High', diff: 'Very Hard', intent: 'Broad / Unclear', fit: 'Avoid for beginners' },
    { kw: 'ergonomic chair meaning', vol: 'Medium', diff: 'Easy', intent: 'Informational', fit: 'Blog definition guide' },
    { kw: 'best study chair under rm400', vol: 'Medium', diff: 'Medium', intent: 'Commercial', fit: 'Comparison article' },
    { kw: 'buy ergonomic chair shah alam', vol: 'Low–Med', diff: 'Easy', intent: 'Transactional', fit: 'Local product page' },
  ];
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A]">
      <table className="w-full text-left text-xs">
        <thead>
          <tr className="border-b border-slate-200 dark:border-[#23334F] bg-slate-50 dark:bg-[#131F38] text-slate-600 dark:text-slate-300 font-semibold">
            <th className="py-3 px-4">Sample Keyword</th>
            <th className="py-3 px-4">Volume</th>
            <th className="py-3 px-4">Competition</th>
            <th className="py-3 px-4">Search Intent</th>
            <th className="py-3 px-4">Recommended Page</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-[#1D2B44]">
          {rows.map((r) => (
            <tr key={r.kw}>
              <td className="py-3 px-4 font-mono text-slate-900 dark:text-white">{r.kw}</td>
              <td className="py-3 px-4 text-slate-600 dark:text-slate-300">{r.vol}</td>
              <td className="py-3 px-4 text-slate-600 dark:text-slate-300">{r.diff}</td>
              <td className="py-3 px-4 text-emerald-700 dark:text-emerald-400 font-medium">{r.intent}</td>
              <td className="py-3 px-4 text-slate-600 dark:text-slate-400">{r.fit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SeoArticleOptimization() {
  const checklist = [
    { part: 'Clean URL Slug', val: '/blog/best-ergonomic-study-chair-malaysia' },
    { part: 'Meta Title (56 chars)', val: 'Best Ergonomic Study Chair Malaysia (Student Guide 2026)' },
    { part: 'Meta Description', val: 'Compare lumbar support, breathable mesh, and student budgets across 7 ergonomic study chairs in Malaysia.' },
    { part: 'H1 & H2 Headings', val: 'H1 matches query; H2s cover Budget Picks, Posture Tips & FAQs' },
    { part: 'Image Alt Text', val: 'Mesh ergonomic study chair beside wooden student desk' },
    { part: 'Internal Links', val: 'Links to /guides/desk-lighting and /categories/student-furniture' },
  ];
  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5 space-y-2.5">
      {checklist.map((c) => (
        <div key={c.part} className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 pb-2.5 border-b border-slate-100 dark:border-[#1D2B44] last:border-0 last:pb-0 text-xs">
          <span className="sm:col-span-4 font-semibold text-emerald-700 dark:text-emerald-400">{c.part}</span>
          <span className="sm:col-span-8 text-slate-700 dark:text-slate-300 font-mono text-[11px] sm:text-xs">{c.val}</span>
        </div>
      ))}
    </div>
  );
}

export function WebDesignGoodVsBad() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="rounded-xl border border-rose-300/40 dark:border-rose-500/30 bg-white dark:bg-[#0E172A] p-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-rose-600 dark:text-rose-400 mb-3">
          <XCircle className="h-4 w-4" /> Low-Trust Web Design
        </div>
        <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
          <li>• 14 chaotic navigation items wrapping onto 3 lines.</li>
          <li>• Auto-playing music and instant popup covering the page.</li>
          <li>• Low-contrast light gray text on bright patterned images.</li>
          <li>• Unclear pricing and missing contact information.</li>
        </ul>
      </div>
      <div className="rounded-xl border border-emerald-300/40 dark:border-emerald-500/30 bg-white dark:bg-[#0E172A] p-5">
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-3">
          <CheckCircle2 className="h-4 w-4" /> High-Trust Web Design
        </div>
        <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
          <li>• Clean 4–5 link top menu keeping focus effortlessly.</li>
          <li>• Generous whitespace, balanced headings, and readable 16px text.</li>
          <li>• High contrast (≥4.5:1) accessible in both dark and light mode.</li>
          <li>• Transparent policies, secure HTTPS, and visible support links.</li>
        </ul>
      </div>
    </div>
  );
}

export function WebDesignColorTypography() {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5">
      <div className="text-xs font-semibold text-slate-900 dark:text-white mb-3">
        60-30-10 Web Color Allocation Rule
      </div>
      <div className="flex h-11 w-full overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700/70">
        <div className="w-[60%] bg-slate-100 dark:bg-[#0B1220] flex items-center justify-center text-[11px] font-mono text-slate-700 dark:text-slate-300">
          60% Neutral Canvas
        </div>
        <div className="w-[30%] bg-slate-300 dark:bg-[#1A2742] flex items-center justify-center text-[11px] font-mono text-slate-800 dark:text-slate-200">
          30% Surfaces
        </div>
        <div className="w-[10%] bg-[#2563EB] flex items-center justify-center text-[10px] font-mono text-white font-semibold">
          10%
        </div>
      </div>
      <p className="text-xs text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">
        Keeping 90% of the viewport calm allows your primary blue/purple action buttons, active links, and key highlights to guide attention effortlessly.
      </p>
    </div>
  );
}

export function WebDesignWireframe() {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
        <div className="md:col-span-8 rounded-xl border border-dashed border-slate-400 dark:border-slate-600 p-4 space-y-3">
          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">Desktop Wireframe (12-Column Grid)</div>
          <div className="h-7 rounded bg-slate-200 dark:bg-slate-800 flex items-center px-3 justify-between text-[10px] text-slate-500 dark:text-slate-400">
            <span>Wordmark</span>
            <span>Nav · Nav · Nav · CTA</span>
          </div>
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-7 h-24 rounded bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-[11px] text-slate-600 dark:text-slate-300">
              Hero Headline + Primary Button
            </div>
            <div className="col-span-5 h-24 rounded bg-slate-100 dark:bg-slate-800/60 border border-slate-300 dark:border-slate-700 flex items-center justify-center text-[11px] text-slate-500">
              Media / Visual Slot
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['Feature 1', 'Feature 2', 'Feature 3'].map((f) => (
              <div key={f} className="h-12 rounded bg-slate-100 dark:bg-slate-800/70 flex items-center justify-center text-[10px] text-slate-500 dark:text-slate-400">
                {f}
              </div>
            ))}
          </div>
        </div>
        <div className="md:col-span-4 max-w-[190px] w-full mx-auto rounded-xl border border-dashed border-slate-400 dark:border-slate-600 p-3 space-y-2">
          <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 text-center">Mobile Stack</div>
          <div className="h-5 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-12 rounded bg-slate-200 dark:bg-slate-800" />
          <div className="h-10 rounded bg-slate-100 dark:bg-slate-800/60" />
          <div className="h-6 rounded bg-amber-500/40" />
          <div className="h-6 rounded bg-slate-100 dark:bg-slate-800/70" />
        </div>
      </div>
    </div>
  );
}

export function WebDesignEcommerceAnatomy() {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#0E172A] p-5">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
        <div className="md:col-span-5 aspect-square rounded-xl bg-gradient-to-br from-[#16223D] to-[#271C47] flex flex-col items-center justify-center text-white p-5 text-center">
          <span className="text-[11px] font-mono text-amber-300 mb-1">High-Res Multi-Angle Gallery</span>
          <span className="font-display font-bold text-base">Product Photo Frame</span>
          <span className="text-xs text-slate-300 mt-1">Packshot + lifestyle view + zoom</span>
        </div>
        <div className="md:col-span-7 space-y-3 text-xs">
          <div className="font-display font-bold text-base text-slate-900 dark:text-white">Canvas Everyday Tote Bag</div>
          <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300 font-mono tabular-nums">
            <span className="text-sm font-semibold text-slate-900 dark:text-white">RM89.00</span>
            <span>4.9/5 (Sample Reviews)</span>
            <span>In Stock</span>
          </div>
          <div className="flex gap-2">
            {['Navy', 'Stone', 'Slate'].map((sw) => (
              <span key={sw} className="rounded-md border border-slate-300 dark:border-slate-700 px-3 py-1 text-[11px] text-slate-700 dark:text-slate-300">
                {sw}
              </span>
            ))}
          </div>
          <div className="inline-block rounded-lg bg-[#2563EB] px-5 py-2.5 text-xs font-semibold text-white">
            Add to Cart
          </div>
          <div className="flex items-center gap-2 pt-2 text-[11px] text-slate-500 dark:text-slate-400">
            <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>Transparent shipping ETA, 14-day return policy & FPX/Card icons build buyer confidence.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
