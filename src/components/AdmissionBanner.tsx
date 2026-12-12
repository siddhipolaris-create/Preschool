import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone, Star } from 'lucide-react';
import { SCHOOL_INFO, buildWhatsAppLink } from '../data/schoolData';
import { StarMascot } from './PlayfulIllustrations';

interface AdmissionBannerProps {
  title?: string;
  subtitle?: string;
}

export const AdmissionBanner: React.FC<AdmissionBannerProps> = ({
  title = 'Every Child Is Special. Every Little Star Deserves to Shine.',
  subtitle = 'Admissions open for Play Group, Mini KG, Junior KG, Senior KG, and Activity Centre (Monthly Basis). Call or visit us in Kasba Peth for personal guidance.',
}) => {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto rounded-[2.5rem] bg-gradient-to-br from-brand-navy via-brand-blue to-sky-500 text-white p-7 sm:p-12 shadow-xl shadow-sky-200/60 relative overflow-hidden">
        {/* Decorative floating stars */}
        <div className="absolute -top-6 -right-6 w-36 h-36 rounded-full bg-white/10" aria-hidden="true" />
        <div className="absolute -bottom-10 -left-10 w-44 h-44 rounded-full bg-brand-yellow/15" aria-hidden="true" />

        <div className="relative z-10 grid lg:grid-cols-[1fr_auto] gap-8 items-center">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 text-brand-yellow text-xs sm:text-sm font-bold">
              <Star className="w-4 h-4 fill-brand-yellow" />
              <span>{SCHOOL_INFO.coreMessage}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold leading-snug">{title}</h2>
            <p className="text-sky-100 text-base sm:text-lg max-w-2xl leading-relaxed">{subtitle}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-yellow hover:bg-amber-300 text-brand-navy font-display font-bold text-base shadow-lg transition-transform hover:-translate-y-0.5"
              >
                <span>Enquire for Admission</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={buildWhatsAppLink(
                  SCHOOL_INFO.contacts[0].whatsappNumber,
                  'Hello! I would like to enquire about admissions at Little Stars Preschool.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-green hover:bg-green-500 text-white font-display font-bold text-base shadow-lg transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Now</span>
              </a>
              <a
                href={SCHOOL_INFO.contacts[0].phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-sm border border-white/30 transition-colors"
              >
                <Phone className="w-4 h-4 text-brand-yellow" />
                <span>{SCHOOL_INFO.contacts[0].phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="hidden lg:flex flex-col items-center justify-center bg-white/10 backdrop-blur-sm rounded-3xl p-4 border border-white/20 hover:scale-105 transition-transform">
            <StarMascot className="w-28 h-28 rounded-2xl animate-float-slow" />
            <span className="mt-2 font-display font-bold text-brand-yellow text-sm">
              Learn with Fun!
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
