import React, { useState } from 'react';
import { Calendar, PartyPopper, Sparkles, Star } from 'lucide-react';
import { SCHOOL_EVENTS, type SchoolEvent } from '../data/schoolData';
import { AdmissionBanner } from '../components/AdmissionBanner';
import { PageHero } from '../components/PageHero';
import { PageTitle } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';

const CATEGORIES: Array<'All' | SchoolEvent['category']> = [
  'All',
  'Cultural & Festival',
  'National Day',
  'School Tradition',
  'Creative & Annual',
];

const ACCENT_CARD: Record<SchoolEvent['accent'], { bg: string; badge: string; border: string }> = {
  yellow: {
    bg: 'bg-amber-50/75',
    badge: 'bg-brand-yellow text-brand-navy',
    border: 'border-amber-200',
  },
  blue: {
    bg: 'bg-blue-50/75',
    badge: 'bg-brand-blue text-white',
    border: 'border-blue-200',
  },
  green: {
    bg: 'bg-emerald-50/75',
    badge: 'bg-brand-green text-white',
    border: 'border-emerald-200',
  },
  sky: {
    bg: 'bg-sky-50/85',
    badge: 'bg-sky-500 text-white',
    border: 'border-sky-200',
  },
};

export const EventsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SchoolEvent['category']>('All');

  const filteredEvents =
    selectedCategory === 'All'
      ? SCHOOL_EVENTS
      : SCHOOL_EVENTS.filter((e) => e.category === selectedCategory);

  return (
    <div>
      <PageTitle
        title="Events & Celebrations"
        description="Explore Little Stars Preschool's year-round celebrations: Ganesh Chaturthi, Bhondla, Diwali, Gudi Padwa, Makar Sankranti, Republic Day, Independence Day, Birthdays, and Annual Day."
      />

      <PageHero
        badge="Year-Round Celebrations"
        title="Learning Traditions, Confidence & Joy Together"
        subtitle="At Little Stars, festivals and special days are meaningful learning moments—teaching culture, participation, stage confidence, sharing, and gratitude."
        currentPage="Events & Celebrations"
      />

      {/* Celebration Spotlight */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-[2.5rem] bg-amber-50 p-3.5 border-2 border-amber-200 shadow-md">
              <img
                src="/images/festival-celebration.jpg"
                alt="Little Stars children celebrating Indian festivals in traditional attire"
                className="w-full h-72 sm:h-80 object-cover rounded-[2rem]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs sm:text-sm font-bold">
              <PartyPopper className="w-4 h-4 text-amber-600" />
              <span>Why We Celebrate Every Milestone</span>
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-navy">
              Every Festival Sparks Curiosity &amp; Community Spirit
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Whether crafting eco-friendly rakhis and lanterns, singing traditional Bhondla songs,
              celebrating Bappa near Gundacha Ganpati, or cheering on a friend’s birthday, children
              experience traditions hands-on in a joyful, inclusive classroom.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 pt-1">
              {[
                'Builds stage & group confidence',
                'Introduces Indian culture & heritage',
                'Encourages sharing & friendship',
                'Includes creative crafts & music',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 p-3 rounded-2xl bg-sky-50 border border-sky-100 text-sm font-bold text-brand-navy"
                >
                  <Star className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Events Filter & Cards */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-sky-50/70 bg-star-pattern">
        <div className="max-w-7xl mx-auto space-y-10">
          <SectionHeader
            badge="Annual Celebration Calendar"
            title="Special Days & Celebrations at Little Stars"
            subtitle="Filter by celebration type to see how we weave joy, values, and learning across the academic year."
          />

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-brand-blue text-white shadow-md shadow-blue-200'
                    : 'bg-white text-brand-navy border border-sky-200 hover:bg-sky-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => {
              const style = ACCENT_CARD[event.accent];
              return (
                <article
                  key={event.id}
                  className={`card-playful rounded-[2rem] border-2 p-6 flex flex-col justify-between gap-4 shadow-sm ${style.bg} ${style.border}`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${style.badge}`}>
                        {event.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500">
                        <Calendar className="w-3.5 h-3.5" />
                        {event.seasonOrTiming}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-brand-navy">
                      {event.title}
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed">{event.description}</p>
                  </div>

                  <div className="pt-3 border-t border-white/80 flex items-center gap-2 text-xs font-bold text-brand-blue">
                    <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                    <span>What Children Learn: {event.learningOutcome}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <AdmissionBanner />
    </div>
  );
};
