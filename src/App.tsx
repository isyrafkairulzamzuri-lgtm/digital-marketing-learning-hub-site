import { useState } from 'react';
import { X, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LearningProvider, useLearning } from './context/LearningContext';
import { TopNav, type AppView } from './components/TopNav';
import { HomeView } from './components/HomeView';
import { ModulesDirectoryView } from './components/ModulesDirectoryView';
import { ModuleReaderView } from './components/ModuleReaderView';
import { FinalQuizView } from './components/FinalQuizView';
import { DashboardView } from './components/DashboardView';
import { GlobalSearchModal } from './components/GlobalSearchModal';

function AppShell() {
  const [view, setView] = useState<AppView>({ name: 'home' });
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const {
    signInPromptReason,
    closeSignInPrompt,
    handleSignIn,
    toast,
    theme,
    toggleTheme,
  } = useLearning();

  const navigate = (next: AppView) => {
    setView(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FC] text-[#0F172A] dark:bg-[#0B1220] dark:text-[#F1F5F9] transition-colors duration-200">
      <TopNav activeView={view} onNavigate={navigate} />

      <div className="flex-1">
        {view.name === 'home' && (
          <HomeView
            onNavigate={navigate}
            onOpenSearch={(q) => {
              if (typeof q === 'string') setSearchQuery(q);
              setSearchOpen(true);
            }}
          />
        )}
        {view.name === 'modules' && (
          <ModulesDirectoryView onNavigate={navigate} />
        )}
        {view.name === 'module' && (
          <ModuleReaderView
            moduleId={view.moduleId}
            initialChapterId={view.chapterId}
            onNavigate={navigate}
          />
        )}
        {view.name === 'final-quiz' && <FinalQuizView onNavigate={navigate} />}
        {view.name === 'dashboard' && <DashboardView onNavigate={navigate} />}
      </div>

      {/* Quiet minimal footer */}
      <footer className="border-t border-slate-200/80 dark:border-[#1E2B45] bg-[#F6F8FC] dark:bg-[#0B1220]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div>
            <span className="font-display font-semibold text-slate-700 dark:text-slate-200">
              Digital Marketing Learning Hub
            </span>{' '}
            · Educational Diploma Resource
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigate({ name: 'modules' })}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              All Modules
            </button>
            <button
              type="button"
              onClick={() => navigate({ name: 'final-quiz' })}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              Final Quiz
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </div>
      </footer>

      {/* Global Search Drawer */}
      <GlobalSearchModal
        open={searchOpen}
        query={searchQuery}
        onQueryChange={setSearchQuery}
        onClose={() => setSearchOpen(false)}
        onSelectResult={(moduleId, chapterId) =>
          navigate({ name: 'module', moduleId, chapterId })
        }
      />

      {/* Polite Sign-In Prompt Modal when guests click save/bookmark/complete */}
      {signInPromptReason && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4"
          onClick={closeSignInPrompt}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-slate-200 dark:border-[#23334F] bg-white dark:bg-[#111C30] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                Save Your Progress
              </h3>
              <button
                type="button"
                onClick={closeSignInPrompt}
                aria-label="Close dialog"
                className="text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
              {signInPromptReason}
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={closeSignInPrompt}
                className="rounded-lg border border-slate-300 dark:border-[#2A3B5C] px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Continue Reading
              </button>
              <button
                type="button"
                onClick={handleSignIn}
                className="rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                Sign In with Google
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs font-medium shadow-xl ${
            toast.tone === 'success'
              ? 'border-emerald-400/50 bg-emerald-950 text-emerald-100'
              : toast.tone === 'error'
              ? 'border-rose-400/50 bg-rose-950 text-rose-100'
              : 'border-slate-600 bg-slate-900 text-slate-100'
          }`}
        >
          {toast.tone === 'success' ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          ) : toast.tone === 'error' ? (
            <AlertTriangle className="h-4 w-4 text-rose-400" />
          ) : (
            <Info className="h-4 w-4 text-blue-400" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LearningProvider>
        <AppShell />
      </LearningProvider>
    </ErrorBoundary>
  );
}
