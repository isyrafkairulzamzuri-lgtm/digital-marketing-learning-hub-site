import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth, logOut, signInWithGoogle } from '../lib/firebase';
import {
  addBookmarkDoc,
  ensureUserDocuments,
  loadAllStudentData,
  recordQuizAttempt,
  removeBookmarkDoc,
  saveChapterCompletion,
  saveLastReadAndActivity,
  saveThemePreference,
} from '../lib/studentData';
import type {
  BookmarkRecord,
  ChapterProgressRecord,
  QuizAttemptRecord,
  QuizScope,
  ReadingActivityRecord,
  UserProfileRecord,
} from '../types/curriculum';
import { LEARNING_MODULES, TOTAL_CHAPTERS } from '../data/curriculum';

export interface ToastNotice {
  id: number;
  message: string;
  tone: 'success' | 'info' | 'error';
}

interface LearningContextValue {
  authReady: boolean;
  user: User | null;
  profile: UserProfileRecord | null;
  dataLoading: boolean;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  progress: ChapterProgressRecord[];
  bookmarks: BookmarkRecord[];
  quizAttempts: QuizAttemptRecord[];
  recentActivity: ReadingActivityRecord[];
  completedKeySet: Set<string>;
  bookmarkKeySet: Set<string>;
  completedChapterCount: number;
  completedModuleCount: number;
  overallProgressPercent: number;
  signInPromptReason: string | null;
  openSignInPrompt: (reason: string) => void;
  closeSignInPrompt: () => void;
  handleSignIn: () => Promise<void>;
  handleSignOut: () => Promise<void>;
  toggleChapterComplete: (moduleId: string, chapterId: string) => Promise<void>;
  toggleBookmark: (
    moduleId: string,
    chapterId: string,
    moduleTitle: string,
    chapterTitle: string
  ) => Promise<void>;
  saveQuizResult: (
    quizScope: QuizScope,
    quizTitle: string,
    score: number,
    total: number
  ) => Promise<void>;
  trackChapterVisit: (
    moduleId: string,
    chapterId: string,
    moduleTitle: string,
    chapterTitle: string
  ) => Promise<void>;
  toast: ToastNotice | null;
  showToast: (message: string, tone?: 'success' | 'info' | 'error') => void;
  getModuleProgress: (moduleId: string) => { done: number; total: number; percent: number };
}

const LearningContext = createContext<LearningContextValue | null>(null);

