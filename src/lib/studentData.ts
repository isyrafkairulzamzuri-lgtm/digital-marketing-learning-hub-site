import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  addDoc,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import {
  db,
  handleFirestoreError,
  OperationType,
} from './firebase';
import type {
  BookmarkRecord,
  ChapterProgressRecord,
  QuizAttemptRecord,
  QuizScope,
  ReadingActivityRecord,
  UserProfileRecord,
} from '../types/curriculum';

const SLUG_RE = /^[a-z0-9-]+$/;
const ID_RE = /^[a-zA-Z0-9_-]+$/;

function clampText(value: string, maxLen: number): string {
  const cleaned = value.trim();
  return cleaned.length > maxLen ? cleaned.slice(0, maxLen) : cleaned;
}

function assertSlug(value: string, maxLen: number, label: string): string {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > maxLen || !SLUG_RE.test(trimmed)) {
    throw new Error(`Invalid ${label} identifier.`);
  }
  return trimmed;
}

export function makeCompositeId(moduleId: string, chapterId: string): string {
  const safeMod = assertSlug(moduleId, 64, 'moduleId');
  const safeChap = assertSlug(chapterId, 100, 'chapterId');
  const key = `${safeMod}__${safeChap}`;
  if (!ID_RE.test(key) || key.length > 128) {
    throw new Error('Composite record ID exceeds limits.');
  }
  return key;
}

