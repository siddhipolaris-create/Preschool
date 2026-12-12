import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, Heart, Star } from 'lucide-react';
import { PROGRAMS, SCHOOL_INFO, buildWhatsAppLink } from '../data/schoolData';
import { InstagramIcon, StarMascot, WaveDivider, YouTubeIcon } from './PlayfulIllustrations';

const CURRENT_YEAR = new Date().getFullYear();

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-navy text-white relative mt-10">
      <div className="bg-white">
        <WaveDivider fillClass="fill-brand-navy" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl overflow-hidden flex items-center justify-center shadow-md">
                <StarMascot className="w-12 h-12" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                  LITTLE STARS
                </h3>
                <p className="text-brand-yellow font-semibold text-sm">{SCHOOL_INFO.tagline}</p>
              </div>
            </div>
            <p className="text-sky-100/90 text-sm leading-relaxed">
              {SCHOOL_INFO.philosophyQuote} A nurturing, small-group preschool in Kasba Peth focused on
              personal attention, joyful learning, and holistic development.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-blue-900/70 border border-sky-300/20 text-xs font-bold text-brand-yellow">
              <Star className="w-4 h-4 fill-brand-yellow shrink-0" />
              <span>{SCHOOL_INFO.coreMessage}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-bold text-brand-yellow mb-4">Explore School</h4>
            <ul className="space-y-2.5 text-sm text-sky-100">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us & Philosophy' },
                { to: '/programs', label: 'Our Programs' },
                { to: '/learning', label: 'Learning & Development' },
                { to: '/events', label: 'Events & Celebrations' },
                { to: '/gallery', label: 'Photo & Video Gallery' },
                { to: '/admissions', label: 'Admissions Enquiry' },
                { to: '/contact', label: 'Contact & Location' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="hover:text-brand-yellow transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-300" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs Summary */}
          <div>
            <h4 className="font-display text-lg font-bold text-brand-yellow mb-4">Our Programs</h4>
            <ul className="space-y-2.5 text-sm text-sky-100">
              {PROGRAMS.map((prog) => (
                <li key={prog.id} className="flex items-start justify-between gap-2 border-b border-blue-800/70 pb-2">
                  <div>
                    <span className="font-bold text-white">{prog.name}</span>
                    <span className="block text-xs text-sky-200">{prog.marathiName}</span>
                  </div>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-800 text-brand-yellow font-semibold whitespace-nowrap">
                    {prog.ageGroup}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="space-y-4">
            <h4 className="font-display text-lg font-bold text-brand-yellow mb-4">Visit & Connect</h4>
            <div className="flex items-start gap-2.5 text-sm text-sky-100">
              <MapPin className="w-4 h-4 text-brand-yellow shrink-0 mt-1" />
              <a
                href={SCHOOL_INFO.googleMapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors leading-relaxed"
              >
                {SCHOOL_INFO.address}
              </a>
            </div>

            <div className="space-y-2">
              {SCHOOL_INFO.contacts.map((person) => (
                <div
                  key={person.id}
                  className="bg-blue-900/60 rounded-2xl p-3 border border-sky-300/15 flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-xs text-sky-200 font-semibold">{person.name}</div>
                    <a
                      href={person.phoneHref}
                      className="text-sm font-bold text-white hover:text-brand-yellow inline-flex items-center gap-1"
                    >
                      <Phone className="w-3.5 h-3.5 text-brand-yellow" />
                      {person.phoneDisplay}
                    </a>
                  </div>
                  <a
                    href={buildWhatsAppLink(
                      person.whatsappNumber,
                      `Hello ${person.name}, I would like to know more about Little Stars Preschool.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-brand-green hover:bg-green-500 text-white transition-colors"
                    aria-label={`WhatsApp ${person.name}`}
                    title={`WhatsApp ${person.name}`}
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <a
                href={SCHOOL_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-red-600/90 hover:bg-red-600 text-white font-bold text-sm transition-all hover:-translate-y-0.5 w-full justify-center"
              >
                <YouTubeIcon className="w-5 h-5" />
                <span>Watch Us on YouTube</span>
              </a>
              <a
                href={SCHOOL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 hover:brightness-110 text-white font-bold text-sm transition-all hover:-translate-y-0.5 w-full justify-center"
              >
                <InstagramIcon className="w-5 h-5" />
                <span>Follow Us on Instagram</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-blue-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sky-200">
          <p>
            © {CURRENT_YEAR} {SCHOOL_INFO.fullName} — {SCHOOL_INFO.shortLocation}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            Made with <Heart className="w-3.5 h-3.5 text-amber-300 fill-amber-300" /> for Little Stars
          </p>
        </div>
      </div>
    </footer>
  );
};
