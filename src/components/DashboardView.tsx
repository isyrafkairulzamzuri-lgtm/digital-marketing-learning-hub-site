import { useMemo } from 'react';
import {
  Award,
  Bookmark,
  BookOpen,
  Clock,
  PlayCircle,
  ArrowRight,
  CheckCircle2,
  Trophy,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { getModuleById, LEARNING_MODULES, TOTAL_CHAPTERS } from '../data/curriculum';
import { useLearning } from '../context/LearningContext';
import type { AppView } from './TopNav';

export function DashboardView({ onNavigate }: { onNavigate: (view: AppView) => void }) {
  const {
    user,
    profile,
    dataLoading,
    completedChapterCount,
    completedModuleCount,
    overallProgressPercent,
    bookmarks,
    quizAttempts,
    recentActivity,
    getModuleProgress,
    handleSignIn,
  } = useLearning();

  const bestScoreByScope = useMemo(() => {
    const map = new Map<string, number>();
    for (const a of quizAttempts) {
      const prev = map.get(a.quizScope) ?? -1;
      if (a.percentage > prev) map.set(a.quizScope, a.percentage);
    }
    return map;
  }, [quizAttempts]);

  const quizChartData = LEARNING_MODULES.map((m) => ({
    name: `M${m.number}`,
    score: bestScoreByScope.get(m.scope) ?? 0,
  }));

  const finalBest = bestScoreByScope.get('final-quiz') ?? null;

  const achievements = [
    {
      id: 'first-chapter',
      title: 'First Step',
      desc: 'Complete your first chapter',
      earned: completedChapterCount >= 1,
    },
    {
      id: 'module-master',
      title: 'Module Master',
      desc: 'Complete all chapters in 1 module',
      earned: completedModuleCount >= 1,
    },
    {
      id: 'quiz-ace',
      title: 'Quiz Ace',
      desc: 'Score 80% or higher on any quiz',
      earned: quizAttempts.some((a) => a.percentage >= 80),
    },
    {
      id: 'bookmark-saver',
      title: 'Organized Reviewer',
      desc: 'Save 3 chapters to bookmarks',
      earned: bookmarks.length >= 3,
    },
    {
      id: 'all-modules',
      title: 'Full Curriculum Scholar',
      desc: 'Complete all 7 learning modules',
      earned: completedModuleCount === LEARNING_MODULES.length,
    },
    {
      id: 'final-passed',
      title: 'Final Revision Passed',
      desc: 'Score 70% or higher on the Final Quiz',
      earned: finalBest !== null && finalBest >= 70,
    },
  ];

  const resumeMod = profile?.lastModuleId
    ? getModuleById(profile.lastModuleId) || LEARNING_MODULES[0]
    : LEARNING_MODULES[0];
  const resumeChapId = profile?.lastChapterId || resumeMod.chapters[0].id;
  const resumeChap =
    resumeMod.chapters.find((c) => c.id === resumeChapId) || resumeMod.chapters[0];

  if (!user) {
    return (
      <main className="mx-auto max-w-[1000px] px-4 sm:px-6 py-16">
        <div className="rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-8 sm:p-12 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/15 text-[#2563EB] dark:text-blue-400">
            <Award className="h-7 w-7" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            Your Private Student Dashboard
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
            Sign in with Google to track completed modules, save bookmarks, keep your quiz score history private, and resume reading right where you stopped across any device.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleSignIn}
              className="rounded-xl bg-gradient-to-r from-[#2563EB] to-[#6D28D9] text-white px-6 py-3 text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer"
            >
              Sign In with Google
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'modules' })}
              className="rounded-xl border border-slate-300 dark:border-[#2A3B5C] px-6 py-3 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-[#17253D] cursor-pointer"
            >
              Browse Modules as Guest
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1200px] px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Header + Resume CTA */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono text-[#2563EB] dark:text-blue-400">
            Student Learning Dashboard
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Welcome back, {profile?.displayName || user.displayName || 'Student'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Your progress, quiz history, and bookmarks are stored privately under your account.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            onNavigate({
              name: 'module',
              moduleId: resumeMod.id,
              chapterId: resumeChap.id,
            })
          }
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#6D28D9] text-white px-5 py-3 text-sm font-semibold hover:opacity-95 cursor-pointer"
        >
          <PlayCircle className="h-4 w-4" />
          Resume: {resumeChap.shortTitle}
        </button>
      </div>

      {dataLoading && (
        <div className="rounded-xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-4 text-sm text-slate-500 dark:text-slate-400">
          Syncing your saved progress and quiz records...
        </div>
      )}

      {/* Top KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Modules', val: `${LEARNING_MODULES.length}`, note: `${TOTAL_CHAPTERS} chapters total` },
          { label: 'Completed Modules', val: `${completedModuleCount} / ${LEARNING_MODULES.length}`, note: `${completedChapterCount} chapters done` },
          { label: 'Overall Progress', val: `${overallProgressPercent}%`, note: 'Across all 7 modules' },
          { label: 'Quiz Attempts', val: `${quizAttempts.length}`, note: finalBest !== null ? `Final Quiz best: ${finalBest}%` : 'No final attempt yet' },
        ].map((k) => (
          <div key={k.label} className="rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">{k.label}</div>
            <div className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1 tabular-nums">
              {k.val}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">{k.note}</div>
          </div>
        ))}
      </div>

      {/* Module Progress & Quiz Scores Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4">
            Progress by Module
          </h2>
          <div className="space-y-4">
            {LEARNING_MODULES.map((m) => {
              const mp = getModuleProgress(m.id);
              const best = bestScoreByScope.get(m.scope);
              return (
                <div key={m.id}>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-1.5">
                    <button
                      type="button"
                      onClick={() => onNavigate({ name: 'module', moduleId: m.id })}
                      className="font-semibold text-slate-900 dark:text-white hover:text-[#2563EB] dark:hover:text-blue-400 cursor-pointer"
                    >
                      {m.number}. {m.title}
                    </button>
                    <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      {mp.done}/{mp.total} chapters
                      {best !== undefined ? ` · Best Quiz: ${best}%` : ''}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-[#1A2742] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${m.accent.barClass}`}
                      style={{ width: `${mp.percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-6 flex flex-col">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-1">
            Best Quiz Scores (%)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Your highest recorded score per module quiz
          </p>
          <div className="h-56 w-full flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={quizChartData} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0F172A',
                    border: '1px solid #334155',
                    borderRadius: 8,
                    fontSize: 12,
                    color: '#F1F5F9',
                  }}
                />
                <Bar dataKey="score" name="Best Score %" fill="#3B82F6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bookmarks & Recent Reading Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Bookmark className="h-4 w-4 text-amber-500" />
            Bookmarked Notes ({bookmarks.length})
          </h2>
          {bookmarks.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No bookmarks saved yet. Open any chapter and click Bookmark to pin important notes here for exam revision.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-[#1D2B44]">
              {bookmarks.map((b) => (
                <button
                  key={`${b.moduleId}-${b.chapterId}`}
                  type="button"
                  onClick={() =>
                    onNavigate({
                      name: 'module',
                      moduleId: b.moduleId,
                      chapterId: b.chapterId,
                    })
                  }
                  className="w-full text-left flex items-center justify-between gap-3 py-3 hover:opacity-85 cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      {b.moduleTitle}
                    </div>
                    <div className="text-sm font-medium text-slate-900 dark:text-white truncate">
                      {b.chapterTitle}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-6">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#2563EB] dark:text-blue-400" />
            Recent Reading Activity
          </h2>
          {recentActivity.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Your recently visited chapters will appear here once you begin reading.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-[#1D2B44]">
              {recentActivity.slice(0, 6).map((a) => (
                <button
                  key={`${a.moduleId}-${a.chapterId}`}
                  type="button"
                  onClick={() =>
                    onNavigate({
                      name: 'module',
                      moduleId: a.moduleId,
                      chapterId: a.chapterId,
                    })
                  }
                  className="w-full text-left flex items-center justify-between gap-3 py-3 hover:opacity-85 cursor-pointer"
                >
                  <div className="min-w-0 flex items-start gap-2.5">
                    <BookOpen className="h-4 w-4 text-slate-400 mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-medium text-slate-900 dark:text-white truncate">
                        {a.chapterTitle}
                      </div>
                      <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        {a.moduleTitle} · {new Date(a.visitedAtMs).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Achievements */}
      <section className="rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-6">
        <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Trophy className="h-4 w-4 text-amber-500" />
          Learning Achievements
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className={`rounded-xl border p-4 ${
                ach.earned
                  ? 'border-emerald-300/60 dark:border-emerald-500/35 bg-emerald-50/50 dark:bg-emerald-500/10'
                  : 'border-slate-200 dark:border-[#1D2B44] bg-slate-50/60 dark:bg-[#0B1220] opacity-75'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-bold text-sm text-slate-900 dark:text-white">
                  {ach.title}
                </span>
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-mono ${
                    ach.earned
                      ? 'text-emerald-700 dark:text-emerald-300 font-semibold'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {ach.earned ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" /> Earned
                    </>
                  ) : (
                    'Locked'
                  )}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                {ach.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
