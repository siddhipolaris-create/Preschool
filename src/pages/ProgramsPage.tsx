import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarClock, CheckCircle2, Info, Sparkles } from 'lucide-react';
import { PROGRAMS, SCHOOL_INFO } from '../data/schoolData';
import { AdmissionBanner } from '../components/AdmissionBanner';
import { PageHero } from '../components/PageHero';
import { PageTitle } from '../components/PageMeta';

const ACCENT_MAP = {
  sky: {
    border: 'border-sky-200',
    badge: 'bg-sky-100 text-sky-800',
    button: 'bg-sky-600 hover:bg-sky-700 text-white',
  },
  yellow: {
    border: 'border-amber-200',
    badge: 'bg-amber-100 text-amber-900',
    button: 'bg-brand-yellow hover:bg-amber-300 text-brand-navy',
  },
  blue: {
    border: 'border-blue-200',
    badge: 'bg-blue-100 text-brand-blue',
    button: 'bg-brand-blue hover:bg-brand-navy text-white',
  },
  green: {
    border: 'border-emerald-200',
    badge: 'bg-emerald-100 text-emerald-800',
    button: 'bg-brand-green hover:bg-green-700 text-white',
  },
  amber: {
    border: 'border-orange-200',
    badge: 'bg-orange-100 text-orange-800',
    button: 'bg-orange-500 hover:bg-orange-600 text-white',
  },
};

export const ProgramsPage: React.FC = () => {
  return (
    <div>
      <PageTitle
        title="Programs"
        description="Explore Little Stars Preschool programs: Play Group (शिशुगट), Mini KG (बालवाडी), Junior KG (छोटा गट), Senior KG (मोठा गट), and Activity Centre (Monthly Basis)."
      />

      <PageHero
        badge="Age-Appropriate Programs"
        title="Programs Designed for Joyful Early Growth"
        subtitle={`Preschool programs for ages ${SCHOOL_INFO.preschoolAgeRange} and a flexible Monthly Activity Centre for ages ${SCHOOL_INFO.activityCentreAgeRange}.`}
        currentPage="Programs"
      />

      {/* Quick Program Jump Bar */}
      <section className="py-6 px-4 sm:px-6 lg:px-8 bg-white border-b border-sky-100">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-2.5">
          {PROGRAMS.map((prog) => (
            <a
              key={prog.id}
              href={`#${prog.id}`}
              className="px-4 py-2 rounded-full bg-sky-50 hover:bg-brand-blue hover:text-white text-brand-navy font-bold text-xs sm:text-sm border border-sky-200 transition-colors"
            >
              {prog.name} ({prog.marathiName})
            </a>
          ))}
        </div>
      </section>

      {/* Program Sections */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-sky-50/50 bg-star-pattern">
        <div className="max-w-6xl mx-auto space-y-10">
          {PROGRAMS.map((prog, index) => {
            const style = ACCENT_MAP[prog.accentColor];
            const isEven = index % 2 === 0;

            return (
              <article
                key={prog.id}
                id={prog.id}
                className={`card-playful scroll-mt-28 bg-white rounded-[2.5rem] border-2 ${style.border} p-6 sm:p-10 shadow-sm`}
              >
                <div className="grid lg:grid-cols-12 gap-8 items-center">
                  <div className={`lg:col-span-5 ${!isEven ? 'lg:order-2' : ''}`}>
                    <div className="relative rounded-3xl overflow-hidden bg-sky-100 border border-sky-100">
                      <img
                        src={prog.image}
                        alt={`${prog.name} at Little Stars Preschool`}
                        className="w-full h-64 sm:h-72 object-cover"
                      />
                      <div className="absolute bottom-3 left-3 right-3 bg-white/90 backdrop-blur-sm px-3.5 py-2 rounded-2xl text-[11px] font-semibold text-slate-600">
                        {prog.photoStatus}
                      </div>
                    </div>
                  </div>

                  <div className={`lg:col-span-7 space-y-4 ${!isEven ? 'lg:order-1' : ''}`}>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className={`px-3.5 py-1 rounded-full text-xs font-bold ${style.badge}`}>
                        {prog.badge}
                      </span>
                      <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                        Age Group: {prog.ageGroup}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-navy">
                        {prog.name}
                      </h2>
                      <p className="font-display text-xl font-semibold text-brand-blue mt-0.5">
                        {prog.marathiName}
                      </p>
                    </div>

                    <p className="text-slate-700 text-base leading-relaxed font-medium">
                      {prog.shortDesc}
                    </p>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                      {prog.fullDesc}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
                      {prog.highlights.map((h) => (
                        <div
                          key={h}
                          className="flex items-start gap-2 p-2.5 rounded-2xl bg-sky-50/70 text-sm text-slate-700"
                        >
                          <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <CalendarClock className="w-4 h-4 text-brand-blue shrink-0" />
                        <span>{prog.scheduleNote}</span>
                      </div>

                      <Link
                        to="/admissions"
                        className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-display font-bold text-sm shadow-sm transition-transform hover:-translate-y-0.5 ${style.button}`}
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Enquire for {prog.name}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Note regarding refining details later */}
          <div className="rounded-3xl bg-white border-2 border-sky-200 p-6 flex items-start gap-3.5 text-sm text-slate-600">
            <Info className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
            <div>
              <strong className="text-brand-navy">Note for Parents &amp; School Updates:</strong>{' '}
              Detailed daily schedules, batch timings, and specific syllabus notes can be refined
              here as soon as the school provides additional curriculum details. Feel free to call{' '}
              <a href={SCHOOL_INFO.contacts[0].phoneHref} className="text-brand-blue font-bold underline">
                {SCHOOL_INFO.contacts[0].name}
              </a>{' '}
              or{' '}
              <a href={SCHOOL_INFO.contacts[1].phoneHref} className="text-brand-blue font-bold underline">
                {SCHOOL_INFO.contacts[1].name}
              </a>{' '}
              for immediate guidance.
            </div>
          </div>
        </div>
      </section>

      <AdmissionBanner />
    </div>
  );
};
