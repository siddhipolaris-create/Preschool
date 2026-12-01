import React from 'react';
import { Sparkles } from 'lucide-react';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  light?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  subtitle,
  align = 'center',
  light = false,
}) => {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`max-w-3xl flex flex-col gap-3 ${alignment}`}>
      {badge && (
        <span
          className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold tracking-wide ${
            light
              ? 'bg-white/20 text-brand-yellow border border-white/25'
              : 'bg-sky-100 text-brand-blue border border-sky-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{badge}</span>
        </span>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl font-bold leading-tight ${
          light ? 'text-white' : 'text-brand-navy'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base sm:text-lg leading-relaxed ${
            light ? 'text-sky-100' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
