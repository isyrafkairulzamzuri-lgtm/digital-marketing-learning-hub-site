import { module1SocialMedia } from './modules/module1SocialMedia';
import { module2ContentMarketing } from './modules/module2ContentMarketing';
import { module3WebsiteMarketing } from './modules/module3WebsiteMarketing';
import { module4VisualStorytelling } from './modules/module4VisualStorytelling';
import { module5Seo } from './modules/module5Seo';
import { module6WebAnalytics } from './modules/module6WebAnalytics';
import { module7WebDesign } from './modules/module7WebDesign';
import type { LearningModule, QuizQuestion } from '../types/curriculum';

export const LEARNING_MODULES: LearningModule[] = [
  module1SocialMedia,
  module2ContentMarketing,
  module3WebsiteMarketing,
  module4VisualStorytelling,
  module5Seo,
  module6WebAnalytics,
  module7WebDesign,
];

export const TOTAL_CHAPTERS = LEARNING_MODULES.reduce(
  (sum, mod) => sum + mod.chapters.length,
  0
);

export const FINAL_QUIZ_QUESTIONS: QuizQuestion[] = LEARNING_MODULES.flatMap(
  (mod) => mod.quiz.slice(0, 4)
);

export function getModuleById(moduleId: string): LearningModule | undefined {
  return LEARNING_MODULES.find((m) => m.id === moduleId);
}

export function getModuleReadingMinutes(mod: LearningModule): number {
  return mod.chapters.reduce((sum, ch) => sum + ch.estimatedMinutes, 0);
}

export interface SearchResultItem {
  type: 'chapter' | 'glossary';
  moduleId: string;
  moduleNumber: number;
  moduleTitle: string;
  chapterId?: string;
  title: string;
  snippet: string;
  malayHint?: string;
}

export function searchCurriculum(rawQuery: string): SearchResultItem[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const results: SearchResultItem[] = [];

  for (const mod of LEARNING_MODULES) {
    for (const ch of mod.chapters) {
      const haystack = [
        mod.title,
        ch.title,
        ch.summary,
        ch.bilingualSummary.summaryEn,
        ch.bilingualSummary.summaryMs,
        ...ch.bilingualSummary.terms.map((t) => `${t.term} ${t.malay} ${t.explanation}`),
        ...ch.sections.map(
          (s) =>
            `${s.heading} ${s.paragraphs.join(' ')} ${(s.bulletPoints || [])
              .map((b) => `${b.label} ${b.detail}`)
              .join(' ')}`
        ),
        ...ch.keyTakeaways,
      ]
        .join(' ')
        .toLowerCase();

      if (haystack.includes(q)) {
        results.push({
          type: 'chapter',
          moduleId: mod.id,
          moduleNumber: mod.number,
          moduleTitle: mod.shortTitle,
          chapterId: ch.id,
          title: `${mod.number}.${ch.number} ${ch.title}`,
          snippet: ch.summary,
          malayHint: ch.bilingualSummary.terms[0]?.malay,
        });
      }
    }

    for (const entry of mod.glossary) {
      const hay = `${entry.term} ${entry.malayTerm} ${entry.definition} ${entry.example}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          type: 'glossary',
          moduleId: mod.id,
          moduleNumber: mod.number,
          moduleTitle: mod.shortTitle,
          chapterId: mod.chapters[0]?.id,
          title: `${entry.term} (${entry.malayTerm})`,
          snippet: entry.definition,
          malayHint: entry.malayTerm,
        });
      }
    }
  }

  return results.slice(0, 18);
}

export const FEATURED_MATERIALS = [
  {
    moduleId: 'social-media',
    chapterId: 'major-platforms',
    title: 'Choosing the Right Social Platform',
    moduleLabel: 'Social Media',
    readTime: '8 min read',
    description: 'Side-by-side matrix comparing Facebook, Instagram, TikTok, YouTube, LinkedIn, X, and Pinterest.',
  },
  {
    moduleId: 'seo',
    chapterId: 'keyword-research-intent',
    title: 'Optimizing an Article for Google Search',
    moduleLabel: 'SEO',
    readTime: '8 min read',
    description: 'Practical annotated example covering Title Tags, Meta Descriptions, headings, and search intent.',
  },
  {
    moduleId: 'web-analytics',
    chapterId: 'kpis-and-metrics',
    title: 'Reading a GA4 Sample Dashboard',
    moduleLabel: 'Web Analytics',
    readTime: '7 min read',
    description: 'Interactive example dashboard clarifying Users, Sessions, Engagement Rate, and Conversion Rate.',
  },
  {
    moduleId: 'visual-storytelling',
    chapterId: 'typography-and-before-after',
    title: 'Before-and-After Ad Design Breakdown',
    moduleLabel: 'Visual Storytelling',
    readTime: '8 min read',
    description: 'See how hierarchy, contrast, and whitespace turn cluttered flyers into persuasive ads.',
  },
];
