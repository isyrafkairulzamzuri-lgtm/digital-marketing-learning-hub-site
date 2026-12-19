import { useState } from 'react';
import { Menu, X, LogOut, User } from 'lucide-react';
import { useLearning } from '../context/LearningContext';

export type AppView =
  | { name: 'home' }
  | { name: 'modules' }
  | { name: 'module'; moduleId: string; chapterId?: string }
  | { name: 'final-quiz' }
  | { name: 'dashboard' };

interface TopNavProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
}

export function TopNav({ activeView, onNavigate }: TopNavProps) {
  const { user, profile, handleSignIn, handleSignOut } = useLearning();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links: { label: string; view: AppView; active: boolean }[] = [
    { label: 'Home', view: { name: 'home' }, active: activeView.name === 'home' },
    {
      label: 'Modules',
      view: { name: 'modules' },
      active: activeView.name === 'modules' || activeView.name === 'module',
    },
    {
      label: 'Final Quiz',
      view: { name: 'final-quiz' },
      active: activeView.name === 'final-quiz',
    },
    {
      label: 'Dashboard',
      view: { name: 'dashboard' },
      active: activeView.name === 'dashboard',
    },
  ];

  const handleLinkClick = (view: AppView) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-[#1E2B45] bg-[#F6F8FC]/92 dark:bg-[#0B1220]/92 backdrop-blur-md">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick({ name: 'home' })}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer hover:text-[#2563EB] dark:hover:text-blue-400 transition-colors"
        >
          Digital Marketing Hub
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {links.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleLinkClick(link.view)}
              className={`whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors border-b-2 ${
                link.active
                  ? 'border-[#2563EB] text-slate-900 dark:text-white'
                  : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden md:flex items-center shrink-0">
          {user ? (
            <button
              type="button"
              onClick={handleSignOut}
              title={`Sign out (${profile?.displayName || user.email || 'Student'})`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 dark:border-[#2A3B5C] px-3.5 py-2 text-xs font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-[#17253D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <User className="h-3.5 w-3.5" />
              <span className="max-w-[120px] truncate">
                {profile?.displayName || user.displayName || 'Student'}
              </span>
              <LogOut className="h-3.5 w-3.5 text-slate-400" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSignIn}
              className="rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign In
            </button>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 dark:border-[#2A3B5C] text-slate-700 dark:text-slate-200 cursor-pointer"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-[#1E2B45] bg-[#F6F8FC] dark:bg-[#0B1220] px-4 py-4 space-y-2">
          {links.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleLinkClick(link.view)}
              className={`block w-full text-left rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                link.active
                  ? 'bg-[#2563EB]/12 text-[#2563EB] dark:text-blue-400'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#17253D]'
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 border-t border-slate-200 dark:border-[#1E2B45]">
            {user ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleSignOut();
                }}
                className="flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#17253D] cursor-pointer"
              >
                <span className="truncate">
                  {profile?.displayName || user.displayName || 'Student'}
                </span>
                <span className="text-xs text-slate-500">Sign Out</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleSignIn();
                }}
                className="w-full rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
              >
                Sign In with Google
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
