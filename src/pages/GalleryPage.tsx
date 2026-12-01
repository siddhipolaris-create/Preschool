import React, { useState } from 'react';
import { Camera, ExternalLink, Image as ImageIcon, PlayCircle, X } from 'lucide-react';
import { GALLERY_ITEMS, SCHOOL_INFO, type GalleryItem } from '../data/schoolData';
import { AdmissionBanner } from '../components/AdmissionBanner';
import { PageHero } from '../components/PageHero';
import { PageTitle } from '../components/PageMeta';
import { YouTubeIcon } from '../components/PlayfulIllustrations';
import { SectionHeader } from '../components/SectionHeader';

const GALLERY_FILTERS: Array<'All' | GalleryItem['category']> = [
  'All',
  'Classroom Activities',
  'Art & Craft',
  'Festival Celebrations',
  'Birthday Celebrations',
  'Activity Centre',
  'Teachers & Students',
];

export const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryItem['category']>('All');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div>
      <PageTitle
        title="Gallery"
        description="Browse classroom activities, art and craft, festival celebrations, birthday moments, Activity Centre fun, and Little Stars YouTube videos."
      />

      <PageHero
        badge="Photo & Video Gallery"
        title="Smiles, Creativity, and Happy School Memories"
        subtitle="Explore moments from our classrooms, art tables, festival celebrations, and Activity Centre. Real school photographs can be swapped in anytime."
        currentPage="Gallery"
      />

      {/* Photo Gallery Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="rounded-3xl bg-sky-50 border border-sky-200 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-700">
            <div className="flex items-center gap-2">
              <Camera className="w-4 h-4 text-brand-blue shrink-0" />
              <span>
                <strong>Placeholder Visuals Active:</strong> These custom storybook illustrations
                showcase our classroom scenes until the school uploads its actual photo archive.
              </span>
            </div>
            <span className="px-3 py-1 rounded-full bg-white text-brand-blue font-bold border border-sky-200">
              Tap any card to view larger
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
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-brand-navy text-xs font-bold shadow-xs">
                    {item.category}
                  </div>
                  {item.isPlaceholderPhoto && (
                    <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-brand-navy/80 text-white text-[11px] font-semibold inline-flex items-center gap-1">
                      <ImageIcon className="w-3 h-3" />
                      <span>Illustrated Placeholder</span>
                    </div>
                  )}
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

      {/* Video / YouTube Showcase */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-sky-50/70 bg-star-pattern">
        <div className="max-w-7xl mx-auto space-y-10">
          <SectionHeader
            badge="YouTube Videos"
            title="Watch Little Stars in Action"
            subtitle="Visit our official YouTube channel to see joyful classroom rhymes, festival celebrations, and student performances."
          />

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Classroom Rhymes & Action Songs',
                desc: 'Fun singing, movement, and joyful interaction with our teachers.',
                thumb: '/images/hero-learning.jpg',
              },
              {
                title: 'Festival & Cultural Performances',
                desc: 'Highlights from Ganesh Chaturthi, Bhondla, Annual Day, and National Days.',
                thumb: '/images/festival-celebration.jpg',
              },
              {
                title: 'Art, Craft & Activity Centre Fun',
                desc: 'Little stars enjoying painting, sensory games, and creative projects.',
                thumb: '/images/creative-activities.jpg',
              },
            ].map((vid) => (
              <a
                key={vid.title}
                href={SCHOOL_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-[2rem] border-2 border-sky-100 overflow-hidden shadow-sm card-playful flex flex-col"
              >
                <div className="relative h-48 overflow-hidden bg-slate-900">
                  <img
                    src={vid.thumb}
                    alt={vid.title}
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-brand-navy/30 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                      <PlayCircle className="w-8 h-8" />
                    </div>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-lg font-bold text-brand-navy">{vid.title}</h3>
                    <p className="text-sm text-slate-600 mt-1">{vid.desc}</p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-red-600">
                    <YouTubeIcon className="w-4 h-4" />
                    <span>Watch on {SCHOOL_INFO.youtubeHandle}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="text-center">
            <a
              href={SCHOOL_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-red-600 hover:bg-red-700 text-white font-display font-bold text-base shadow-lg transition-transform hover:-translate-y-0.5"
            >
              <YouTubeIcon className="w-5 h-5" />
              <span>Visit Little Stars YouTube Channel</span>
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
                className="w-full max-h-[65vh] object-cover"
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

      <AdmissionBanner />
    </div>
  );
};
