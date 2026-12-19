import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Languages,
  List,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { getModuleById, LEARNING_MODULES } from '../data/curriculum';
import { useLearning } from '../context/LearningContext';
import { ModuleCoverArt } from './ModuleCoverArt';
import { VisualDiagramRenderer } from './visuals/VisualDiagramRenderer';
import { QuizEngine } from './QuizEngine';
import type { AppView } from './TopNav';

type ReaderTab = 'chapter' | 'cases' | 'glossary' | 'quiz';

export function ModuleReaderView({
  moduleId,
  initialChapterId,
  onNavigate,
}: {
  moduleId: string;
  initialChapterId?: string;
  onNavigate: (view: AppView) => void;
}) {
  const mod = getModuleById(moduleId) || LEARNING_MODULES[0];
  const {
    theme,
    toggleTheme,
    completedKeySet,
    bookmarkKeySet,
    toggleChapterComplete,
    toggleBookmark,
    trackChapterVisit,
    getModuleProgress,
  } = useLearning();

  const [tab, setTab] = useState<ReaderTab>('chapter');
  const [activeChapterId, setActiveChapterId] = useState<string>(
    initialChapterId && mod.chapters.some((c) => c.id === initialChapterId)
      ? initialChapterId
      : mod.chapters[0].id
  );
  const [tocOpen, setTocOpen] = useState(false);
  const [moduleFilter, setModuleFilter] = useState('');

  useEffect(() => {
    const valid =
      initialChapterId && mod.chapters.some((c) => c.id === initialChapterId)
        ? initialChapterId
        : mod.chapters[0].id;
    setActiveChapterId(valid);
    setTab('chapter');
  }, [mod.id, initialChapterId, mod.chapters]);

  const activeChapterIndex = Math.max(
    0,
    mod.chapters.findIndex((c) => c.id === activeChapterId)
  );
  const chapter = mod.chapters[activeChapterIndex];

  useEffect(() => {
    if (tab === 'chapter' && chapter) {
      trackChapterVisit(mod.id, chapter.id, mod.shortTitle, chapter.title);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mod.id, chapter?.id, tab]);

  const filteredChapters = useMemo(() => {
    const q = moduleFilter.trim().toLowerCase();
    if (!q) return mod.chapters;
    return mod.chapters.filter((ch) =>
      `${ch.title} ${ch.summary} ${ch.bilingualSummary.summaryMs}`.toLowerCase().includes(q)
    );
  }, [mod.chapters, moduleFilter]);

  const modProgress = getModuleProgress(mod.id);
  const chapterKey = `${mod.id}__${chapter.id}`;
  const isCompleted = completedKeySet.has(chapterKey);
  const isBookmarked = bookmarkKeySet.has(chapterKey);

  const prevChapter = activeChapterIndex > 0 ? mod.chapters[activeChapterIndex - 1] : null;
  const nextChapter =
    activeChapterIndex < mod.chapters.length - 1
      ? mod.chapters[activeChapterIndex + 1]
      : null;

  const modIdx = LEARNING_MODULES.findIndex((m) => m.id === mod.id);
  const nextModule =
    modIdx >= 0 && modIdx < LEARNING_MODULES.length - 1
      ? LEARNING_MODULES[modIdx + 1]
      : null;

  const goChapter = (cid: string) => {
    setActiveChapterId(cid);
    setTab('chapter');
    setTocOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="mx-auto max-w-[1260px] px-4 sm:px-6 py-6 sm:py-8">
      {/* Reader Sub-Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'home' })}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setTocOpen(true)}
            className="lg:hidden inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-[#2A3B5C] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <List className="h-3.5 w-3.5" /> Chapters
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-[#2A3B5C] px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#17253D] cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
        </div>
      </div>

      {/* Two-Column Reading Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Table of Contents Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 sticky top-20 rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-4 space-y-4">
          <div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              Module {mod.number} of 7
            </div>
            <h2 className="font-display font-bold text-base text-slate-900 dark:text-white mt-0.5 leading-snug">
              {mod.title}
            </h2>
            <div className="mt-3">
              <div className="flex justify-between text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400 mb-1">
                <span>Progress</span>
                <span>
                  {modProgress.done}/{modProgress.total} ({modProgress.percent}%)
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-[#1A2742] overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${mod.accent.barClass}`}
                  style={{ width: `${modProgress.percent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Search inside module */}
          <div className="relative">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
              placeholder="Filter chapters..."
              className="w-full rounded-lg border border-slate-200 dark:border-[#23334F] bg-slate-50 dark:bg-[#0B1220] pl-8 pr-3 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB]"
            />
          </div>

          <nav aria-label="Module chapters" className="space-y-1 max-h-[55vh] overflow-y-auto pr-1">
            {filteredChapters.map((ch) => {
              const done = completedKeySet.has(`${mod.id}__${ch.id}`);
              const active = tab === 'chapter' && ch.id === chapter.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => goChapter(ch.id)}
                  className={`w-full text-left flex items-start gap-2.5 rounded-lg px-2.5 py-2 text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2563EB]/12 text-[#2563EB] dark:text-blue-300 font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#17253D]'
                  }`}
                >
                  <span className="mt-0.5 shrink-0 font-mono text-[11px]">
                    {done ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      `${mod.number}.${ch.number}`
                    )}
                  </span>
                  <span className="leading-snug">{ch.shortTitle}</span>
                </button>
              );
            })}
            {filteredChapters.length === 0 && (
              <p className="text-xs text-slate-500 px-2 py-3">No matching chapters.</p>
            )}
          </nav>

          <div className="pt-3 border-t border-slate-200 dark:border-[#1D2B44] space-y-1">
            {[
              { id: 'cases' as const, label: 'Case Studies' },
              { id: 'glossary' as const, label: `Glossary (${mod.glossary.length})` },
              { id: 'quiz' as const, label: `Module Quiz (${mod.quiz.length} Qs)` },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full text-left flex items-center justify-between rounded-lg px-2.5 py-2 text-xs transition-colors cursor-pointer ${
                  tab === item.id
                    ? 'bg-[#2563EB]/12 text-[#2563EB] dark:text-blue-300 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#17253D]'
                }`}
              >
                <span>{item.label}</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>
        </aside>

        {/* Mobile TOC Drawer */}
        {tocOpen && (
          <div
            className="fixed inset-0 z-50 bg-slate-950/60 lg:hidden flex"
            onClick={() => setTocOpen(false)}
          >
            <div
              className="w-80 max-w-[85vw] h-full bg-white dark:bg-[#111C30] p-5 overflow-y-auto space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                  {mod.shortTitle} Chapters
                </h3>
                <button
                  type="button"
                  onClick={() => setTocOpen(false)}
                  aria-label="Close chapters drawer"
                  className="p-1 text-slate-400 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="space-y-1">
                {mod.chapters.map((ch) => {
                  const done = completedKeySet.has(`${mod.id}__${ch.id}`);
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => goChapter(ch.id)}
                      className={`w-full text-left flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm cursor-pointer ${
                        tab === 'chapter' && ch.id === chapter.id
                          ? 'bg-[#2563EB]/15 text-[#2563EB] dark:text-blue-300 font-semibold'
                          : 'text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {done && <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />}
                      <span className="truncate">
                        {mod.number}.{ch.number} {ch.shortTitle}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="pt-3 border-t border-slate-200 dark:border-[#1D2B44] space-y-1">
                {[
                  { id: 'cases' as const, label: 'Case Studies' },
                  { id: 'glossary' as const, label: 'Glossary of Terms' },
                  { id: 'quiz' as const, label: 'Module Quiz' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setTab(item.id);
                      setTocOpen(false);
                    }}
                    className="block w-full text-left rounded-lg px-3 py-2 text-sm text-slate-700 dark:text-slate-200 cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Main Reading Column */}
        <article className="lg:col-span-9 min-w-0">
          {/* Module Banner */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] mb-6">
            <ModuleCoverArt module={mod} className="w-full h-44 sm:h-52" />
            <div className="p-5 sm:p-6">
              <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                Module {mod.number} · {mod.updatedLabel} · {mod.chapters.length} Chapters
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
                {mod.title}
              </h1>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed max-w-[68ch]">
                {mod.subtitle}
              </p>

              {/* Section Tabs */}
              <div className="mt-5 flex flex-wrap gap-1 rounded-xl bg-slate-100 dark:bg-[#0B1220] p-1 w-fit">
                {[
                  { id: 'chapter' as const, label: 'Reading Notes' },
                  { id: 'cases' as const, label: 'Case Studies' },
                  { id: 'glossary' as const, label: 'Glossary' },
                  { id: 'quiz' as const, label: 'Module Quiz' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      tab === t.id
                        ? 'bg-white dark:bg-[#2563EB] text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Reading Notes View */}
          {tab === 'chapter' && (
            <div className="rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-6 sm:p-8 space-y-8">
              {/* Chapter header + actions */}
              <header className="border-b border-slate-200 dark:border-[#1D2B44] pb-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <span className="text-xs font-mono text-[#2563EB] dark:text-blue-400">
                    Chapter {mod.number}.{chapter.number} · {chapter.estimatedMinutes} min read
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        toggleBookmark(mod.id, chapter.id, mod.shortTitle, chapter.title)
                      }
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        isBookmarked
                          ? 'border-amber-400/60 bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300'
                          : 'border-slate-300 dark:border-[#2A3B5C] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#17253D]'
                      }`}
                    >
                      <Bookmark
                        className={`h-3.5 w-3.5 ${isBookmarked ? 'fill-current' : ''}`}
                      />
                      {isBookmarked ? 'Bookmarked' : 'Bookmark'}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleChapterComplete(mod.id, chapter.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        isCompleted
                          ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                          : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {isCompleted ? 'Completed' : 'Mark Complete'}
                    </button>
                  </div>
                </div>
                <h2 className="font-display text-2xl sm:text-[1.75rem] font-bold text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
                  {chapter.title}
                </h2>
                <p className="mt-2.5 text-[0.95rem] text-slate-600 dark:text-slate-300 leading-relaxed max-w-[68ch]">
                  {chapter.summary}
                </p>
              </header>

              {/* Show Module Objectives on Chapter 1 */}
              {activeChapterIndex === 0 && (
                <section className="rounded-xl border border-slate-200 dark:border-[#1D2B44] bg-slate-50/70 dark:bg-[#0B1220] p-5 space-y-3">
                  <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <BookOpen className="h-4 w-4 text-[#2563EB]" />
                    Module Introduction & Learning Objectives
                  </h3>
                  {mod.introduction.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-[68ch]"
                    >
                      {p}
                    </p>
                  ))}
                  <ul className="space-y-1.5 pt-2 text-sm text-slate-700 dark:text-slate-300">
                    {mod.learningObjectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Core Chapter Sections */}
              {chapter.sections.map((section) => (
                <section key={section.heading} className="space-y-4">
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {section.heading}
                  </h3>
                  {section.paragraphs.map((para, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[0.98rem] text-slate-700 dark:text-slate-300 leading-[1.7] max-w-[70ch]"
                    >
                      {para}
                    </p>
                  ))}

                  {section.bulletPoints && (
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                      {section.bulletPoints.map((bp) => (
                        <li
                          key={bp.label}
                          className="rounded-xl border border-slate-200 dark:border-[#1D2B44] bg-slate-50/70 dark:bg-[#0E172A] p-4"
                        >
                          <div className="font-display font-semibold text-sm text-slate-900 dark:text-white">
                            {bp.label}
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                            {bp.detail}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.steps && (
                    <ol className="space-y-2.5 pt-1">
                      {section.steps.map((s) => (
                        <li
                          key={s.step}
                          className="rounded-xl border border-slate-200 dark:border-[#1D2B44] bg-slate-50/70 dark:bg-[#0E172A] p-4 text-sm"
                        >
                          <span className="font-display font-bold text-slate-900 dark:text-white">
                            {s.step}:{' '}
                          </span>
                          <span className="text-slate-700 dark:text-slate-300">{s.detail}</span>
                        </li>
                      ))}
                    </ol>
                  )}

                  {section.callout && (
                    <div
                      className={`rounded-xl border p-4 text-sm leading-relaxed ${
                        section.callout.tone === 'warning'
                          ? 'border-amber-300/60 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-500/10 text-amber-950 dark:text-amber-100'
                          : 'border-blue-200 dark:border-blue-500/30 bg-blue-50/60 dark:bg-blue-500/10 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <div className="font-display font-bold text-xs uppercase tracking-wider mb-1 opacity-80">
                        {section.callout.title}
                      </div>
                      <p>{section.callout.body}</p>
                    </div>
                  )}

                  {section.visualId && (
                    <VisualDiagramRenderer
                      id={section.visualId}
                      caption={section.visualCaption}
                    />
                  )}
                </section>
              ))}

              {/* Real-world example */}
              {chapter.realWorldExample && (
                <section className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-slate-50 dark:bg-[#0E172A] p-5 space-y-2">
                  <div className="text-xs font-mono text-[#2563EB] dark:text-blue-400">
                    Real-World Business Example
                  </div>
                  <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">
                    {chapter.realWorldExample.brand}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    <strong>Context:</strong> {chapter.realWorldExample.context}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    <strong>Strategy:</strong> {chapter.realWorldExample.strategy}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    <strong>Outcome:</strong> {chapter.realWorldExample.outcome}
                  </p>
                </section>
              )}

              {/* Advantages & Disadvantages */}
              {chapter.prosCons && (
                <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-emerald-300/40 dark:border-emerald-500/25 bg-emerald-50/40 dark:bg-emerald-500/5 p-5">
                    <h4 className="font-display font-bold text-sm text-emerald-800 dark:text-emerald-300 mb-2.5">
                      Advantages
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {chapter.prosCons.advantages.map((a) => (
                        <li key={a}>• {a}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border border-amber-300/40 dark:border-amber-500/25 bg-amber-50/40 dark:bg-amber-500/5 p-5">
                    <h4 className="font-display font-bold text-sm text-amber-800 dark:text-amber-300 mb-2.5">
                      Disadvantages & Challenges
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {chapter.prosCons.disadvantages.map((d) => (
                        <li key={d}>• {d}</li>
                      ))}
                    </ul>
                  </div>
                </section>
              )}

              {/* Common Mistakes */}
              {chapter.commonMistakes && (
                <section className="rounded-xl border border-rose-300/40 dark:border-rose-500/25 bg-rose-50/40 dark:bg-rose-500/5 p-5">
                  <h4 className="font-display font-bold text-sm text-rose-800 dark:text-rose-300 mb-2.5">
                    Common Mistakes to Avoid
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {chapter.commonMistakes.map((m) => (
                      <li key={m}>• {m}</li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Confirmed Bilingual Summary Box (English + Bahasa Melayu) */}
              <section className="rounded-2xl border border-violet-300/50 dark:border-violet-500/35 bg-violet-50/60 dark:bg-violet-500/10 p-5 sm:p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-semibold text-violet-700 dark:text-violet-300">
                  <Languages className="h-4 w-4" />
                  <span>
                    {chapter.bilingualSummary.titleEn} / {chapter.bilingualSummary.titleMs}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="rounded-xl bg-white/80 dark:bg-[#0B1220]/70 border border-slate-200/80 dark:border-[#23334F] p-4">
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-1">
                      English
                    </div>
                    <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                      {chapter.bilingualSummary.summaryEn}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/80 dark:bg-[#0B1220]/70 border border-slate-200/80 dark:border-[#23334F] p-4">
                    <div className="text-[11px] font-mono text-violet-600 dark:text-violet-400 mb-1">
                      Bahasa Melayu
                    </div>
                    <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                      {chapter.bilingualSummary.summaryMs}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
                  {chapter.bilingualSummary.terms.map((t) => (
                    <div
                      key={t.term}
                      className="rounded-lg bg-white/75 dark:bg-[#0B1220]/60 border border-slate-200/70 dark:border-[#23334F] p-3 text-xs"
                    >
                      <div className="font-semibold text-slate-900 dark:text-white">{t.term}</div>
                      <div className="font-mono text-violet-700 dark:text-violet-300 mt-0.5">
                        BM: {t.malay}
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        {t.explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Key Takeaways */}
              <section className="pt-2 border-t border-slate-200 dark:border-[#1D2B44]">
                <h4 className="font-display font-bold text-base text-slate-900 dark:text-white mb-3">
                  Key Takeaways
                </h4>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                  {chapter.keyTakeaways.map((kt) => (
                    <li key={kt} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#2563EB] dark:text-blue-400 mt-1 shrink-0" />
                      <span>{kt}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Previous / Next Chapter Navigation */}
              <footer className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200 dark:border-[#1D2B44]">
                {prevChapter ? (
                  <button
                    type="button"
                    onClick={() => goChapter(prevChapter.id)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-[#2A3B5C] px-4 py-2.5 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-[#17253D] cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span className="truncate max-w-[200px]">{prevChapter.shortTitle}</span>
                  </button>
                ) : (
                  <div />
                )}

                {nextChapter ? (
                  <button
                    type="button"
                    onClick={() => goChapter(nextChapter.id)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
                  >
                    <span>Next: {nextChapter.shortTitle}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setTab('quiz');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white px-5 py-2.5 text-sm font-semibold cursor-pointer"
                  >
                    <span>Take Module Quiz</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </footer>
            </div>
          )}

          {/* Case Studies Tab */}
          {tab === 'cases' && (
            <div className="space-y-5">
              {mod.caseStudies.map((cs) => (
                <div
                  key={cs.title}
                  className="rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-6 sm:p-8 space-y-4"
                >
                  <div className="text-xs font-mono text-[#2563EB] dark:text-blue-400">
                    Business Case Study · {cs.industry}
                  </div>
                  <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {cs.title}
                  </h2>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong>Scenario:</strong> {cs.scenario}
                  </p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong>Challenge:</strong> {cs.challenge}
                  </p>
                  <div>
                    <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mb-2">
                      Strategy Executed
                    </h4>
                    <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                      {cs.strategy.map((st) => (
                        <li key={st}>• {st}</li>
                      ))}
                    </ul>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong>Outcome:</strong> {cs.outcome}
                  </p>
                  <div className="rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-[#1D2B44] p-4 text-sm text-slate-800 dark:text-slate-200">
                    <strong>Key Student Lesson:</strong> {cs.lesson}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Glossary Tab */}
          {tab === 'glossary' && (
            <div className="rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-1">
                Glossary of Terms
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                Key terminology for {mod.title} with Bahasa Melayu translations and quick examples.
              </p>
              <div className="divide-y divide-slate-200 dark:divide-[#1D2B44]">
                {mod.glossary.map((g) => (
                  <div key={g.term} className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6">
                    <div className="md:col-span-4">
                      <div className="font-display font-bold text-sm text-slate-900 dark:text-white">
                        {g.term}
                      </div>
                      <div className="text-xs font-mono text-violet-600 dark:text-violet-400 mt-0.5">
                        BM: {g.malayTerm}
                      </div>
                    </div>
                    <div className="md:col-span-8 text-sm text-slate-700 dark:text-slate-300 space-y-1">
                      <p>{g.definition}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Example: {g.example}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quiz Tab */}
          {tab === 'quiz' && (
            <div className="rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-6 sm:p-8">
              <QuizEngine
                quizScope={mod.scope}
                quizTitle={`Module ${mod.number} Quiz: ${mod.shortTitle}`}
                subtitle="Test your understanding with graded Multiple-Choice and True/False questions."
                questions={mod.quiz}
                onAfterComplete={
                  nextModule
                    ? () => onNavigate({ name: 'module', moduleId: nextModule.id })
                    : () => onNavigate({ name: 'final-quiz' })
                }
              />
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
