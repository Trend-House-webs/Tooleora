import type { ToolCategory } from '../types';

export interface CategoryTheme {
  label: string;
  shortLabel: string;
  accentHex: string;
  iconBoxClass: string;
  iconHoverClass: string;
  borderHoverClass: string;
  accentTextClass: string;
  subtleBadgeClass: string;
  tabActiveClass: string;
  dotColorClass: string;
}

export const CATEGORY_THEMES: Record<ToolCategory, CategoryTheme> = {
  image: {
    label: 'Image Tool',
    shortLabel: 'Image',
    accentHex: '#0866FF',
    iconBoxClass: 'bg-[#EFF5FF] text-[#0866FF]',
    iconHoverClass: 'group-hover:bg-[#0866FF] group-hover:text-white',
    borderHoverClass:
      'hover:border-[#0866FF]/60 hover:shadow-[0_8px_24px_rgba(8,102,255,0.08)]',
    accentTextClass: 'text-[#0866FF]',
    subtleBadgeClass: 'bg-[#EFF5FF] text-[#0866FF]',
    tabActiveClass: 'bg-[#0866FF] text-white shadow-xs',
    dotColorClass: 'bg-[#0866FF]',
  },
  pdf: {
    label: 'PDF Tool',
    shortLabel: 'PDF',
    accentHex: '#DC2626',
    iconBoxClass: 'bg-rose-50 text-rose-600',
    iconHoverClass: 'group-hover:bg-rose-600 group-hover:text-white',
    borderHoverClass:
      'hover:border-rose-400/70 hover:shadow-[0_8px_24px_rgba(225,29,72,0.08)]',
    accentTextClass: 'text-rose-600',
    subtleBadgeClass: 'bg-rose-50 text-rose-700',
    tabActiveClass: 'bg-rose-600 text-white shadow-xs',
    dotColorClass: 'bg-rose-600',
  },
  student: {
    label: 'Student Tool',
    shortLabel: 'Student',
    accentHex: '#7C3AED',
    iconBoxClass: 'bg-violet-50 text-violet-600',
    iconHoverClass: 'group-hover:bg-violet-600 group-hover:text-white',
    borderHoverClass:
      'hover:border-violet-400/70 hover:shadow-[0_8px_24px_rgba(124,58,237,0.08)]',
    accentTextClass: 'text-violet-600',
    subtleBadgeClass: 'bg-violet-50 text-violet-700',
    tabActiveClass: 'bg-violet-600 text-white shadow-xs',
    dotColorClass: 'bg-violet-600',
  },
  utility: {
    label: 'Daily Utility',
    shortLabel: 'Utility',
    accentHex: '#0D9488',
    iconBoxClass: 'bg-teal-50 text-teal-600',
    iconHoverClass: 'group-hover:bg-teal-600 group-hover:text-white',
    borderHoverClass:
      'hover:border-teal-400/70 hover:shadow-[0_8px_24px_rgba(13,148,136,0.08)]',
    accentTextClass: 'text-teal-600',
    subtleBadgeClass: 'bg-teal-50 text-teal-700',
    tabActiveClass: 'bg-teal-600 text-white shadow-xs',
    dotColorClass: 'bg-teal-600',
  },
  'student-utility': {
    label: 'Productivity Hub',
    shortLabel: 'Productivity',
    accentHex: '#4F46E5',
    iconBoxClass: 'bg-indigo-50 text-indigo-600',
    iconHoverClass: 'group-hover:bg-indigo-600 group-hover:text-white',
    borderHoverClass:
      'hover:border-indigo-400/70 hover:shadow-[0_8px_24px_rgba(79,70,229,0.08)]',
    accentTextClass: 'text-indigo-600',
    subtleBadgeClass: 'bg-indigo-50 text-indigo-700',
    tabActiveClass: 'bg-indigo-600 text-white shadow-xs',
    dotColorClass: 'bg-indigo-600',
  },
};

export function getCategoryTheme(category: ToolCategory): CategoryTheme {
  return CATEGORY_THEMES[category] || CATEGORY_THEMES.utility;
}
