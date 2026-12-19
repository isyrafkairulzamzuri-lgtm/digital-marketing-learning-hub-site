export type QuizScope =
  | 'module-1'
  | 'module-2'
  | 'module-3'
  | 'module-4'
  | 'module-5'
  | 'module-6'
  | 'module-7'
  | 'final-quiz';

export type VisualDiagramId =
  | 'social-platform-matrix'
  | 'social-post-mockups'
  | 'social-organic-vs-paid'
  | 'social-campaign-flow'
  | 'content-types-grid'
  | 'content-calendar-sample'
  | 'content-funnel-diagram'
  | 'content-sample-posts'
  | 'website-types-comparison'
  | 'website-landing-anatomy'
  | 'website-conversion-funnel'
  | 'website-mobile-comparison'
  | 'visual-color-psychology'
  | 'visual-before-after'
  | 'visual-typography-pairing'
  | 'visual-storyboard'
  | 'seo-crawling-indexing'
  | 'seo-serp-preview'
  | 'seo-keyword-research'
  | 'seo-article-optimization'
  | 'analytics-traffic-sources'
  | 'analytics-ga4-dashboard'
  | 'analytics-funnel-chart'
  | 'analytics-channel-roi'
  | 'webdesign-good-vs-bad'
  | 'webdesign-wireframe'
  | 'webdesign-color-typography'
  | 'webdesign-ecommerce-anatomy';

export interface BilingualSummary {
  titleEn: string;
  titleMs: string;
  summaryEn: string;
  summaryMs: string;
  terms: {
    term: string;
    malay: string;
    explanation: string;
  }[];
}

export interface ChapterContentSection {
  heading: string;
  paragraphs: string[];
  bulletPoints?: { label: string; detail: string }[];
  callout?: {
    title: string;
    body: string;
    tone: 'info' | 'example' | 'warning' | 'tip';
  };
  steps?: { step: string; detail: string }[];
  visualId?: VisualDiagramId;
  visualCaption?: string;
}

export interface LearningChapter {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  estimatedMinutes: number;
  summary: string;
  objectives?: string[];
  sections: ChapterContentSection[];
  bilingualSummary: BilingualSummary;
  realWorldExample?: {
    brand: string;
    context: string;
    strategy: string;
    outcome: string;
  };
  applicationTips?: string[];
  prosCons?: {
    advantages: string[];
    disadvantages: string[];
  };
  commonMistakes?: string[];
  keyTakeaways: string[];
}

export interface GlossaryEntry {
  term: string;
  malayTerm: string;
  definition: string;
  example: string;
}

export interface CaseStudy {
  title: string;
  industry: string;
  scenario: string;
  challenge: string;
  strategy: string[];
  outcome: string;
  lesson: string;
}

export type QuizQuestionType = 'mcq' | 'true_false';

export interface QuizQuestion {
  id: string;
  moduleId: string;
  type: QuizQuestionType;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: 'Core' | 'Applied';
}

export interface ModuleAccent {
  name: string;
  solid: string;
  textLight: string;
  textDark: string;
  softBgLight: string;
  softBgDark: string;
  borderLight: string;
  borderDark: string;
  barClass: string;
  dotColor: string;
}

export interface LearningModule {
  id: string;
  scope: QuizScope;
  number: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  description: string;
  updatedLabel: string;
  heroImage?: string;
  coverSvgType?: 'analytics' | 'webdesign';
  accent: ModuleAccent;
  learningObjectives: string[];
  introduction: string[];
  chapters: LearningChapter[];
  caseStudies: CaseStudy[];
  glossary: GlossaryEntry[];
  quiz: QuizQuestion[];
}

export interface UserProfileRecord {
  uid: string;
  displayName: string;
  theme: 'dark' | 'light';
  lastModuleId?: string;
  lastChapterId?: string;
}

export interface ChapterProgressRecord {
  moduleId: string;
  chapterId: string;
  completed: boolean;
  completedAtMs: number;
}

export interface BookmarkRecord {
  moduleId: string;
  chapterId: string;
  moduleTitle: string;
  chapterTitle: string;
  createdAtMs: number;
}

export interface QuizAttemptRecord {
  id: string;
  quizScope: QuizScope;
  quizTitle: string;
  score: number;
  total: number;
  percentage: number;
  submittedAtMs: number;
}

export interface ReadingActivityRecord {
  moduleId: string;
  chapterId: string;
  moduleTitle: string;
  chapterTitle: string;
  visitedAtMs: number;
}
