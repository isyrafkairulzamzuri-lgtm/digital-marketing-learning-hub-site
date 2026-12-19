import { useEffect, useMemo, useRef } from 'react';
import { BookOpen, Search, X, ArrowRight } from 'lucide-react';
import { searchCurriculum } from '../data/curriculum';

export function GlobalSearchModal({
  open,
  query,
  onQueryChange,
  onClose,
  onSelectResult,
}: {
  open: boolean;
  query: string;
  onQueryChange: (q: string) => void;
  onClose: () => void;
  onSelectResult: (moduleId: string, chapterId?: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => searchCurriculum(query), [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/65 backdrop-blur-sm p-4 pt-16 sm:pt-24"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search learning materials"
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-[#23334F]">
          <Search className="h-5 w-5 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search chapters, concepts, or Malay terms (e.g., ROAS, backlink, wireframe)..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {!query.trim() ? (
            <div className="px-3 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              Try searching for <span className="font-medium text-slate-800 dark:text-slate-200">TikTok</span>,{' '}
              <span className="font-medium text-slate-800 dark:text-slate-200">evergreen</span>,{' '}
              <span className="font-medium text-slate-800 dark:text-slate-200">conversion rate</span>, or{' '}
              <span className="font-medium text-slate-800 dark:text-slate-200">kesedaran jenama</span>.
            </div>
          ) : results.length === 0 ? (
            <div className="px-3 py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              No matching chapters or glossary terms found for “{query}”.
            </div>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-[#1D2B44]">
              {results.map((item, idx) => (
                <li key={`${item.moduleId}-${item.title}-${idx}`}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectResult(item.moduleId, item.chapterId);
                      onClose();
                    }}
                    className="w-full text-left flex items-start gap-3 px-3 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-[#17253D] transition-colors cursor-pointer"
                  >
                    <BookOpen className="h-4 w-4 text-[#3B82F6] mt-0.5 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        Module {item.moduleNumber} · {item.moduleTitle} ·{' '}
                        {item.type === 'glossary' ? 'Glossary Term' : 'Chapter'}
                      </div>
                      <div className="font-display font-semibold text-sm text-slate-900 dark:text-white mt-0.5">
                        {item.title}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 line-clamp-2">
                        {item.snippet}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 mt-1 shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
