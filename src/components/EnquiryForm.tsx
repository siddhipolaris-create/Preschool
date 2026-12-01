import React, { useState } from 'react';
import { CheckCircle2, MessageCircle, Send, Sparkles } from 'lucide-react';
import { PROGRAMS, SCHOOL_INFO, buildWhatsAppLink } from '../data/schoolData';

interface EnquiryFormProps {
  mode: 'admission' | 'contact';
  defaultProgram?: string;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  mode,
  defaultProgram = 'Play Group (शिशुगट)',
}) => {
  const [parentName, setParentName] = useState('');
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [program, setProgram] = useState(defaultProgram);
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const buildSummaryText = () => {
    if (mode === 'admission') {
      return `Hello Little Stars Preschool! Admission Enquiry:\n• Parent's Name: ${parentName}\n• Child's Name: ${childName}\n• Child's Age / DOB: ${childAge}\n• Program Interested In: ${program}\n• Contact Number: ${phone}\n• Message: ${message || 'Please share admission & timing details.'}`;
    }
    return `Hello Little Stars Preschool! Contact Enquiry:\n• Name: ${parentName}\n• Contact Number: ${phone}\n• Topic / Program: ${program}\n• Message: ${message}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanPhone = phone.replace(/\D/g, '');
    if (!parentName.trim()) {
      setError("Please enter parent's / your name.");
      return;
    }
    if (mode === 'admission' && !childName.trim()) {
      setError("Please enter your child's name.");
      return;
    }
    if (mode === 'admission' && !childAge.trim()) {
      setError("Please enter your child's age or date of birth.");
      return;
    }
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit contact number.');
      return;
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setParentName('');
    setChildName('');
    setChildAge('');
    setPhone('');
    setMessage('');
  };

  if (submitted) {
    const whatsappHref = buildWhatsAppLink(SCHOOL_INFO.contacts[0].whatsappNumber, buildSummaryText());

    return (
      <div className="bg-emerald-50 border-2 border-emerald-200 rounded-3xl p-6 sm:p-8 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-brand-green text-white mx-auto flex items-center justify-center shadow-md">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <h3 className="font-display text-2xl font-bold text-brand-navy">
          Thank You, {parentName}!
        </h3>
        <p className="text-slate-700 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
          Your enquiry details have been prepared. Since the school’s automated email endpoint will
          be connected soon, you can send this enquiry directly to{' '}
          <strong>Mugdha Teacher</strong> on WhatsApp right now for the fastest response!
        </p>

        <div className="bg-white rounded-2xl p-4 text-left text-xs sm:text-sm text-slate-600 border border-emerald-100 whitespace-pre-line">
          {buildSummaryText()}
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-green hover:bg-green-700 text-white font-display font-bold text-sm shadow-md transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send Directly on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="px-5 py-3 rounded-full bg-white border border-slate-300 text-slate-700 font-bold text-sm hover:bg-slate-50 cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {error && (
        <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-bold text-brand-navy mb-1.5">
            {mode === 'admission' ? "Parent's Name *" : 'Your Name *'}
          </label>
          <input
            type="text"
            value={parentName}
            onChange={(e) => setParentName(e.target.value)}
            placeholder={mode === 'admission' ? 'e.g. Sneha Kulkarni' : 'Enter your full name'}
            className="w-full px-4 py-3 rounded-2xl border-2 border-sky-100 bg-sky-50/40 focus:bg-white focus:border-brand-blue focus:outline-none text-slate-800 text-sm"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-brand-navy mb-1.5">
            Contact Number (Mobile / WhatsApp) *
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 98765 43210"
            className="w-full px-4 py-3 rounded-2xl border-2 border-sky-100 bg-sky-50/40 focus:bg-white focus:border-brand-blue focus:outline-none text-slate-800 text-sm"
            required
          />
        </div>
      </div>

      {mode === 'admission' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-brand-navy mb-1.5">
              Child&apos;s Name *
            </label>
            <input
              type="text"
              value={childName}
              onChange={(e) => setChildName(e.target.value)}
              placeholder="e.g. Aarav"
              className="w-full px-4 py-3 rounded-2xl border-2 border-sky-100 bg-sky-50/40 focus:bg-white focus:border-brand-blue focus:outline-none text-slate-800 text-sm"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-brand-navy mb-1.5">
              Child&apos;s Age / Date of Birth *
            </label>
            <input
              type="text"
              value={childAge}
              onChange={(e) => setChildAge(e.target.value)}
              placeholder="e.g. 2.5 years or 14/05/2024"
              className="w-full px-4 py-3 rounded-2xl border-2 border-sky-100 bg-sky-50/40 focus:bg-white focus:border-brand-blue focus:outline-none text-slate-800 text-sm"
              required
            />
          </div>
        </div>
      )}

      <div>
        <label className="block text-sm font-bold text-brand-navy mb-1.5">
          {mode === 'admission' ? 'Program Interested In *' : 'Program / Enquiry Topic'}
        </label>
        <select
          value={program}
          onChange={(e) => setProgram(e.target.value)}
          className="w-full px-4 py-3 rounded-2xl border-2 border-sky-100 bg-sky-50/40 focus:bg-white focus:border-brand-blue focus:outline-none text-slate-800 text-sm font-semibold"
        >
          {PROGRAMS.map((prog) => {
            const label = `${prog.name} (${prog.marathiName}) — ${prog.ageGroup}`;
            return (
              <option key={prog.id} value={label}>
                {label}
              </option>
            );
          })}
          {mode === 'contact' && <option value="School Visit & General Enquiry">School Visit & General Enquiry</option>}
        </select>
      </div>

      <div>
        <label className="block text-sm font-bold text-brand-navy mb-1.5">
          Message / Enquiry
        </label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            mode === 'admission'
              ? 'Any questions about timings, settling-in, Activity Centre, or a school visit...'
              : 'How can our teachers help you?'
          }
          className="w-full px-4 py-3 rounded-2xl border-2 border-sky-100 bg-sky-50/40 focus:bg-white focus:border-brand-blue focus:outline-none text-slate-800 text-sm resize-none"
        />
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-brand-blue hover:bg-brand-navy text-white font-display font-bold text-base shadow-md shadow-blue-200 transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>{mode === 'admission' ? 'Submit Admission Enquiry' : 'Send Enquiry'}</span>
        </button>

        <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />
          <span>Direct email integration ready to configure ({SCHOOL_INFO.enquiryEmail})</span>
        </span>
      </div>
    </form>
  );
};
