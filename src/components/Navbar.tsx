import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MapPin, Menu, Phone, X, Sparkles } from 'lucide-react';
import { SCHOOL_INFO, buildWhatsAppLink } from '../data/schoolData';
import { InstagramIcon, StarMascot, YouTubeIcon } from './PlayfulIllustrations';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/programs', label: 'Programs' },
  { to: '/learning', label: 'Learning' },
  { to: '/events', label: 'Events' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* Top Warm Utility Bar */}
      <div className="bg-brand-navy text-white text-xs sm:text-sm py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sky-100">
            <MapPin className="w-3.5 h-3.5 text-brand-yellow shrink-0" />
            <span className="truncate">{SCHOOL_INFO.address}</span>
          </div>
          <div className="flex items-center flex-wrap gap-3 sm:gap-5">
            {SCHOOL_INFO.contacts.map((person) => (
              <a
                key={person.id}
                href={person.phoneHref}
                className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-brand-yellow transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-brand-yellow" />
                <span className="hidden md:inline">{person.name}:</span>
                <span>{person.phoneDisplay}</span>
              </a>
            ))}
            <a
              href={SCHOOL_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-sky-100 hover:text-brand-yellow transition-colors"
              aria-label="Little Stars YouTube Channel"
            >
              <YouTubeIcon className="w-4 h-4 text-red-400" />
              <span>YouTube</span>
            </a>
            <a
              href={SCHOOL_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-sky-100 hover:text-brand-yellow transition-colors"
              aria-label="Little Stars Instagram"
            >
              <InstagramIcon className="w-4 h-4 text-pink-300" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="bg-white/95 backdrop-blur-md border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl overflow-hidden shadow-md shadow-sky-200 group-hover:scale-105 transition-transform">
              <StarMascot className="w-12 h-12" />
            </div>
            <div>
              <div className="font-display font-bold text-xl sm:text-2xl tracking-tight text-brand-navy leading-none">
                LITTLE STARS
              </div>
              <div className="text-xs sm:text-sm font-semibold text-brand-blue flex items-center gap-1 mt-0.5">
                <span>{SCHOOL_INFO.tagline}</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-green" />
                <span className="text-brand-green hidden sm:inline">Preschool</span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-full text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-brand-blue text-white shadow-sm shadow-blue-200'
                      : 'text-slate-700 hover:bg-sky-50 hover:text-brand-blue'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Tablet compact nav + CTA */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/admissions"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-brand-yellow hover:bg-amber-300 text-brand-navy font-display font-bold text-sm shadow-sm shadow-amber-200 transition-transform hover:-translate-y-0.5"
            >
              <Sparkles className="w-4 h-4" />
              <span>Enquire for Admission</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="xl:hidden inline-flex items-center justify-center p-2.5 rounded-xl bg-sky-50 text-brand-navy hover:bg-sky-100 transition-colors"
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-white border-t border-sky-100 px-4 py-5 shadow-xl">
            <nav className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `px-3.5 py-3 rounded-2xl text-sm font-bold text-center transition-colors ${
                      isActive
                        ? 'bg-brand-blue text-white'
                        : 'bg-sky-50/70 text-slate-700 hover:bg-sky-100'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3 border-t border-sky-100">
              {SCHOOL_INFO.contacts.map((person) => (
                <a
                  key={person.id}
                  href={person.phoneHref}
                  className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-blue-50 text-brand-navy font-bold text-sm"
                >
                  <span>{person.name}</span>
                  <span className="inline-flex items-center gap-1 text-brand-blue">
                    <Phone className="w-4 h-4" />
                    {person.phoneDisplay}
                  </span>
                </a>
              ))}
              <a
                href={buildWhatsAppLink(
                  SCHOOL_INFO.contacts[0].whatsappNumber,
                  'Hello! I would like to enquire about admission at Little Stars Preschool.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-2 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-brand-green text-white font-display font-bold text-sm shadow-sm"
              >
                <span>Chat on WhatsApp for Admissions</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
