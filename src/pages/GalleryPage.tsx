import React, { useEffect, useState } from 'react';
import { Camera, ExternalLink, Play, PlayCircle, X } from 'lucide-react';
import {
  GALLERY_ITEMS,
  SCHOOL_INFO,
  SCHOOL_VIDEOS,
  type GalleryItem,
  type SchoolVideoItem,
} from '../data/schoolData';
import { AdmissionBanner } from '../components/AdmissionBanner';
import { PageHero } from '../components/PageHero';
import { PageTitle } from '../components/PageMeta';
import { InstagramIcon, YouTubeIcon } from '../components/PlayfulIllustrations';
import { SectionHeader } from '../components/SectionHeader';

const GALLERY_FILTERS: Array<'All' | GalleryItem['category']> = [
  'All',
  'School & Team',
  'First Day & Yoga Day',
  'Ashadhi Ekadashi',
  'Nag Panchami',
  'Independence Day',
  'Gurupournima & Teachers Day',
  'Rakhi',
  'Janmashtami',
  'Ganpati',
  'Navratri, Bhondla & Dasra',
  'Diwali',
  'Makar Sankrant',
  'Shiv Jayanti',
  'Gudhi Padwa',
];

export const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryItem['category']>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<SchoolVideoItem | null>(null);

  useEffect(() => {
    if (!selectedItem && !selectedVideo) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
        setSelectedVideo(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem, selectedVideo]);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div>
      <PageTitle
        title="Gallery"
        description="Browse real photos and videos from Little Stars Preschool: group moments, teachers, Yoga Day, Ashadhi Ekadashi, Gurupournima, Rakhi, Janmashtami, Teachers Day, Ganpati, Navratri Bhondla, Dasra, Diwali, Makar Sankrant, Shiv Jayanti, and Gudhi Padwa."
      />

      <PageHero
        badge="Photo & Video Gallery"
        title="Smiles, Creativity, and Happy School Memories"
        subtitle="Real moments captured across our June-to-March academic year celebrations, joyful activities, and cultural events."
        currentPage="Gallery"
      />

      {/* Photo Gallery Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="rounded-3xl bg-sky-50 border border-sky-200 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-700">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-brand-blue shrink-0" />
              <span>
                <strong>Little Stars Celebration Moments:</strong> Filter by celebration to browse
                real classroom photos arranged in our academic year sequence.
              </span>
            </div>
            <span className="px-3 py-1 rounded-full bg-white text-brand-blue font-bold border border-sky-200">
              Tap any photo to view larger
            </span>
          </div>

          {/* Mobile-friendly Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {GALLERY_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-brand-blue text-white shadow-sm'
                    : 'bg-sky-50 text-brand-navy border border-sky-100 hover:bg-sky-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Responsive Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedItem(item)}
                className="group text-left bg-white rounded-[2rem] border-2 border-sky-100 overflow-hidden shadow-sm hover:shadow-lg transition-all card-playful cursor-pointer"
              >
                <div className="relative h-60 overflow-hidden bg-sky-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className={`w-full h-full group-hover:scale-105 transition-transform duration-300 ${
                      item.fit === 'contain'
                        ? 'object-contain bg-gradient-to-b from-sky-50 to-amber-50/50'
                        : 'object-cover'
                    }`}
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-brand-navy text-xs font-bold shadow-xs">
                    {item.category}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-bold text-brand-navy group-hover:text-brand-blue transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Celebration Videos & YouTube Showcase */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-sky-50/70 bg-star-pattern">
        <div className="max-w-7xl mx-auto space-y-10">
          <SectionHeader
            badge="Celebration Videos"
            title="Watch Little Stars in Action"
            subtitle="Play our school celebration videos right here or visit our official YouTube channel for even more joyful performances."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SCHOOL_VIDEOS.map((vid) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => setSelectedVideo(vid)}
                className="group text-left bg-white rounded-[2rem] border-2 border-sky-100 overflow-hidden shadow-sm hover:shadow-lg transition-all card-playful flex flex-col cursor-pointer"
              >
                <div className="relative h-60 w-full overflow-hidden bg-slate-950">
                  <img
                    src={vid.poster}
                    alt={vid.title}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-950/25 group-hover:bg-slate-950/15 transition-colors">
                    <span className="w-14 h-14 rounded-full bg-white/95 text-brand-blue flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 fill-brand-blue ml-0.5" />
                    </span>
                  </div>
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-brand-navy text-xs font-bold shadow-xs">
                    {vid.month}
                  </span>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-red-600/95 text-white text-xs font-bold shadow-xs">
                    <PlayCircle className="w-3.5 h-3.5" />
                    <span>Watch Video</span>
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue mb-1">
                      <PlayCircle className="w-4 h-4" />
                      <span>School Celebration Video</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-brand-navy group-hover:text-brand-blue transition-colors">
                      {vid.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">{vid.desc}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={SCHOOL_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-red-600 hover:bg-red-700 text-white font-display font-bold text-base shadow-lg transition-transform hover:-translate-y-0.5"
            >
              <YouTubeIcon className="w-5 h-5" />
              <span>Visit Little Stars YouTube Channel ({SCHOOL_INFO.youtubeHandle})</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={SCHOOL_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 hover:brightness-110 text-white font-display font-bold text-base shadow-lg transition-transform hover:-translate-y-0.5"
            >
              <InstagramIcon className="w-5 h-5" />
              <span>Follow Us on Instagram</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
        >
          <div
            className="bg-white rounded-[2rem] max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="w-full max-h-[70vh] object-contain bg-slate-950"
              />
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-brand-navy flex items-center justify-center shadow-md hover:bg-amber-200 cursor-pointer"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <span className="inline-block px-3 py-1 rounded-full bg-sky-100 text-brand-blue text-xs font-bold mb-2">
                {selectedItem.category}
              </span>
              <h3 className="font-display text-2xl font-bold text-brand-navy">{selectedItem.title}</h3>
              <p className="text-slate-600 text-sm mt-1">{selectedItem.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* Video Lightbox Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedVideo.title}
        >
          <div
            className="bg-white rounded-[2rem] max-w-3xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-slate-950">
              {selectedVideo.youtubeEmbedUrl ? (
                <iframe
                  src={selectedVideo.youtubeEmbedUrl}
                  title={selectedVideo.title}
                  className="w-full aspect-video max-h-[70vh] border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  key={selectedVideo.src}
                  controls
                  autoPlay
                  playsInline
                  poster={selectedVideo.poster}
                  className="w-full max-h-[70vh] mx-auto"
                >
                  <source src={selectedVideo.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-brand-navy flex items-center justify-center shadow-md hover:bg-amber-200 cursor-pointer"
                aria-label="Close video player"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-sky-100 text-brand-blue text-xs font-bold mb-2">
                  {selectedVideo.month}
                </span>
                <h3 className="font-display text-2xl font-bold text-brand-navy">
                  {selectedVideo.title}
                </h3>
                <p className="text-slate-600 text-sm mt-1">{selectedVideo.desc}</p>
              </div>
              {selectedVideo.externalUrl && (
                <a
                  href={selectedVideo.externalUrl}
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
