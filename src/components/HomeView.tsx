import { useState } from 'react';
import { ArrowRight, BookOpen, Moon, Search, Sun, PlayCircle, Award } from 'lucide-react';
import {
  FEATURED_MATERIALS,
  getModuleReadingMinutes,
  LEARNING_MODULES,
  TOTAL_CHAPTERS,
} from '../data/curriculum';
import { HERO_IMAGE_URL } from '../lib/moduleStyles';
import { useLearning } from '../context/LearningContext';
import { ModuleCoverArt } from './ModuleCoverArt';
import type { AppView } from './TopNav';

export function HomeView({
  onNavigate,
  onOpenSearch,
}: {
  onNavigate: (view: AppView) => void;
  onOpenSearch: (initialQuery?: string) => void;
}) {
  const {
    user,
    profile,
    theme,
    toggleTheme,
    completedChapterCount,
    completedModuleCount,
    overallProgressPercent,
    getModuleProgress,
  } = useLearning();
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const resumeModuleId = profile?.lastModuleId || LEARNING_MODULES[0].id;
  const resumeChapterId =
    profile?.lastChapterId || LEARNING_MODULES[0].chapters[0].id;

  return (
    <main className="mx-auto max-w-[1200px] px-4 sm:px-6 pb-20">
      {/* Hero Section */}
      <section className="pt-8 sm:pt-12 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-mono text-[#2563EB] dark:text-blue-400 mb-3">
              Diploma Learning Portal · English & Bahasa Melayu Support
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.95rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.12] [text-wrap:balance]">
              Explore the World of Digital Marketing
            </h1>
            <p className="mt-4 text-base sm:text-[1.0625rem] text-slate-600 dark:text-slate-300 leading-relaxed max-w-[60ch]">
              Learn how businesses use digital platforms, creative content, websites and data to attract customers and grow their brands.
            </p>

            {/* Primary controls & quick search */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    name: 'module',
                    moduleId: resumeModuleId,
                    chapterId: resumeChapterId,
                  })
                }
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#6D28D9] hover:opacity-95 text-white px-5 py-3 text-sm font-semibold transition-opacity cursor-pointer whitespace-nowrap"
              >
                <PlayCircle className="h-4 w-4" />
                {profile?.lastModuleId ? 'Resume Learning' : 'Start Module 1'}
              </button>
              <button
                type="button"
                onClick={() => onOpenSearch('')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-[#2A3B5C] bg-white dark:bg-[#111C30] hover:bg-slate-50 dark:hover:bg-[#17253D] text-slate-800 dark:text-slate-100 px-4 py-3 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                <Search className="h-4 w-4 text-slate-400" />
                Search Notes
              </button>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-[#2A3B5C] bg-white dark:bg-[#111C30] hover:bg-slate-50 dark:hover:bg-[#17253D] text-slate-700 dark:text-slate-200 px-3.5 py-3 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[260px] lg:min-h-[340px] w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-[#23334F] bg-[#0F1B33]">
              {!heroImgFailed ? (
                <img
                  src={HERO_IMAGE_URL}
                  alt="Digital marketing creative workspace with analytics dashboard and camera gear"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0F1B33] to-[#2B1D55] p-6 text-white">
                  <BookOpen className="h-12 w-12 text-blue-400" />
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1220]/85 via-[#0B1220]/20 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <p className="text-xs font-mono text-blue-300">
                  7 Structured Modules · Bilingual Summaries
                </p>
                <p className="font-display font-semibold text-sm sm:text-base mt-0.5">
                  Built for independent semester study
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Learning Progress & Quick Overview Strip */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">Learning Modules</div>
            <div className="font-display font-bold text-2xl text-slate-900 dark:text-white mt-1 tabular-nums">
              {LEARNING_MODULES.length}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {TOTAL_CHAPTERS} detailed chapters
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">Chapters Completed</div>
            <div className="font-display font-bold text-2xl text-slate-900 dark:text-white mt-1 tabular-nums">
              {completedChapterCount} / {TOTAL_CHAPTERS}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {user ? 'Synced to your account' : 'Sign in to save progress'}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">Modules Mastered</div>
            <div className="font-display font-bold text-2xl text-slate-900 dark:text-white mt-1 tabular-nums">
              {completedModuleCount} / {LEARNING_MODULES.length}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Complete chapters to earn
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-4">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Overall Progress</span>
              <span className="font-mono tabular-nums text-[#2563EB] dark:text-blue-400 font-semibold">
                {overallProgressPercent}%
              </span>
            </div>
            <div className="mt-3 h-2.5 w-full rounded-full bg-slate-100 dark:bg-[#1A2742] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#7C3AED] transition-all duration-300"
                style={{ width: `${overallProgressPercent}%` }}
              />
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'dashboard' })}
              className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-[#2563EB] dark:text-blue-400 hover:underline cursor-pointer"
            >
              Open Student Dashboard <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </section>

      {/* Welcome Note & Intro to Digital Marketing */}
      <section className="py-8 border-t border-slate-200/80 dark:border-[#1E2B45]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white leading-snug [text-wrap:balance]">
              Welcome, Diploma Students
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Designed to replace dry textbook walls with clear reading notes, real brand scenarios, visual diagrams, and bilingual Malay quick summaries.
            </p>
          </div>
          <div className="md:col-span-7 space-y-3 text-sm sm:text-[0.95rem] text-slate-700 dark:text-slate-300 leading-relaxed">
            <p>
              <strong className="text-slate-900 dark:text-white">What is Digital Marketing?</strong>{' '}
              Digital marketing is how organizations promote products, services, and ideas through internet-connected channels—social media, websites, search engines, content, email, and analytics platforms—to reach the right customers at the right moment and measure exact results.
            </p>
            <p>
              Work through the seven modules in order or jump directly to the topic your lecturer is covering this week. Every module closes with graded Multiple-Choice and True/False practice quizzes, and the Final Revision Quiz brings all seven subjects together.
            </p>
          </div>
        </div>
      </section>

      {/* Seven Learning Topic Cards */}
      <section id="modules-section" className="py-10 border-t border-slate-200/80 dark:border-[#1E2B45]">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Seven Core Learning Modules
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Comprehensive notes, bilingual English–Malay summary boxes, visual examples, case studies, and quizzes.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'final-quiz' })}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-[#2A3B5C] px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-[#17253D] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Award className="h-4 w-4 text-violet-500" />
            Take Final 7-Module Quiz
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LEARNING_MODULES.map((mod) => {
            const mp = getModuleProgress(mod.id);
            const mins = getModuleReadingMinutes(mod);
            return (
              <article
                key={mod.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <ModuleCoverArt module={mod} className="w-full h-44" />
                <div className="flex flex-1 flex-col p-5">
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                    Module {mod.number} · {mod.chapters.length} chapters · {mins} min
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mt-1.5">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                    {mod.description}
                  </p>

                  <div className="mt-4 pt-4 border-t border-slate-100 dark:border-[#1D2B44]">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="text-slate-500 dark:text-slate-400">Progress</span>
                      <span className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
                        {mp.done}/{mp.total} · {mp.percent}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-[#1A2742] overflow-hidden mb-4">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${mod.accent.barClass}`}
                        style={{ width: `${mp.percent}%` }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate({ name: 'module', moduleId: mod.id })}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F1B33] dark:bg-[#1A2946] hover:bg-[#2563EB] dark:hover:bg-[#2563EB] text-white px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
                    >
                      {mp.done > 0 && mp.done < mp.total
                        ? 'Continue Module'
                        : mp.done === mp.total && mp.total > 0
                        ? 'Review Module'
                        : 'Open Module'}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Featured Learning Materials & Recently Updated */}
      <section className="py-10 border-t border-slate-200/80 dark:border-[#1E2B45]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-5">
              Featured Learning Materials
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FEATURED_MATERIALS.map((item) => (
                <button
                  key={`${item.moduleId}-${item.chapterId}`}
                  type="button"
                  onClick={() =>
                    onNavigate({
                      name: 'module',
                      moduleId: item.moduleId,
                      chapterId: item.chapterId,
                    })
                  }
                  className="text-left rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-5 hover:border-[#2563EB]/60 dark:hover:border-blue-400/50 transition-colors cursor-pointer flex flex-col"
                >
                  <span className="text-xs font-mono text-[#2563EB] dark:text-blue-400">
                    {item.moduleLabel} · {item.readTime}
                  </span>
                  <span className="font-display font-bold text-base text-slate-900 dark:text-white mt-1.5 leading-snug">
                    {item.title}
                  </span>
                  <span className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed flex-1">
                    {item.description}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mb-5">
              Recently Updated Topics
            </h2>
            <div className="divide-y divide-slate-200 dark:divide-[#1D2B44] rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30]">
              {LEARNING_MODULES.slice(0, 5).map((mod) => (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onNavigate({ name: 'module', moduleId: mod.id })}
                  className="w-full text-left flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-[#17253D] transition-colors cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="font-medium text-sm text-slate-900 dark:text-white truncate">
                      Module {mod.number}: {mod.title}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
                      {mod.updatedLabel} · {mod.quiz.length} quiz questions
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
