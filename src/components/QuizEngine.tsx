import { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle, ArrowRight } from 'lucide-react';
import type { QuizQuestion, QuizScope } from '../types/curriculum';
import { useLearning } from '../context/LearningContext';

export function QuizEngine({
  quizScope,
  quizTitle,
  questions,
  subtitle,
  onAfterComplete,
}: {
  quizScope: QuizScope;
  quizTitle: string;
  questions: QuizQuestion[];
  subtitle?: string;
  onAfterComplete?: () => void;
}) {
  const { user, saveQuizResult, openSignInPrompt } = useLearning();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [saving, setSaving] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const total = questions.length;
  const score = submitted
    ? questions.reduce(
        (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
        0
      )
    : 0;
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;

  const handleSelect = (questionId: string, optionIdx: number) => {
    if (submitted) return;
    setValidationError('');
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleSubmit = async () => {
    if (answeredCount < total) {
      setValidationError(
        `Please answer all ${total} questions before submitting (${total - answeredCount} remaining).`
      );
      return;
    }
    setValidationError('');
    setSubmitted(true);
    const finalScore = questions.reduce(
      (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    if (user) {
      setSaving(true);
      await saveQuizResult(quizScope, quizTitle, finalScore, total);
      setSaving(false);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setValidationError('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 dark:border-[#23334F] pb-5">
        <div>
          <p className="text-xs font-mono text-[#2563EB] dark:text-blue-400">
            Multiple-Choice & True/False Assessment · {total} Questions
          </p>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white mt-1">
            {quizTitle}
          </h2>
          {subtitle && (
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              {subtitle}
            </p>
          )}
        </div>
        <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
          Answered: {answeredCount} / {total}
        </div>
      </div>

      {/* Results Banner */}
      {submitted && (
        <div
          className={`rounded-2xl border p-6 ${
            percentage >= 70
              ? 'border-emerald-300/60 dark:border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-500/10'
              : 'border-amber-300/60 dark:border-amber-500/40 bg-amber-50/70 dark:bg-amber-500/10'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-200">
                {percentage >= 80
                  ? 'Excellent Result'
                  : percentage >= 70
                  ? 'Passed — Solid Understanding'
                  : 'Keep Reviewing — Try Again'}
              </div>
              <div className="font-display text-3xl font-extrabold text-slate-900 dark:text-white tabular-nums mt-1">
                {score} / {total} ({percentage}%)
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                {user
                  ? saving
                    ? 'Saving attempt to your student dashboard...'
                    : 'This score has been saved to your private student dashboard.'
                  : 'Sign in with Google to save your quiz scores and unlock achievements.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {!user && (
                <button
                  type="button"
                  onClick={() =>
                    openSignInPrompt('Sign in with Google to save quiz scores and view attempt history.')
                  }
                  className="rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  Sign In to Save Score
                </button>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-[#2A3B5C] bg-white dark:bg-[#111C30] px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-[#17253D] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Retake Quiz
              </button>
              {onAfterComplete && (
                <button
                  type="button"
                  onClick={onAfterComplete}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F1B33] dark:bg-[#2563EB] text-white px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  Continue <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Question list */}
      <div className="space-y-5">
        {questions.map((q, idx) => {
          const picked = answers[q.id];
          const isCorrect = submitted && picked === q.correctIndex;
          const isWrong = submitted && picked !== undefined && picked !== q.correctIndex;

          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 mb-2">
                <span>
                  Question {idx + 1} · {q.type === 'true_false' ? 'True / False' : 'Multiple Choice'} ·{' '}
                  {q.difficulty}
                </span>
                {submitted && (
                  <span
                    className={`inline-flex items-center gap-1 font-semibold ${
                      isCorrect
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Correct
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3.5 w-3.5" /> Incorrect
                      </>
                    )}
                  </span>
                )}
              </div>

              <h3 className="font-display font-semibold text-base text-slate-900 dark:text-white leading-snug mb-4">
                {q.question}
              </h3>

              <div
                className={
                  q.type === 'true_false'
                    ? 'grid grid-cols-1 sm:grid-cols-2 gap-2.5'
                    : 'space-y-2.5'
                }
              >
                {q.options.map((opt, optIdx) => {
                  const selected = picked === optIdx;
                  let style =
                    'border-slate-200 dark:border-[#23334F] bg-slate-50/70 dark:bg-[#0E172A] text-slate-800 dark:text-slate-200 hover:border-[#2563EB]/60';
                  if (!submitted && selected) {
                    style =
                      'border-[#2563EB] bg-blue-50 dark:bg-blue-500/15 text-slate-900 dark:text-white';
                  }
                  if (submitted) {
                    if (optIdx === q.correctIndex) {
                      style =
                        'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/15 text-emerald-900 dark:text-emerald-100';
                    } else if (isWrong && selected) {
                      style =
                        'border-rose-500 bg-rose-50 dark:bg-rose-500/15 text-rose-900 dark:text-rose-100';
                    } else {
                      style =
                        'border-slate-200 dark:border-[#1D2B44] bg-white dark:bg-[#0B1220] text-slate-500 dark:text-slate-400';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => handleSelect(q.id, optIdx)}
                      className={`w-full text-left flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                        submitted ? 'cursor-default' : 'cursor-pointer'
                      } ${style}`}
                    >
                      <span className="font-mono text-xs font-semibold shrink-0 w-5">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-4 rounded-xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-[#1D2B44] p-3.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  <strong className="text-slate-900 dark:text-white">Explanation: </strong>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {validationError && (
        <p className="text-sm font-medium text-rose-600 dark:text-rose-400">
          {validationError}
        </p>
      )}

      {!submitted && (
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Instant scores and explanations appear right after submission.
          </span>
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-xl bg-gradient-to-r from-[#2563EB] to-[#6D28D9] hover:opacity-95 text-white px-6 py-3 text-sm font-semibold transition-opacity cursor-pointer"
          >
            Submit Quiz Answers
          </button>
        </div>
      )}
    </div>
  );
}
