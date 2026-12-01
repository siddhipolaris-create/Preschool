import React, { useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import { SCHOOL_INFO, buildWhatsAppLink } from '../data/schoolData';

export const FloatingWhatsApp: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5">
      {open && (
        <div className="w-72 bg-white rounded-3xl shadow-2xl border-2 border-sky-100 p-4 animate-in fade-in">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h4 className="font-display font-bold text-brand-navy text-base">
                Chat with Our Teachers
              </h4>
              <p className="text-xs text-slate-500">Quick WhatsApp & Call Support</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
              aria-label="Close contact popup"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2.5">
            {SCHOOL_INFO.contacts.map((person) => (
              <div
                key={person.id}
                className="p-2.5 rounded-2xl bg-sky-50/70 border border-sky-100 flex items-center justify-between gap-2"
              >
                <div>
                  <div className="font-bold text-sm text-brand-navy">{person.name}</div>
                  <div className="text-xs text-slate-600">{person.phoneDisplay}</div>
                </div>
                <div className="flex items-center gap-1.5">
                  <a
                    href={person.phoneHref}
                    className="p-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                    aria-label={`Call ${person.name}`}
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                  <a
                    href={buildWhatsAppLink(
                      person.whatsappNumber,
                      `Hello ${person.name}! I have an admission enquiry for Little Stars Preschool.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-brand-green text-white hover:bg-green-700 transition-colors"
                    aria-label={`WhatsApp ${person.name}`}
                  >
                    <MessageCircle className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 px-4 py-3.5 rounded-full bg-brand-green hover:bg-green-700 text-white font-display font-bold text-sm shadow-xl shadow-green-900/20 transition-transform hover:scale-105 cursor-pointer"
        aria-label="Open WhatsApp and call options"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
      </button>
    </div>
  );
};
