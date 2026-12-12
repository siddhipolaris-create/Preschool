import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Sparkles } from 'lucide-react';
import { StarMascot, WaveDivider } from './PlayfulIllustrations';

interface PageHeroProps {
  badge: string;
  title: string;
  subtitle: string;
  currentPage: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  badge,
  title,
  subtitle,
  currentPage,
}) => {
  return (
    <section className="bg-gradient-to-br from-brand-navy via-brand-blue to-sky-400 text-white relative overflow-hidden">
      {/* Decorative soft bubbles */}
      <div className="absolute -top-12 right-10 w-44 h-44 rounded-full bg-white/10" aria-hidden="true" />
      <div className="absolute bottom-8 left-8 w-24 h-24 rounded-full bg-brand-yellow/20" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-14 sm:pb-12 relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <nav className="flex items-center gap-1.5 text-xs sm:text-sm text-sky-100 font-semibold" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-brand-yellow transition-colors">
                Home
              </Link>
              <ChevronRight className="w-4 h-4 text-sky-200" />
              <span className="text-brand-yellow">{currentPage}</span>
            </nav>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 border border-white/25 text-brand-yellow text-xs sm:text-sm font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{badge}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              {title}
            </h1>
            <p className="text-sky-50 text-base sm:text-lg leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          </div>

          <div className="hidden md:flex items-center justify-center bg-white/15 backdrop-blur-sm rounded-[2rem] p-3 border border-white/25 shrink-0 shadow-lg hover:scale-105 transition-transform">
            <StarMascot className="w-24 h-24 rounded-2xl animate-float-slow" />
          </div>
        </div>
      </div>

      <WaveDivider fillClass="fill-white" />
    </section>
  );
};
