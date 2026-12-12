import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarHeart,
  CheckCircle2,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  CORE_LEARNING_PILLARS,
  GALLERY_ITEMS,
  PROGRAMS,
  SCHOOL_EVENTS,
  SCHOOL_INFO,
  buildWhatsAppLink,
} from '../data/schoolData';
import { COLOR_STYLES } from '../data/learningStyles';
import { AdmissionBanner } from '../components/AdmissionBanner';
import { LearningIcon } from '../components/LearningIcon';
import { PageTitle } from '../components/PageMeta';
import {
  InstagramIcon,
  PencilBuddy,
  RainbowCloudDecor,
  StarMascot,
  WaveDivider,
  YouTubeIcon,
} from '../components/PlayfulIllustrations';
import { SectionHeader } from '../components/SectionHeader';

const PROGRAM_BADGE_STYLES: Record<string, string> = {
  sky: 'bg-sky-100 text-sky-800 border-sky-200',
  yellow: 'bg-amber-100 text-amber-900 border-amber-200',
  blue: 'bg-blue-100 text-brand-blue border-blue-200',
  green: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  amber: 'bg-orange-100 text-orange-800 border-orange-200',
};

export const HomePage: React.FC = () => {
  const featuredEvents = SCHOOL_EVENTS.slice(0, 8);
  const featuredIds = new Set([
    'gal-school-1',
    'gal-team-1',
    'gal-first-day-1',
    'gal-ganpati-3',
    'gal-bhondla-3',
    'gal-diwali-1',
    'gal-makar-2',
    'gal-shiv-1',
  ]);
  const featuredGallery = GALLERY_ITEMS.filter((item) => featuredIds.has(item.id));

  return (
    <div>
      <PageTitle
        title="Home"
        description="Little Stars Preschool – Learn with Fun in Kasba Peth, Pune. Personal attention for Play Group, Mini KG, Junior KG, Senior KG, and Activity Centre."
      />

      {/* 1. HERO SECTION */}
      <section className="bg-gradient-to-br from-brand-navy via-brand-blue to-sky-400 text-white relative overflow-hidden">
        {/* Decorative floating elements */}
        <div className="absolute top-10 left-8 w-24 h-24 rounded-full bg-white/10 blur-xs" aria-hidden="true" />
        <div className="absolute bottom-20 right-12 w-40 h-40 rounded-full bg-brand-yellow/15" aria-hidden="true" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 relative z-10">
          {/* Prominent Full-Width Hero School Banner */}
          <div className="max-w-5xl mx-auto mb-8 sm:mb-10 rounded-3xl overflow-hidden border-2 border-white/40 shadow-2xl bg-brand-navy transition-transform duration-300 hover:scale-[1.01]">
            <img
              src="/images/little-stars-banner.png"
              alt="Little Stars – Learn with fun"
              className="w-full h-auto block"
            />
          </div>

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-5">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.12] tracking-tight">
                {SCHOOL_INFO.heroHeadline}
              </h1>

              <p className="text-sky-50 text-base sm:text-xl leading-relaxed max-w-2xl">
                {SCHOOL_INFO.heroSupportingText}
              </p>

              {/* Age & Board Highlight Pills */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-green text-white text-xs sm:text-sm font-bold shadow-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  Preschool: {SCHOOL_INFO.preschoolAgeRange}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white text-brand-navy text-xs sm:text-sm font-bold shadow-sm">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  Activity Centre: {SCHOOL_INFO.activityCentreAgeRange}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-900/60 border border-sky-200/30 text-sky-100 text-xs sm:text-sm font-semibold">
                  <Users className="w-4 h-4 text-brand-yellow" />
                  4 Teachers &amp; 2 Caring Helpers
                </span>
              </div>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-3">
                <Link
                  to="/admissions"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-brand-yellow hover:bg-amber-300 text-brand-navy font-display font-bold text-base sm:text-lg shadow-xl shadow-blue-950/20 transition-transform hover:-translate-y-0.5"
                >
                  <span>Enquire for Admission</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white/15 hover:bg-white/25 text-white border-2 border-white/40 font-display font-bold text-base sm:text-lg transition-colors"
                >
                  <span>Explore Our School</span>
                </Link>
              </div>
            </div>

            {/* Hero Visual Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative bg-white/15 backdrop-blur-sm p-3 sm:p-4 rounded-[2.5rem] border-2 border-white/30 shadow-2xl transition-transform duration-300 hover:-translate-y-1">
                <img
                  src="/media/school/students-group-1.jpeg"
                  alt="Smiling Little Stars Preschool students gathered in front of our colourful school backdrop"
                  className="w-full h-64 sm:h-80 lg:h-[22rem] object-cover rounded-[2rem]"
                />

                {/* Floating Star Mascot Badge */}
                <div className="absolute -top-6 -left-4 sm:-left-6 bg-white rounded-3xl p-2 shadow-xl border-2 border-amber-200 flex items-center gap-2.5 animate-float-gentle">
                  <StarMascot className="w-12 h-12 rounded-2xl" />
                  <div className="pr-2 hidden sm:block">
                    <div className="font-display font-bold text-brand-navy text-sm leading-tight">
                      Learn with Fun!
                    </div>
                    <div className="text-xs font-semibold text-brand-green">Personal Attention</div>
                  </div>
                </div>

                {/* Floating Location Pill */}
                <div className="mt-3 bg-white text-brand-navy rounded-2xl px-4 py-2.5 flex items-center justify-between gap-2 shadow-sm">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
                    <MapPin className="w-4 h-4 text-brand-blue shrink-0" />
                    <span>Kasba Peth, Near Gundacha Ganpati, Pune – 11</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <WaveDivider fillClass="fill-white" />
      </section>

      {/* 2. INTRODUCTION & PHILOSOPHY BANNER */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="card-playful rounded-[2.5rem] bg-gradient-to-r from-sky-50 via-white to-amber-50 border-2 border-sky-100 hover:border-sky-200 p-7 sm:p-12 shadow-sm relative overflow-hidden">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs sm:text-sm font-bold">
                  <HeartHandshake className="w-4 h-4 text-amber-600" />
                  <span>Our Core Philosophy — Quality Over Quantity</span>
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-brand-navy leading-snug">
                  “{SCHOOL_INFO.philosophyQuote}”
                </h2>
                <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                  At Little Stars, our goal is never to expand into crowded batches or commercial numbers.
                  We focus wholeheartedly on <strong>each child’s individual development</strong>, curiosity,
                  comfort, and values—nurturing little learners in a warm, small-group environment where
                  every child is truly known and loved.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-brand-blue font-display font-bold hover:underline"
                  >
                    <span>Read Our Mission, Vision &amp; Story</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col items-center justify-center text-center bg-white rounded-3xl p-6 border border-sky-100 shadow-sm card-playful">
                <div className="flex items-center justify-center gap-3">
                  <PencilBuddy className="w-14 h-24 animate-float-slow" />
                  <RainbowCloudDecor className="w-36 h-24" />
                </div>
                <p className="mt-3 font-display font-bold text-brand-navy text-lg">
                  {SCHOOL_INFO.coreMessage}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROGRAMS OFFERED */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-sky-50/70 bg-star-pattern">
        <div className="max-w-7xl mx-auto space-y-12">
          <SectionHeader
            badge="Programs Offered"
            title="Joyful Programs for Every Early Milestone"
            subtitle="From first social steps at our Activity Centre to confident school readiness in Senior KG, every stage blends play, care, and purposeful discovery."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROGRAMS.map((program) => (
              <div
                key={program.id}
                className="card-playful bg-white rounded-[2rem] border-2 border-sky-100 p-6 shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="relative h-44 rounded-2xl overflow-hidden bg-sky-100">
                    <img
                      src={program.image}
                      alt={`${program.name} activities at Little Stars Preschool`}
                      className="w-full h-full object-cover"
                    />
                    <span
                      className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold border ${PROGRAM_BADGE_STYLES[program.accentColor]
                        }`}
                    >
                      Age: {program.ageGroup}
                    </span>
                  </div>

                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-brand-blue mb-1">
                      {program.badge}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-brand-navy">
                      {program.name}{' '}
                      <span className="text-lg font-semibold text-sky-700">
                        ({program.marathiName})
                      </span>
                    </h3>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed">{program.shortDesc}</p>

                  <ul className="space-y-1.5 pt-1">
                    {program.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    to="/programs"
                    className="text-sm font-bold text-brand-blue hover:text-brand-navy inline-flex items-center gap-1"
                  >
                    <span>Program Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/admissions"
                    className="px-4 py-2 rounded-full bg-amber-100 hover:bg-brand-yellow text-brand-navy font-bold text-xs transition-colors"
                  >
                    Enquire Now
                  </Link>
                </div>
              </div>
            ))}

            {/* Special Staff & Attention Card to balance the 3-column grid */}
            <div className="card-playful bg-gradient-to-br from-brand-navy to-brand-blue text-white rounded-[2rem] p-7 shadow-md flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-brand-yellow text-brand-navy flex items-center justify-center shadow-sm">
                  <Users className="w-7 h-7" />
                </div>
                <h3 className="font-display text-2xl font-bold">
                  Small Batches, Big Personal Care
                </h3>
                <p className="text-sky-100 text-sm leading-relaxed">
                  With <strong>4 loving Teachers</strong> and <strong>2 caring Helpers</strong>, every
                  child receives attentive guidance, gentle encouragement, and a safe, homely
                  atmosphere throughout the day.
                </p>
                <div className="bg-white/10 rounded-2xl p-4 space-y-2 border border-white/15 text-sm">
                  <div className="font-bold text-brand-yellow">Need help choosing a program?</div>
                  <p className="text-xs text-sky-100">
                    Speak directly with Mugdha Teacher or Prajakta Teacher for age-group guidance.
                  </p>
                </div>
              </div>

              <div className="pt-6 flex flex-wrap gap-2.5">
                <Link
                  to="/admissions"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-brand-yellow hover:bg-amber-300 text-brand-navy font-display font-bold text-sm"
                >
                  <span>Enquire for Admission</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LEARNING & DEVELOPMENT HIGHLIGHTS */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto space-y-12">
          <SectionHeader
            badge="Holistic Development"
            title="Six Pillars of Joyful Learning"
            subtitle="We nurture every dimension of your child's growth—academics, creativity, movement, thinking skills, emotions, and Indian cultural values."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_LEARNING_PILLARS.map((pillar) => {
              const style = COLOR_STYLES[pillar.color];
              return (
                <div
                  key={pillar.id}
                  className={`card-playful rounded-[2rem] border-2 p-6 transition-colors ${style.card} ${style.border}`}
                >
                  <div className="flex items-center gap-3.5 mb-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${style.iconBg}`}>
                      <LearningIcon name={pillar.iconName} className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-brand-navy">
                        {pillar.title}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500">{pillar.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4">{pillar.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {pillar.items.map((item) => (
                      <span
                        key={item}
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${style.pill}`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              to="/learning"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-blue hover:bg-brand-navy text-white font-display font-bold text-base shadow-md transition-transform hover:-translate-y-0.5"
            >
              <span>Explore All 10 Learning Areas</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. WHY PARENTS CHOOSE LITTLE STARS */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-amber-50/70 to-sky-50/70">
        <div className="max-w-7xl mx-auto space-y-12">
          <SectionHeader
            badge="Trusted by Kasba Peth Parents"
            title="Why Parents Choose Little Stars"
            subtitle="A loving, non-commercial neighborhood preschool where your child's comfort, happiness, and steady growth always come first."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: HeartHandshake,
                title: 'Personal Attention',
                desc: 'We intentionally keep focus on each child’s strengths, pace, and needs rather than chasing student numbers.',
                bg: 'bg-blue-600',
              },
              {
                icon: Users,
                title: '4 Teachers & 2 Helpers',
                desc: 'Warm, experienced caregivers who greet every little star by name and nurture confidence with patience.',
                bg: 'bg-brand-yellow text-brand-navy',
              },
              {
                icon: Sparkles,
                title: 'Values & Culture',
                desc: 'Daily prayers, good manners, sharing, and lively Indian festival celebrations build strong character.',
                bg: 'bg-brand-green',
              },
              {
                icon: ShieldCheck,
                title: 'Safe & Joyful Space',
                desc: 'Child-friendly classrooms in Kasba Peth, near Gundacha Ganpati, designed for playful discovery.',
                bg: 'bg-sky-500',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="card-playful bg-white rounded-[2rem] p-6 border-2 border-white shadow-sm space-y-3"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-sm ${item.bg}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-brand-navy">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. EVENTS & CELEBRATIONS PREVIEW */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <SectionHeader
              align="left"
              badge="Events & Celebrations"
              title="Every Celebration Is a Joyful Lesson"
              subtitle="From welcoming new students and classroom birthdays to Ganesh Chaturthi, Bhondla, Diwali, and Annual Day—celebrations build confidence, teamwork, and cultural pride."
            />

            <div className="card-playful rounded-[2rem] overflow-hidden border-2 border-amber-100 hover:border-amber-300 shadow-md">
              <img
                src="/media/events/janmashtami-3.jpeg"
                alt="Little Stars children dressed in traditional Krishna and Radha attire celebrating Janmashtami"
                className="w-full h-64 object-cover"
              />
            </div>

            <Link
              to="/events"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-yellow hover:bg-amber-300 text-brand-navy font-display font-bold text-sm shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <CalendarHeart className="w-4 h-4" />
              <span>View All 16+ School Celebrations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {featuredEvents.map((ev) => (
              <div
                key={ev.id}
                className="card-playful p-4 rounded-2xl bg-sky-50/70 border border-sky-100 hover:bg-sky-50 hover:border-sky-300 transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-xs font-bold text-brand-blue">{ev.category}</span>
                  <span className="text-[11px] font-semibold text-slate-500">{ev.seasonOrTiming}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-brand-navy">{ev.title}</h3>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">{ev.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PHOTO & YOUTUBE GALLERY PREVIEW */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-sky-50/70">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <SectionHeader
              align="left"
              badge="School Moments"
              title="Inside Our Happy Classrooms"
              subtitle="Moments of joy, creativity, and cultural celebrations captured across our Little Stars classrooms."
            />
            <div className="flex flex-wrap gap-3">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-brand-blue text-white font-display font-bold text-sm hover:bg-brand-navy transition-colors"
              >
                <span>Open Full Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={SCHOOL_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-red-600 text-white font-display font-bold text-sm hover:bg-red-700 transition-all hover:-translate-y-0.5"
              >
                <YouTubeIcon className="w-4 h-4" />
                <span>YouTube Channel</span>
              </a>
              <a
                href={SCHOOL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 text-white font-display font-bold text-sm hover:brightness-110 transition-all hover:-translate-y-0.5"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredGallery.map((item) => (
              <Link
                key={item.id}
                to="/gallery"
                className="group bg-white rounded-3xl overflow-hidden border-2 border-sky-100 shadow-sm card-playful"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute bottom-2.5 left-2.5 px-3 py-1 rounded-full bg-white/90 text-brand-navy text-xs font-bold">
                    {item.category}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-display font-bold text-brand-navy text-base">{item.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{item.caption}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. QUICK CONTACT & ADMISSION CTA */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          {SCHOOL_INFO.contacts.map((person) => (
            <div
              key={person.id}
              className="card-playful rounded-3xl bg-sky-50 border-2 border-sky-100 hover:border-sky-300 p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                  Speak with Us Directly
                </div>
                <h3 className="font-display text-2xl font-bold text-brand-navy mt-1">
                  {person.name}
                </h3>
                <p className="text-sm text-slate-600">{person.role}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href={person.phoneHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-brand-blue text-white font-bold text-sm hover:bg-brand-navy transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>{person.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppLink(
                    person.whatsappNumber,
                    `Hello ${person.name}, I would like to enquire about Little Stars Preschool.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-brand-green text-white font-bold text-sm hover:bg-green-700 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          ))}

          <div className="card-playful rounded-3xl bg-amber-50 border-2 border-amber-200 hover:border-amber-300 p-6 flex flex-col justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-amber-800">
                School Location
              </div>
              <h3 className="font-display text-2xl font-bold text-brand-navy mt-1">
                Kasba Peth, Pune
              </h3>
              <p className="text-sm text-slate-700 mt-1">{SCHOOL_INFO.address}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-brand-navy text-white font-bold text-sm hover:bg-brand-blue transition-colors"
              >
                <MapPin className="w-4 h-4 text-brand-yellow" />
                <span>View Map &amp; Contact</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AdmissionBanner />
    </div>
  );
};
