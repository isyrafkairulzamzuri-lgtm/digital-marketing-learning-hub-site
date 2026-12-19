import type { ModuleAccent } from '../types/curriculum';
import heroDigitalMarketing from '../assets/images/hero_digital_marketing_1797693774130.jpg';
import moduleSocialMedia from '../assets/images/module_social_media_1797693773255.jpg';
import moduleContentMarketing from '../assets/images/module_content_marketing_1797693774876.jpg';
import moduleWebsiteMarketing from '../assets/images/module_website_marketing_1797693774779.jpg';
import moduleVisualStorytelling from '../assets/images/module_visual_storytelling_1797693774918.jpg';
import moduleSeoAnalytics from '../assets/images/module_seo_analytics_1797693774512.jpg';

export const MODULE_ACCENTS: Record<number, ModuleAccent> = {
  1: {
    name: 'Electric Blue',
    solid: '#2563EB',
    textLight: 'text-blue-700',
    textDark: 'dark:text-blue-400',
    softBgLight: 'bg-blue-50',
    softBgDark: 'dark:bg-blue-500/10',
    borderLight: 'border-blue-200',
    borderDark: 'dark:border-blue-500/25',
    barClass: 'bg-blue-600 dark:bg-blue-500',
    dotColor: '#3B82F6',
  },
  2: {
    name: 'Royal Purple',
    solid: '#7C3AED',
    textLight: 'text-violet-700',
    textDark: 'dark:text-violet-400',
    softBgLight: 'bg-violet-50',
    softBgDark: 'dark:bg-violet-500/10',
    borderLight: 'border-violet-200',
    borderDark: 'dark:border-violet-500/25',
    barClass: 'bg-violet-600 dark:bg-violet-500',
    dotColor: '#8B5CF6',
  },
  3: {
    name: 'Ocean Cyan',
    solid: '#0891B2',
    textLight: 'text-cyan-700',
    textDark: 'dark:text-cyan-400',
    softBgLight: 'bg-cyan-50',
    softBgDark: 'dark:bg-cyan-500/10',
    borderLight: 'border-cyan-200',
    borderDark: 'dark:border-cyan-500/25',
    barClass: 'bg-cyan-600 dark:bg-cyan-500',
    dotColor: '#06B6D4',
  },
  4: {
    name: 'Orchid Rose',
    solid: '#C026D3',
    textLight: 'text-fuchsia-700',
    textDark: 'dark:text-fuchsia-400',
    softBgLight: 'bg-fuchsia-50',
    softBgDark: 'dark:bg-fuchsia-500/10',
    borderLight: 'border-fuchsia-200',
    borderDark: 'dark:border-fuchsia-500/25',
    barClass: 'bg-fuchsia-600 dark:bg-fuchsia-500',
    dotColor: '#D946EF',
  },
  5: {
    name: 'Emerald',
    solid: '#059669',
    textLight: 'text-emerald-700',
    textDark: 'dark:text-emerald-400',
    softBgLight: 'bg-emerald-50',
    softBgDark: 'dark:bg-emerald-500/10',
    borderLight: 'border-emerald-200',
    borderDark: 'dark:border-emerald-500/25',
    barClass: 'bg-emerald-600 dark:bg-emerald-500',
    dotColor: '#10B981',
  },
  6: {
    name: 'Indigo',
    solid: '#4F46E5',
    textLight: 'text-indigo-700',
    textDark: 'dark:text-indigo-400',
    softBgLight: 'bg-indigo-50',
    softBgDark: 'dark:bg-indigo-500/10',
    borderLight: 'border-indigo-200',
    borderDark: 'dark:border-indigo-500/25',
    barClass: 'bg-indigo-600 dark:bg-indigo-500',
    dotColor: '#6366F1',
  },
  7: {
    name: 'Amber Gold',
    solid: '#D97706',
    textLight: 'text-amber-700',
    textDark: 'dark:text-amber-400',
    softBgLight: 'bg-amber-50',
    softBgDark: 'dark:bg-amber-500/10',
    borderLight: 'border-amber-200',
    borderDark: 'dark:border-amber-500/25',
    barClass: 'bg-amber-600 dark:bg-amber-500',
    dotColor: '#F59E0B',
  },
};

export const HERO_IMAGE_URL = heroDigitalMarketing;

export const MODULE_IMAGES: Record<number, string> = {
  1: moduleSocialMedia,
  2: moduleContentMarketing,
  3: moduleWebsiteMarketing,
  4: moduleVisualStorytelling,
  5: moduleSeoAnalytics,
};
