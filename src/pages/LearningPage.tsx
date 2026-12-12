import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';
import { CORE_LEARNING_PILLARS, LEARNING_PAGE_MODULES } from '../data/schoolData';
import { COLOR_STYLES } from '../data/learningStyles';
import { AdmissionBanner } from '../components/AdmissionBanner';
import { LearningIcon } from '../components/LearningIcon';
import { PageHero } from '../components/PageHero';
import { PageTitle } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';

export const LearningPage: React.FC = () => {
  return (
    <div>
      <PageTitle
        title="Learning & Development"
        description="Discover how Little Stars Preschool nurtures language learning, mathematics, art, fine motor skills, physical education, logical thinking, social skills, prayers, and cultural values."
      />

      <PageHero
        badge="Holistic Early Childhood Learning"
        title="Nurturing Every Mind, Heart, and Little Hand"
        subtitle="At Little Stars, learning is playful, multi-sensory, and balanced—helping children grow academically, creatively, physically, emotionally, and culturally."
        currentPage="Learning & Development"
      />

      {/* Visual Highlight Scenes */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-7 items-stretch">
          <div className="card-playful rounded-[2.5rem] bg-sky-50 border-2 border-sky-100 hover:border-sky-300 p-4 shadow-sm flex flex-col">
            <img
              src="/media/events/ganpati-3.jpeg"
              alt="Children sculpting eco-friendly clay with teachers at Little Stars"
              className="w-full h-60 object-cover rounded-[2rem]"
            />
            <div className="p-4">
              <h3 className="font-display text-xl font-bold text-brand-navy">
                Hands-On Art, Craft &amp; Discovery
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Drawing, colouring, clay play, and wooden puzzles strengthen fine motor control and
                spark joyful imagination.
              </p>
            </div>
          </div>

          <div className="card-playful rounded-[2.5rem] bg-amber-50 border-2 border-amber-100 hover:border-amber-300 p-4 shadow-sm flex flex-col">
            <img
              src="/media/events/navratri-bhondla-3.jpeg"
              alt="Children and teachers enjoying rhythmic Bhondla circle movement and music"
              className="w-full h-60 object-cover rounded-[2rem]"
            />
            <div className="p-4">
              <h3 className="font-display text-xl font-bold text-brand-navy">
                Sensory, Movement &amp; Social Joy
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Music, action rhymes, group games, and caring teacher attention help children build
                coordination, friendship, and confidence.
              </p>
            </div>
          </div>

          <div className="card-playful rounded-[2.5rem] bg-emerald-50 border-2 border-emerald-100 hover:border-emerald-300 p-4 shadow-sm flex flex-col">
            <img
              src="/media/events/gurupournima-2.jpeg"
              alt="Little Stars toddlers praying together with folded hands"
              className="w-full h-60 object-cover rounded-[2rem]"
            />
            <div className="p-4">
              <h3 className="font-display text-xl font-bold text-brand-navy">
                Prayers, Values &amp; Cultural Roots
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Morning prayers, gratitude, good manners, and Indian festival celebrations nurture
                kind hearts and calm confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* All 10 Visual Learning Areas */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-sky-50/70 bg-star-pattern">
        <div className="max-w-7xl mx-auto space-y-12">
          <SectionHeader
            badge="10 Key Developmental Areas"
            title="How Little Stars Helps Your Child Grow"
            subtitle="Every school day blends joyful exploration across languages, numbers, art, movement, values, and culture."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LEARNING_PAGE_MODULES.map((area) => {
              const style = COLOR_STYLES[area.color];
              return (
                <div
                  key={area.id}
                  className={`card-playful rounded-[2rem] border-2 bg-white p-6 sm:p-7 shadow-sm ${style.border}`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${style.iconBg}`}
                    >
                      <LearningIcon name={area.iconName} className="w-7 h-7" />
                    </div>
                    <div className="space-y-2 flex-1">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                          {area.subtitle}
                        </span>
                        <h3 className="font-display text-2xl font-bold text-brand-navy">
                          {area.title}
                        </h3>
                      </div>
                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        {area.description}
                      </p>
                      <ul className="space-y-1.5 pt-2">
                        {area.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700"
                          >
                            <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6 Core Development Pillars Summary */}
      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto space-y-10">
          <SectionHeader
            badge="Curriculum Framework"
            title="Balanced Across Every Aspect of Childhood"
            subtitle="Our teachers ensure academic readiness goes hand-in-hand with emotional security, physical energy, and Indian values."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CORE_LEARNING_PILLARS.map((pillar) => {
              const style = COLOR_STYLES[pillar.color];
              return (
                <div
                  key={pillar.id}
                  className={`card-playful rounded-3xl border p-5 ${style.card} ${style.border}`}
                >
                  <div className="flex items-center gap-2.5 mb-2">
                    <Sparkles className="w-4 h-4 text-brand-blue" />
                    <h4 className="font-display text-lg font-bold text-brand-navy">{pillar.title}</h4>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {pillar.items.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2.5 py-1 rounded-full text-xs font-bold border ${style.pill}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <AdmissionBanner />
    </div>
  );
};
