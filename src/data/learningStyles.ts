import type { LearningArea } from '../data/schoolData';

export const COLOR_STYLES: Record<
  LearningArea['color'],
  { card: string; iconBg: string; pill: string; border: string }
> = {
  blue: {
    card: 'bg-blue-50/75 hover:bg-blue-50',
    iconBg: 'bg-brand-blue text-white',
    pill: 'bg-white text-brand-blue border-blue-200',
    border: 'border-blue-200/80',
  },
  sky: {
    card: 'bg-sky-50/85 hover:bg-sky-50',
    iconBg: 'bg-sky-500 text-white',
    pill: 'bg-white text-sky-700 border-sky-200',
    border: 'border-sky-200/80',
  },
  yellow: {
    card: 'bg-amber-50/85 hover:bg-amber-50',
    iconBg: 'bg-brand-yellow text-brand-navy',
    pill: 'bg-white text-amber-800 border-amber-200',
    border: 'border-amber-200/80',
  },
  green: {
    card: 'bg-emerald-50/85 hover:bg-emerald-50',
    iconBg: 'bg-brand-green text-white',
    pill: 'bg-white text-emerald-800 border-emerald-200',
    border: 'border-emerald-200/80',
  },
  indigo: {
    card: 'bg-indigo-50/75 hover:bg-indigo-50',
    iconBg: 'bg-indigo-600 text-white',
    pill: 'bg-white text-indigo-700 border-indigo-200',
    border: 'border-indigo-200/80',
  },
  orange: {
    card: 'bg-orange-50/80 hover:bg-orange-50',
    iconBg: 'bg-orange-500 text-white',
    pill: 'bg-white text-orange-800 border-orange-200',
    border: 'border-orange-200/80',
  },
};
