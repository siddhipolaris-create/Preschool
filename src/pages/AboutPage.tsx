import React from 'react';
import { CheckCircle2, Compass, Heart, Phone, Sparkles, Target, Users } from 'lucide-react';
import { SCHOOL_INFO, TEAM_MEMBERS } from '../data/schoolData';
import { AdmissionBanner } from '../components/AdmissionBanner';
import { PageHero } from '../components/PageHero';
import { PageTitle } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';

export const AboutPage: React.FC = () => {
  return (
    <div>
      <PageTitle
        title="About Us"
        description="Learn about Little Stars Preschool's philosophy, mission, vision, small-group personal attention, and our caring team of 4 teachers and 2 helpers."
      />

      <PageHero
        badge="About Little Stars Preschool"
        title="Where Every Child Is Valued, Loved, and Nurtured"
        subtitle="We believe early education is not about crowded classrooms or rushing children—it is about meaningful relationships, gentle guidance, and joyful growth."
        currentPage="About Us"
      />

      {/* Intro & Philosophy */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-100 text-brand-blue text-xs sm:text-sm font-bold">
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
              <span>Quality Over Quantity</span>
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-navy leading-tight">
              “{SCHOOL_INFO.philosophyQuote}”
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Little Stars Preschool in <strong>Kasba Peth, Pune</strong> was built with a heartfelt
              purpose: to give young children a warm, homely, and inspiring first school experience.
              Unlike large commercial preschool chains, our aim is <strong>not</strong> to expand into
              huge premises or increase student numbers.
            </p>
            <p className="text-slate-600 text-base leading-relaxed">
              Instead, we stay intentionally close-knit so our teachers know every child’s smile,
              learning pace, curiosity, strengths, and emotional needs personally.
            </p>

            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {[
                'Personal attention for every child',
                'Meaningful teacher-child relationships',
                'Balanced academics, play & values',
                'Warm, non-commercial environment',
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2.5 p-3 rounded-2xl bg-sky-50 border border-sky-100 text-sm font-bold text-brand-navy"
                >
                  <CheckCircle2 className="w-5 h-5 text-brand-green shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[2.5rem] bg-sky-50 p-4 border-2 border-sky-100 shadow-lg">
              <img
                src="/media/events/navratri-bhondla-4.jpeg"
                alt="Teachers and children holding hands in a joyful circle at Little Stars Preschool"
                className="w-full h-80 sm:h-96 object-cover rounded-[2rem]"
              />
              <div className="mt-4 px-4 py-3 rounded-2xl bg-white border border-sky-100 flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-bold text-brand-navy">Our Nurturing Approach</span>
                <span className="text-brand-green font-bold">Age Groups: 1 Yr 9M – 6 Years</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-sky-50/70 bg-star-pattern">
        <div className="max-w-6xl mx-auto space-y-10">
          <SectionHeader
            badge="Mission & Vision"
            title="Guided by Love, Patience, and Purpose"
            subtitle="Everything we do at Little Stars centers on helping little minds grow confidently at their own joyful pace."
          />

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-[2.5rem] p-8 sm:p-10 border-2 border-blue-100 shadow-sm space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-brand-blue text-white flex items-center justify-center shadow-sm">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-brand-navy">
                Our Mission
              </h3>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {SCHOOL_INFO.mission}
              </p>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 sm:p-10 border-2 border-amber-200 shadow-sm space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-brand-yellow text-brand-navy flex items-center justify-center shadow-sm">
                <Compass className="w-7 h-7" />
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-brand-navy">
                Our Vision
              </h3>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {SCHOOL_INFO.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Approach & Commitment */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto space-y-12">
          <SectionHeader
            badge="Our Commitment"
            title="How We Care for Every Little Star"
            subtitle="From day one, parents experience open communication, warmth, and genuine care for their child’s overall development."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Child-Paced Learning',
                desc: 'Every child blooms differently. Our teachers observe, encourage, and adapt activities gently without pressure or comparison.',
                color: 'bg-sky-50 border-sky-200',
              },
              {
                title: 'All-Round Development',
                desc: 'We weave together English, Hindi, Marathi, math, art, physical play, logical thinking, social habits, prayers, and cultural traditions.',
                color: 'bg-amber-50 border-amber-200',
              },
              {
                title: 'Close Parent Partnership',
                desc: 'Parents can speak directly with our teachers anytime. Meaningful trust between home and school helps children thrive.',
                color: 'bg-emerald-50 border-emerald-200',
              },
            ].map((card) => (
              <div
                key={card.title}
                className={`rounded-[2rem] border-2 p-7 space-y-3 card-playful ${card.color}`}
              >
                <Sparkles className="w-6 h-6 text-brand-blue" />
                <h3 className="font-display text-xl font-bold text-brand-navy">{card.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teachers & Team */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-sky-50/60">
        <div className="max-w-7xl mx-auto space-y-12">
          <SectionHeader
            badge="Our Caring Team"
            title="4 Teachers & 2 Loving Helpers"
            subtitle="Our dedicated team forms the heart of Little Stars, nurturing every child with patience, warmth, and close personal attention."
          />

          <div className="bg-white rounded-[2.5rem] border-2 border-sky-100 p-4 sm:p-6 shadow-md max-w-4xl mx-auto">
            <div className="rounded-[2rem] overflow-hidden bg-sky-50">
              <img
                src="/media/school/team-group.jpeg"
                alt="Little Stars Preschool team of 4 dedicated teachers and 2 caring helpers"
                className="w-full h-64 sm:h-96 object-cover object-top"
              />
            </div>
            <div className="pt-4 px-2 flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-display font-bold text-brand-navy text-base sm:text-lg">
                Meet the Little Stars Family — 4 Teachers &amp; 2 Caring Helpers
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                Warm, Homely Care
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-[2rem] border-2 border-sky-100 p-6 shadow-sm flex flex-col justify-between space-y-4 card-playful"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.color} text-white font-display font-bold text-xl flex items-center justify-center shadow-sm shrink-0`}
                  >
                    {member.initials}
                  </div>
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-sky-100 text-brand-blue mb-1">
                      {member.category}
                    </span>
                    <h3 className="font-display text-xl font-bold text-brand-navy">
                      {member.title}
                    </h3>
                    <p className="text-xs font-semibold text-slate-500">{member.role}</p>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">{member.bioPlaceholder}</p>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-400 italic">{member.photoPlaceholderNote}</span>
                  {member.contactPhone && (
                    <a
                      href={`tel:+91${member.contactPhone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1 font-bold text-brand-blue hover:underline"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {member.contactPhone}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl border border-sky-200 p-5 flex items-center justify-center gap-3 text-sm text-slate-600 max-w-2xl mx-auto text-center">
            <Users className="w-5 h-5 text-brand-blue shrink-0" />
            <span>{SCHOOL_INFO.staffSummary.description}</span>
          </div>
        </div>
      </section>

      <AdmissionBanner />
    </div>
  );
};
