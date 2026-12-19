import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { getModuleReadingMinutes, LEARNING_MODULES } from '../data/curriculum';
import { useLearning } from '../context/LearningContext';
import { ModuleCoverArt } from './ModuleCoverArt';
import type { AppView } from './TopNav';

export function ModulesDirectoryView({
  onNavigate,
}: {
  onNavigate: (view: AppView) => void;
}) {
  const { getModuleProgress } = useLearning();
  const [filter, setFilter] = useState('');

  const list = LEARNING_MODULES.filter((m) => {
    const q = filter.trim().toLowerCase();
    if (!q) return true;
    return `${m.title} ${m.subtitle} ${m.description}`.toLowerCase().includes(q);
  });

  return (
    <main className="mx-auto max-w-[1200px] px-4 sm:px-6 py-8 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-mono text-[#2563EB] dark:text-blue-400">
            Complete Diploma Syllabus · Modules 1–7
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            All Learning Modules
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Browse every topic area, track chapter completion, and jump into bilingual reading notes.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter modules..."
            className="w-full rounded-xl border border-slate-300 dark:border-[#2A3B5C] bg-white dark:bg-[#111C30] pl-9 pr-3 py-2.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((mod) => {
          const mp = getModuleProgress(mod.id);
          const mins = getModuleReadingMinutes(mod);
          return (
            <article
              key={mod.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30]"
            >
              <ModuleCoverArt module={mod} className="w-full h-44" />
              <div className="flex flex-1 flex-col p-5">
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  Module {mod.number} · {mod.chapters.length} chapters · {mins} min
                </div>
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-1.5">
                  {mod.title}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed flex-1">
                  {mod.description}
                </p>
                <div className="mt-4 pt-4 border-t border-slate-100 dark:border-[#1D2B44]">
                  <div className="flex justify-between text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 mb-1.5">
                    <span>{mp.done}/{mp.total} done</span>
                    <span>{mp.percent}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-slate-100 dark:bg-[#1A2742] overflow-hidden mb-4">
                    <div
                      className={`h-full rounded-full ${mod.accent.barClass}`}
                      style={{ width: `${mp.percent}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'module', moduleId: mod.id })}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F1B33] dark:bg-[#1A2946] hover:bg-[#2563EB] dark:hover:bg-[#2563EB] text-white px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Open Module <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {list.length === 0 && (
        <p className="text-center text-sm text-slate-500 dark:text-slate-400 py-12">
          No modules matched “{filter}”.
        </p>
      )}
    </main>
  );
}