function applyThemeClass(next: 'dark' | 'light') {
  const root = document.documentElement;
  if (next === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  try {
    localStorage.setItem('dmhub_theme', next);
  } catch {
    // ignore storage errors
  }
}

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileRecord | null>(null);
  const [dataLoading, setDataLoading] = useState(false);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem('dmhub_theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [progress, setProgress] = useState<ChapterProgressRecord[]>([]);
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>([]);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttemptRecord[]>([]);
  const [recentActivity, setRecentActivity] = useState<ReadingActivityRecord[]>([]);
  const [signInPromptReason, setSignInPromptReason] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);

  const showToast = useCallback(
    (message: string, tone: 'success' | 'info' | 'error' = 'info') => {
      const id = Date.now();
      setToast({ id, message, tone });
      window.setTimeout(() => {
        setToast((prev) => (prev?.id === id ? null : prev));
      }, 3200);
    },
    []
  );

  useEffect(() => {
    applyThemeClass(theme);
  }, [theme]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setProfile(null);
        setProgress([]);
        setBookmarks([]);
        setQuizAttempts([]);
        setRecentActivity([]);
        setAuthReady(true);
        return;
      }

      setDataLoading(true);
      try {
        const userProf = await ensureUserDocuments(nextUser, theme);
        setProfile(userProf);
        if (userProf.theme === 'light' || userProf.theme === 'dark') {
          setTheme(userProf.theme);
          applyThemeClass(userProf.theme);
        }
        const loaded = await loadAllStudentData(nextUser.uid);
        setProgress(loaded.progress);
        setBookmarks(loaded.bookmarks);
        setQuizAttempts(loaded.quizAttempts);
        setRecentActivity(loaded.recentActivity);
      } catch (err) {
        console.error('Failed to sync student records:', err);
        showToast('Could not sync cloud progress right now.', 'error');
      } finally {
        setDataLoading(false);
        setAuthReady(true);
      }
    });
    return unsubscribe;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleTheme = useCallback(() => {
    const next: 'dark' | 'light' = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    applyThemeClass(next);
    if (user?.uid) {
      saveThemePreference(user.uid, next).catch((err) => {
        console.error('Theme preference sync failed:', err);
      });
    }
  }, [theme, user?.uid]);

  const handleSignIn = useCallback(async () => {
    try {
      await signInWithGoogle();
      setSignInPromptReason(null);
      showToast('Signed in! Your learning progress is now synced.', 'success');
    } catch (err) {
      console.error('Sign-in failed:', err);
      showToast('Sign-in cancelled or unavailable.', 'error');
    }
  }, [showToast]);

  const handleSignOut = useCallback(async () => {
    try {
      await logOut();
      showToast('Signed out safely.', 'info');
    } catch (err) {
      console.error('Sign-out failed:', err);
      showToast('Could not sign out. Please try again.', 'error');
    }
  }, [showToast]);

  const completedKeySet = useMemo(() => {
    const set = new Set<string>();
    for (const p of progress) {
      if (p.completed) set.add(`${p.moduleId}__${p.chapterId}`);
    }
    return set;
  }, [progress]);

  const bookmarkKeySet = useMemo(() => {
    const set = new Set<string>();
    for (const b of bookmarks) {
      set.add(`${b.moduleId}__${b.chapterId}`);
    }
    return set;
  }, [bookmarks]);

  const getModuleProgress = useCallback(
    (moduleId: string) => {
      const mod = LEARNING_MODULES.find((m) => m.id === moduleId);
      if (!mod) return { done: 0, total: 0, percent: 0 };
      const total = mod.chapters.length;
      const done = mod.chapters.filter((ch) =>
        completedKeySet.has(`${moduleId}__${ch.id}`)
      ).length;
      const percent = total > 0 ? Math.round((done / total) * 100) : 0;
      return { done, total, percent };
    },
    [completedKeySet]
  );

  const completedChapterCount = completedKeySet.size;
  const completedModuleCount = useMemo(
    () =>
      LEARNING_MODULES.filter((m) => {
        const mp = getModuleProgress(m.id);
        return mp.total > 0 && mp.done === mp.total;
      }).length,
    [getModuleProgress]
  );
  const overallProgressPercent =
    TOTAL_CHAPTERS > 0 ? Math.round((completedChapterCount / TOTAL_CHAPTERS) * 100) : 0;

  const toggleChapterComplete = useCallback(
    async (moduleId: string, chapterId: string) => {
      if (!user) {
        setSignInPromptReason('Sign in with Google to save completed chapters and track your progress.');
        return;
      }
      const key = `${moduleId}__${chapterId}`;
      const nextCompleted = !completedKeySet.has(key);
      const prev = progress;
      setProgress((curr) => {
        const idx = curr.findIndex(
          (p) => p.moduleId === moduleId && p.chapterId === chapterId
        );
        if (idx >= 0) {
          const copy = [...curr];
          copy[idx] = { ...copy[idx], completed: nextCompleted, completedAtMs: Date.now() };
          return copy;
        }
        return [
          ...curr,
          { moduleId, chapterId, completed: nextCompleted, completedAtMs: Date.now() },
        ];
      });
      try {
        await saveChapterCompletion(user.uid, moduleId, chapterId, nextCompleted);
        showToast(
          nextCompleted ? 'Chapter marked complete.' : 'Chapter marked incomplete.',
          'success'
        );
      } catch (err) {
        console.error(err);
        setProgress(prev);
        showToast('Could not update chapter status.', 'error');
      }
    },
    [user, completedKeySet, progress, showToast]
  );

  const toggleBookmark = useCallback(
    async (
      moduleId: string,
      chapterId: string,
      moduleTitle: string,
      chapterTitle: string
    ) => {
      if (!user) {
        setSignInPromptReason('Sign in with Google to bookmark chapters for fast exam revision.');
        return;
      }
      const key = `${moduleId}__${chapterId}`;
      const isSaved = bookmarkKeySet.has(key);
      const prev = bookmarks;
      if (isSaved) {
        setBookmarks((curr) =>
          curr.filter((b) => !(b.moduleId === moduleId && b.chapterId === chapterId))
        );
        try {
          await removeBookmarkDoc(user.uid, moduleId, chapterId);
          showToast('Bookmark removed.', 'info');
        } catch (err) {
          console.error(err);
          setBookmarks(prev);
          showToast('Could not remove bookmark.', 'error');
        }
      } else {
        const entry: BookmarkRecord = {
          moduleId,
          chapterId,
          moduleTitle,
          chapterTitle,
          createdAtMs: Date.now(),
        };
        setBookmarks((curr) => [entry, ...curr]);
        try {
          await addBookmarkDoc(user.uid, moduleId, chapterId, moduleTitle, chapterTitle);
          showToast('Chapter saved to your bookmarks.', 'success');
        } catch (err) {
          console.error(err);
          setBookmarks(prev);
          showToast('Could not save bookmark.', 'error');
        }
      }
    },
    [user, bookmarkKeySet, bookmarks, showToast]
  );

  const saveQuizResult = useCallback(
    async (quizScope: QuizScope, quizTitle: string, score: number, total: number) => {
      if (!user) {
        return;
      }
      try {
        const record = await recordQuizAttempt(user.uid, quizScope, quizTitle, score, total);
        setQuizAttempts((curr) => [record, ...curr]);
        showToast(`Quiz score saved (${record.percentage}%).`, 'success');
      } catch (err) {
        console.error(err);
        showToast('Could not save quiz score to cloud.', 'error');
      }
    },
    [user, showToast]
  );

  const trackChapterVisit = useCallback(
    async (
      moduleId: string,
      chapterId: string,
      moduleTitle: string,
      chapterTitle: string
    ) => {
      if (!user) return;
      setProfile((prev) =>
        prev ? { ...prev, lastModuleId: moduleId, lastChapterId: chapterId } : prev
      );
      setRecentActivity((curr) => {
        const filtered = curr.filter(
          (a) => !(a.moduleId === moduleId && a.chapterId === chapterId)
        );
        return [
          { moduleId, chapterId, moduleTitle, chapterTitle, visitedAtMs: Date.now() },
          ...filtered,
        ].slice(0, 20);
      });
      try {
        await saveLastReadAndActivity(user.uid, moduleId, chapterId, moduleTitle, chapterTitle);
      } catch (err) {
        console.error('Failed saving reading activity:', err);
      }
    },
    [user]
  );

  const value: LearningContextValue = {
    authReady,
    user,
    profile,
    dataLoading,
    theme,
    toggleTheme,
    progress,
    bookmarks,
    quizAttempts,
    recentActivity,
    completedKeySet,
    bookmarkKeySet,
    completedChapterCount,
    completedModuleCount,
    overallProgressPercent,
    signInPromptReason,
    openSignInPrompt: (reason) => setSignInPromptReason(reason),
    closeSignInPrompt: () => setSignInPromptReason(null),
    handleSignIn,
    handleSignOut,
    toggleChapterComplete,
    toggleBookmark,
    saveQuizResult,
    trackChapterVisit,
    toast,
    showToast,
    getModuleProgress,
  };

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
}

export function useLearning(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearning must be used inside LearningProvider.');
  }
  return ctx;
}
