import React, { useEffect, useState } from 'react';
import {
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  PartyPopper,
  Play,
  PlayCircle,
  Sparkles,
  Star,
  X,
  ZoomIn,
} from 'lucide-react';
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
  const [activeEvent, setActiveEvent] = useState<SchoolEvent | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<{
    src: string;
    title: string;
    youtubeEmbedUrl?: string;
    externalUrl?: string;
  } | null>(null);

  const closeEventModal = () => {
    setLightboxIndex(null);
    setActiveVideo(null);
    setActiveEvent(null);
  };

  useEffect(() => {
    if (!activeEvent) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeVideo) {
          setActiveVideo(null);
        } else if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          closeEventModal();
        }
      } else if (lightboxIndex !== null && activeEvent.photos && activeEvent.photos.length > 1) {
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % activeEvent.photos!.length
          );
        } else if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + activeEvent.photos!.length) % activeEvent.photos!.length
          );
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeEvent, lightboxIndex, activeVideo]);

  const filteredEvents =
    selectedCategory === 'All'
      ? SCHOOL_EVENTS
      : SCHOOL_EVENTS.filter((e) => e.category === selectedCategory);

  return (
    <div>
      <PageTitle
        title="Events & Celebrations"
        description="Explore Little Stars Preschool's Academic Year celebrations from June to March: First Day of School, Yoga Day, Ashadhi Ekadashi, Gurupournima, Rakhi, Janmashtami, Teachers Day, Ganpati, Navratri Bhondla, Dasra, Diwali, Makar Sankrant, Shiv Jayanti, and Gudhi Padwa."
      />

      <PageHero
        badge="Academic Year: June to March"
        title="Learning Traditions, Confidence & Joy Together"
        subtitle="At Little Stars, festivals and special days follow our joyful June-to-March academic calendar—teaching culture, participation, stage confidence, sharing, and gratitude."
        currentPage="Events & Celebrations"
      />

      {/* Celebration Spotlight */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <div className="rounded-[2.5rem] bg-amber-50 p-3.5 border-2 border-amber-200 shadow-md">
              <img
                src="/media/events/ashadhi-ekadashi-2.jpeg"
                alt="Little Stars children celebrating Ashadhi Ekadashi in traditional attire"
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
              From welcoming little ones on their First Day of School in June through Yoga Day,
              Ashadhi Ekadashi, Nag Panchami, Independence Day, Rakhi, Diwali, and Shiv Jayanti to
              Gudhi Padwa in March, children experience traditions hands-on in a joyful, inclusive
              classroom.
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
            badge="Academic Year Calendar (June – March)"
            title="Special Days & Celebrations at Little Stars"
            subtitle="Events are arranged in our June-to-March academic sequence. Tap any event with photos or videos to view moments from school!"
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
              const hasPhotos = Boolean(event.photos && event.photos.length > 0);
              const hasVideos = Boolean(event.videos && event.videos.length > 0);
              const hasMedia = hasPhotos || hasVideos;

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
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 bg-white/80 px-2.5 py-1 rounded-full">
                        <Calendar className="w-3.5 h-3.5 text-brand-blue" />
                        {event.month}
                      </span>
                    </div>

                    {hasPhotos && event.photos && (
                      <button
                        type="button"
                        onClick={() => setActiveEvent(event)}
                        className="group relative w-full h-48 rounded-2xl overflow-hidden bg-white border border-white/80 shadow-xs cursor-pointer block"
                      >
                        <img
                          src={event.photos[0]}
                          alt={`${event.title} at Little Stars Preschool`}
                          className={`w-full h-full group-hover:scale-105 transition-transform duration-300 ${
                            event.id === 'gudhi-padwa'
                              ? 'object-contain bg-amber-50/70'
                              : 'object-cover'
                          }`}
                        />
                        <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-navy/85 text-white text-[11px] font-bold">
                            <Camera className="w-3 h-3" />
                            {event.photos.length} {event.photos.length === 1 ? 'Photo' : 'Photos'}
                          </span>
                          {hasVideos && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-600/90 text-white text-[11px] font-bold">
                              <PlayCircle className="w-3 h-3" />
                              Video
                            </span>
                          )}
                        </div>
                      </button>
                    )}

                    <h3 className="font-display text-2xl font-bold text-brand-navy">
                      {event.title}
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed">{event.description}</p>
                  </div>

                  <div className="space-y-3">
                    {hasMedia && (
                      <button
                        type="button"
                        onClick={() => setActiveEvent(event)}
                        className="w-full py-2.5 px-4 rounded-2xl bg-white hover:bg-brand-blue hover:text-white text-brand-blue font-bold text-xs border border-sky-200 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Camera className="w-4 h-4" />
                        <span>
                          View {hasPhotos ? `${event.photos?.length} Photos` : ''}
                          {hasPhotos && hasVideos ? ' & ' : ''}
                          {hasVideos ? 'Celebration Video' : ''}
                        </span>
                      </button>
                    )}

                    <div className="pt-3 border-t border-white/80 flex items-center gap-2 text-xs font-bold text-brand-blue">
                      <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>What Children Learn: {event.learningOutcome}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Event Photos & Videos Modal */}
      {activeEvent && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeEventModal}
          role="dialog"
          aria-modal="true"
          aria-label={activeEvent.title}
        >
          <div
            className="bg-white rounded-[2rem] max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-3 py-1 rounded-full bg-sky-100 text-brand-blue text-xs font-bold">
                    {activeEvent.month}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                    {activeEvent.category}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-brand-navy">
                  {activeEvent.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1">{activeEvent.description}</p>
              </div>
              <button
                type="button"
                onClick={closeEventModal}
                className="w-10 h-10 rounded-full bg-sky-50 text-brand-navy flex items-center justify-center hover:bg-amber-200 shrink-0 cursor-pointer"
                aria-label="Close event media"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeEvent.photos && activeEvent.photos.length > 0 && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-lg font-bold text-brand-navy">
                    Celebration Photos
                  </h4>
                  <span className="text-xs font-semibold text-brand-blue bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
                    Tap any photo to view full size
                  </span>
                </div>
                <div
                  className={`grid grid-cols-1 gap-4 ${
                    activeEvent.photos.length > 1 ? 'sm:grid-cols-2' : ''
                  }`}
                >
                  {activeEvent.photos.map((photoSrc, idx) => (
                    <button
                      key={photoSrc}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="group relative w-full rounded-2xl overflow-hidden border-2 border-sky-100 hover:border-brand-blue bg-sky-50 cursor-pointer block transition-all shadow-xs hover:shadow-md"
                      aria-label={`View ${activeEvent.title} photo ${idx + 1} larger`}
                    >
                      <img
                        src={photoSrc}
                        alt={`${activeEvent.title} photo ${idx + 1}`}
                        className="w-full h-64 sm:h-72 object-contain bg-sky-50 group-hover:scale-[1.02] transition-transform duration-300"
                      />
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-brand-navy/85 text-white text-[11px] font-bold shadow-sm opacity-90 group-hover:opacity-100">
                        <ZoomIn className="w-3.5 h-3.5" />
                        <span>View Photo</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeEvent.videos && activeEvent.videos.length > 0 && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-display text-lg font-bold text-brand-navy">
                    Celebration Video
                  </h4>
                  <span className="text-xs font-semibold text-brand-blue bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
                    Tap video to play full screen
                  </span>
                </div>
                <div
                  className={`grid grid-cols-1 gap-4 ${
                    activeEvent.videos.length > 1 ? 'sm:grid-cols-2' : ''
                  }`}
                >
                  {activeEvent.videos.map((vid) => (
                    <button
                      key={vid.src}
                      type="button"
                      onClick={() => setActiveVideo(vid)}
                      className="group relative w-full rounded-2xl overflow-hidden border-2 border-sky-100 hover:border-brand-blue bg-slate-950 cursor-pointer block transition-all shadow-xs hover:shadow-md"
                      aria-label={`Play ${vid.title}`}
                    >
                      {activeEvent.photos?.[0] ? (
                        <img
                          src={activeEvent.photos[0]}
                          alt={vid.title}
                          className="w-full h-64 sm:h-72 object-contain bg-slate-950 opacity-85 group-hover:opacity-95 group-hover:scale-[1.02] transition-all duration-300"
                        />
                      ) : (
                        <video
                          preload="metadata"
                          muted
                          className="w-full h-64 sm:h-72 object-contain bg-slate-950 opacity-85"
                        >
                          <source src={vid.src} type="video/mp4" />
                        </video>
                      )}
                      <div className="absolute inset-0 flex items-center justify-center bg-slate-950/25 group-hover:bg-slate-950/15 transition-colors">
                        <span className="w-16 h-16 rounded-full bg-white/95 text-brand-blue flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                          <Play className="w-7 h-7 fill-brand-blue ml-0.5" />
                        </span>
                      </div>
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-600/95 text-white text-[11px] font-bold shadow-sm">
                        <PlayCircle className="w-3.5 h-3.5" />
                        <span>View Video</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Full-size Photo Lightbox */}
      {activeEvent && lightboxIndex !== null && activeEvent.photos?.[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[60] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeEvent.title} photo preview`}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-[2rem] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-slate-950 flex items-center justify-center">
              <img
                src={activeEvent.photos[lightboxIndex]}
                alt={`${activeEvent.title} photo ${lightboxIndex + 1}`}
                className="w-full max-h-[75vh] object-contain"
              />
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-brand-navy flex items-center justify-center shadow-md hover:bg-amber-200 cursor-pointer"
                aria-label="Close photo preview"
              >
                <X className="w-5 h-5" />
              </button>

              {activeEvent.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + activeEvent.photos!.length) %
                          activeEvent.photos!.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 text-brand-navy flex items-center justify-center shadow-md hover:bg-amber-200 cursor-pointer"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % activeEvent.photos!.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 text-brand-navy flex items-center justify-center shadow-md hover:bg-amber-200 cursor-pointer"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-2 bg-white">
              <div>
                <span className="inline-block px-3 py-0.5 rounded-full bg-sky-100 text-brand-blue text-xs font-bold mb-1">
                  {activeEvent.month} • {activeEvent.category}
                </span>
                <h3 className="font-display text-xl font-bold text-brand-navy">
                  {activeEvent.title}
                </h3>
              </div>
              {activeEvent.photos.length > 1 && (
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                  Photo {lightboxIndex + 1} of {activeEvent.photos.length}
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Full-size Video Lightbox */}
      {activeEvent && activeVideo && (
        <div
          className="fixed inset-0 z-[60] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-[2rem] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-slate-950 flex items-center justify-center">
              {activeVideo.youtubeEmbedUrl ? (
                <iframe
                  src={activeVideo.youtubeEmbedUrl}
                  title={activeVideo.title}
                  className="w-full aspect-video max-h-[75vh] border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  key={activeVideo.src}
                  controls
                  autoPlay
                  playsInline
                  poster={activeEvent.photos?.[0]}
                  className="w-full max-h-[75vh] mx-auto"
                >
                  <source src={activeVideo.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-brand-navy flex items-center justify-center shadow-md hover:bg-amber-200 cursor-pointer"
                aria-label="Close video player"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-5 bg-white flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-block px-3 py-0.5 rounded-full bg-sky-100 text-brand-blue text-xs font-bold mb-1">
                  {activeEvent.month} • {activeEvent.category}
                </span>
                <h3 className="font-display text-xl font-bold text-brand-navy">{activeVideo.title}</h3>
              </div>
              {activeVideo.externalUrl && (
                <a
                  href={activeVideo.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors"
                >
                  <span>Watch on YouTube</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      <AdmissionBanner />
    </div>
  );
};
