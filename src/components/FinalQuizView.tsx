import { ArrowLeft } from 'lucide-react';
import { FINAL_QUIZ_QUESTIONS } from '../data/curriculum';
import { QuizEngine } from './QuizEngine';
import type { AppView } from './TopNav';

export function FinalQuizView({ onNavigate }: { onNavigate: (view: AppView) => void }) {
  return (
    <main className="mx-auto max-w-[920px] px-4 sm:px-6 py-8 sm:py-10">
      <button
        type="button"
        onClick={() => onNavigate({ name: 'home' })}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-6 cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
      </button>

      <div className="rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-6 sm:p-8">
        <QuizEngine
          quizScope="final-quiz"
          quizTitle="Final Revision Quiz — All 7 Modules"
          subtitle="Comprehensive Diploma-level revision covering Social Media, Content Marketing, Website Marketing, Visual Storytelling, SEO, Web Analytics, and Web Design."
          questions={FINAL_QUIZ_QUESTIONS}
          onAfterComplete={() => onNavigate({ name: 'dashboard' })}
        />
      </div>
    </main>
  );
}
