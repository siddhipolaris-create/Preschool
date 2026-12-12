import React from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SCHOOL_INFO, buildWhatsAppLink } from '../data/schoolData';
import { EnquiryForm } from '../components/EnquiryForm';
import { PageHero } from '../components/PageHero';
import { PageTitle } from '../components/PageMeta';
import { InstagramIcon, YouTubeIcon } from '../components/PlayfulIllustrations';

export const ContactPage: React.FC = () => {
  return (
    <div>
      <PageTitle
        title="Contact Us"
        description="Contact Little Stars Preschool at 596/597, Kasba Peth, Near Gundacha Ganpati, Pune – 11. Call or WhatsApp Mugdha Teacher (83908 33330) or Prajakta Teacher (90497 47442)."
      />

      <PageHero
        badge="Visit & Connect"
        title="We Would Love to Meet You and Your Little Star"
        subtitle="Call, send a WhatsApp message, or visit us near Gundacha Ganpati in Kasba Peth, Pune. Our teachers are always happy to answer parents' questions."
        currentPage="Contact Us"
      />

      {/* Contact Cards + Form */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-5">
            {/* Address */}
            <div className="card-playful rounded-[2rem] bg-sky-50 border-2 border-sky-100 hover:border-sky-300 p-6 space-y-3">
              <div className="h-44 rounded-2xl overflow-hidden border border-sky-100 bg-white">
                <img
                  src="/media/events/navratri-bhondla-2.jpeg"
                  alt="Little Stars Preschool classroom and happy children in Kasba Peth, Pune"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-brand-blue text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                    School Address
                  </div>
                  <h2 className="font-display text-xl font-bold text-brand-navy">
                    Little Stars Preschool
                  </h2>
                </div>
              </div>
              <p className="text-slate-700 text-sm sm:text-base font-medium leading-relaxed">
                {SCHOOL_INFO.address}
              </p>
              <a
                href={SCHOOL_INFO.googleMapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:underline"
              >
                <span>Get Directions on Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Teachers Direct Contact */}
            {SCHOOL_INFO.contacts.map((person) => (
              <div
                key={person.id}
                className="card-playful rounded-[2rem] bg-white border-2 border-sky-100 hover:border-sky-300 p-6 shadow-xs space-y-3"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                    {person.role}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-brand-navy mt-0.5">
                    {person.name}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={person.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-blue hover:bg-brand-navy text-white font-bold text-sm transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{person.phoneDisplay}</span>
                  </a>
                  <a
                    href={buildWhatsAppLink(
                      person.whatsappNumber,
                      `Hello ${person.name}, I would like to connect with Little Stars Preschool.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-green hover:bg-green-700 text-white font-bold text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}

            {/* Timings Placeholder */}
            <div className="card-playful rounded-[2rem] bg-amber-50 border-2 border-amber-200 hover:border-amber-300 p-6 space-y-2">
              <div className="flex items-center gap-2.5 font-display font-bold text-brand-navy text-lg">
                <Clock className="w-5 h-5 text-amber-600" />
                <span>School Timings</span>
              </div>
              <p className="text-sm text-slate-700">{SCHOOL_INFO.timings.officeHours}</p>
              <p className="text-xs text-slate-500 italic">{SCHOOL_INFO.timings.status}</p>
            </div>

            {/* YouTube & Instagram */}
            <a
              href={SCHOOL_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-playful flex items-center justify-between gap-3 rounded-[2rem] bg-red-50 hover:bg-red-100 border-2 border-red-200 p-5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-red-600 text-white flex items-center justify-center shrink-0">
                  <YouTubeIcon className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-display font-bold text-brand-navy">Little Stars YouTube</div>
                  <div className="text-xs text-slate-600">{SCHOOL_INFO.youtubeHandle}</div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-red-600 shrink-0" />
            </a>

            <a
              href={SCHOOL_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="card-playful flex items-center justify-between gap-3 rounded-[2rem] bg-pink-50 hover:bg-pink-100 border-2 border-pink-200 p-5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-pink-600 via-rose-500 to-amber-500 text-white flex items-center justify-center shrink-0">
                  <InstagramIcon className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-display font-bold text-brand-navy">Little Stars Instagram</div>
                  <div className="text-xs text-slate-600">Watch reels &amp; classroom moments</div>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-pink-600 shrink-0" />
            </a>
          </div>

          {/* Right Contact Form Column */}
          <div className="lg:col-span-7 bg-sky-50/50 rounded-[2.5rem] border-2 border-sky-100 p-6 sm:p-10 space-y-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-navy">
                Send Us a Message
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Have a question about our Preschool, Activity Centre, or visiting hours? Write to us
                and continue on WhatsApp in one tap.
              </p>
            </div>
            <EnquiryForm mode="contact" />
          </div>
        </div>
      </section>

      {/* Google Maps Integration */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-sky-50/70">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-navy">
                Find Us in Kasba Peth, Pune
              </h2>
              <p className="text-sm text-slate-600">
                {SCHOOL_INFO.address} (Exact Google Maps pin can be refined anytime in{' '}
                <code className="text-xs bg-white px-1.5 py-0.5 rounded border border-sky-200">
                  schoolData.ts
                </code>
                )
              </p>
            </div>
            <a
              href={SCHOOL_INFO.googleMapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-blue text-white font-bold text-sm hover:bg-brand-navy transition-colors self-start"
            >
              <MapPin className="w-4 h-4 text-brand-yellow" />
              <span>Open in Google Maps</span>
            </a>
          </div>

          <div className="rounded-[2.5rem] overflow-hidden border-4 border-white shadow-lg bg-white h-80 sm:h-96">
            <iframe
              title="Little Stars Preschool Location Map — Kasba Peth, Pune"
              src={SCHOOL_INFO.googleMapsEmbedUrl}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
};