export async function ensureUserDocuments(
  user: User,
  defaultTheme: 'dark' | 'light' = 'dark'
): Promise<UserProfileRecord> {
  const uid = user.uid;
  const profilePath = `users/${uid}`;
  const privatePath = `users/${uid}/private/info`;
  const displayName = clampText(
    user.displayName || user.email?.split('@')[0] || 'Student',
    100
  );
  const email = clampText(user.email || '', 160);

  let profile: UserProfileRecord;
  try {
    const profileRef = doc(db, 'users', uid);
    const snap = await getDoc(profileRef);
    if (!snap.exists()) {
      await setDoc(profileRef, {
        uid,
        displayName,
        theme: defaultTheme,
        lastModuleId: '',
        lastChapterId: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      profile = {
        uid,
        displayName,
        theme: defaultTheme,
        lastModuleId: '',
        lastChapterId: '',
      };
    } else {
      const data = snap.data();
      profile = {
        uid,
        displayName:
          typeof data.displayName === 'string' ? data.displayName : displayName,
        theme: data.theme === 'light' ? 'light' : 'dark',
        lastModuleId:
          typeof data.lastModuleId === 'string' ? data.lastModuleId : '',
        lastChapterId:
          typeof data.lastChapterId === 'string' ? data.lastChapterId : '',
      };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, profilePath);
  }

  if (email.length >= 3) {
    try {
      const privRef = doc(db, 'users', uid, 'private', 'info');
      const privSnap = await getDoc(privRef);
      if (!privSnap.exists()) {
        await setDoc(privRef, {
          uid,
          email,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } else if (privSnap.data().email !== email) {
        await updateDoc(privRef, {
          email,
          updatedAt: serverTimestamp(),
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, privatePath);
    }
  }

  return profile;
}

export async function loadAllStudentData(uid: string): Promise<{
  progress: ChapterProgressRecord[];
  bookmarks: BookmarkRecord[];
  quizAttempts: QuizAttemptRecord[];
  recentActivity: ReadingActivityRecord[];
}> {
  const progressPath = `users/${uid}/chapterProgress`;
  const bookmarksPath = `users/${uid}/bookmarks`;
  const quizPath = `users/${uid}/quizAttempts`;
  const activityPath = `users/${uid}/readingActivity`;

  let progress: ChapterProgressRecord[] = [];
  let bookmarks: BookmarkRecord[] = [];
  let quizAttempts: QuizAttemptRecord[] = [];
  let recentActivity: ReadingActivityRecord[] = [];

  try {
    const q = query(
      collection(db, 'users', uid, 'chapterProgress'),
      where('uid', '==', uid),
      limit(200)
    );
    const snap = await getDocs(q);
    progress = snap.docs
      .map((d) => {
        const data = d.data();
        return {
          moduleId: String(data.moduleId || ''),
          chapterId: String(data.chapterId || ''),
          completed: Boolean(data.completed),
          completedAtMs: data.completedAt?.toMillis?.() ?? Date.now(),
        };
      })
      .filter((item) => item.moduleId && item.chapterId);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, progressPath);
  }

  try {
    const q = query(
      collection(db, 'users', uid, 'bookmarks'),
      where('uid', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const snap = await getDocs(q);
    bookmarks = snap.docs.map((d) => {
      const data = d.data();
      return {
        moduleId: String(data.moduleId || ''),
        chapterId: String(data.chapterId || ''),
        moduleTitle: String(data.moduleTitle || ''),
        chapterTitle: String(data.chapterTitle || ''),
        createdAtMs: data.createdAt?.toMillis?.() ?? Date.now(),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, bookmarksPath);
  }

  try {
    const q = query(
      collection(db, 'users', uid, 'quizAttempts'),
      where('uid', '==', uid),
      orderBy('submittedAt', 'desc'),
      limit(100)
    );
    const snap = await getDocs(q);
    quizAttempts = snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        quizScope: data.quizScope as QuizScope,
        quizTitle: String(data.quizTitle || ''),
        score: Number(data.score ?? 0),
        total: Number(data.total ?? 1),
        percentage: Number(data.percentage ?? 0),
        submittedAtMs: data.submittedAt?.toMillis?.() ?? Date.now(),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, quizPath);
  }

  try {
    const q = query(
      collection(db, 'users', uid, 'readingActivity'),
      where('uid', '==', uid),
      orderBy('visitedAt', 'desc'),
      limit(25)
    );
    const snap = await getDocs(q);
    recentActivity = snap.docs.map((d) => {
      const data = d.data();
      return {
        moduleId: String(data.moduleId || ''),
        chapterId: String(data.chapterId || ''),
        moduleTitle: String(data.moduleTitle || ''),
        chapterTitle: String(data.chapterTitle || ''),
        visitedAtMs: data.visitedAt?.toMillis?.() ?? Date.now(),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, activityPath);
  }

  return { progress, bookmarks, quizAttempts, recentActivity };
}

export async function saveChapterCompletion(
  uid: string,
  moduleId: string,
  chapterId: string,
  completed: boolean
): Promise<void> {
  const safeMod = assertSlug(moduleId, 64, 'moduleId');
  const safeChap = assertSlug(chapterId, 100, 'chapterId');
  const docId = makeCompositeId(safeMod, safeChap);
  const path = `users/${uid}/chapterProgress/${docId}`;
  try {
    const ref = doc(db, 'users', uid, 'chapterProgress', docId);
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await updateDoc(ref, {
        completed,
        completedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        uid,
        moduleId: safeMod,
        chapterId: safeChap,
        completed,
        completedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function addBookmarkDoc(
  uid: string,
  moduleId: string,
  chapterId: string,
  moduleTitle: string,
  chapterTitle: string
): Promise<void> {
  const safeMod = assertSlug(moduleId, 64, 'moduleId');
  const safeChap = assertSlug(chapterId, 100, 'chapterId');
  const docId = makeCompositeId(safeMod, safeChap);
  const path = `users/${uid}/bookmarks/${docId}`;
  try {
    await setDoc(doc(db, 'users', uid, 'bookmarks', docId), {
      uid,
      moduleId: safeMod,
      chapterId: safeChap,
      moduleTitle: clampText(moduleTitle, 80),
      chapterTitle: clampText(chapterTitle, 140),
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeBookmarkDoc(
  uid: string,
  moduleId: string,
  chapterId: string
): Promise<void> {
  const docId = makeCompositeId(moduleId, chapterId);
  const path = `users/${uid}/bookmarks/${docId}`;
  try {
    await deleteDoc(doc(db, 'users', uid, 'bookmarks', docId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function recordQuizAttempt(
  uid: string,
  quizScope: QuizScope,
  quizTitle: string,
  score: number,
  total: number
): Promise<QuizAttemptRecord> {
  const path = `users/${uid}/quizAttempts`;
  const safeTotal = Math.max(1, Math.min(100, Math.round(total)));
  const safeScore = Math.max(0, Math.min(safeTotal, Math.round(score)));
  const percentage = Math.round((safeScore / safeTotal) * 100);
  const safeTitle = clampText(quizTitle, 120);

  try {
    const ref = await addDoc(collection(db, 'users', uid, 'quizAttempts'), {
      uid,
      quizScope,
      quizTitle: safeTitle,
      score: safeScore,
      total: safeTotal,
      percentage,
      submittedAt: serverTimestamp(),
    });
    return {
      id: ref.id,
      quizScope,
      quizTitle: safeTitle,
      score: safeScore,
      total: safeTotal,
      percentage,
      submittedAtMs: Date.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveLastReadAndActivity(
  uid: string,
  moduleId: string,
  chapterId: string,
  moduleTitle: string,
  chapterTitle: string
): Promise<void> {
  const safeMod = assertSlug(moduleId, 64, 'moduleId');
  const safeChap = assertSlug(chapterId, 100, 'chapterId');
  const profilePath = `users/${uid}`;
  const docId = makeCompositeId(safeMod, safeChap);
  const activityPath = `users/${uid}/readingActivity/${docId}`;

  try {
    await updateDoc(doc(db, 'users', uid), {
      lastModuleId: safeMod,
      lastChapterId: safeChap,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, profilePath);
  }

  try {
    const actRef = doc(db, 'users', uid, 'readingActivity', docId);
    const snap = await getDoc(actRef);
    const safeModTitle = clampText(moduleTitle, 80);
    const safeChapTitle = clampText(chapterTitle, 140);
    if (snap.exists()) {
      await updateDoc(actRef, {
        moduleTitle: safeModTitle,
        chapterTitle: safeChapTitle,
        visitedAt: serverTimestamp(),
      });
    } else {
      await setDoc(actRef, {
        uid,
        moduleId: safeMod,
        chapterId: safeChap,
        moduleTitle: safeModTitle,
        chapterTitle: safeChapTitle,
        visitedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, activityPath);
  }
}

export async function saveThemePreference(
  uid: string,
  theme: 'dark' | 'light'
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      theme,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}
