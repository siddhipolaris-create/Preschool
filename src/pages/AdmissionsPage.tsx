import React from 'react';
import {
  CheckCircle2,
  ClipboardList,
  FileText,
  GraduationCap,
  Info,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  ADMISSION_PLACEHOLDERS,
  PROGRAMS,
  SCHOOL_INFO,
  buildWhatsAppLink,
} from '../data/schoolData';
import { EnquiryForm } from '../components/EnquiryForm';
import { PageHero } from '../components/PageHero';
import { PageTitle } from '../components/PageMeta';
import { SectionHeader } from '../components/SectionHeader';

export const AdmissionsPage: React.FC = () => {
  return (
    <div>
      <PageTitle
        title="Admissions"
        description="Enquire for admissions at Little Stars Preschool, Kasba Peth, Pune. Programs for Play Group, Mini KG, Junior KG, Senior KG (2–6 years) and Activity Centre (2–4 years)."
      />

      <PageHero
        badge="Admissions & Enquiries"
        title="Begin Your Child’s Happy Learning Journey"
        subtitle="We keep our admissions personal, transparent, and welcoming—just like our classrooms. Submit an enquiry below or speak directly with our teachers."
        currentPage="Admissions"
      />

      {/* Programs & Age Groups Summary */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto space-y-10">
          <SectionHeader
            badge="Programs & Age Eligibility"
            title="Find the Right Little Stars Group"
            subtitle={`Preschool classes welcome children aged ${SCHOOL_INFO.preschoolAgeRange}, while our monthly Activity Centre welcomes toddlers aged ${SCHOOL_INFO.activityCentreAgeRange}.`}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROGRAMS.map((prog) => (
              <div
                key={prog.id}
                className="rounded-3xl bg-sky-50/80 border-2 border-sky-100 p-4 flex flex-col justify-between gap-2 card-playful"
              >
                <div>
                  <div className="h-28 rounded-2xl overflow-hidden bg-sky-100 mb-3">
                    <img
                      src={prog.image}
                      alt={`${prog.name} at Little Stars Preschool`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-white text-brand-blue border border-sky-200 text-[11px] font-bold mb-2">
                    {prog.ageGroup}
                  </span>
                  <h3 className="font-display text-xl font-bold text-brand-navy">{prog.name}</h3>
                  <p className="text-xs font-bold text-sky-700">{prog.marathiName}</p>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pt-1">{prog.shortDesc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Form & Direct Teacher Contact */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-sky-50/70 bg-star-pattern">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-start">
          {/* Form Card */}
          <div className="lg:col-span-7 bg-white rounded-[2.5rem] border-2 border-sky-100 hover:border-sky-200 transition-colors p-6 sm:p-10 shadow-sm space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>Online Admission Enquiry Form</span>
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-navy">
                Enquire for Admission
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Share your child’s details below and our teachers will connect with you warmly.
              </p>
            </div>

            <EnquiryForm mode="admission" />
          </div>

          {/* Direct Call & WhatsApp Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="card-playful bg-gradient-to-br from-brand-navy to-brand-blue text-white rounded-[2.5rem] p-7 shadow-md space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-brand-yellow text-brand-navy flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-bold">Direct Teacher Support</h3>
                  <p className="text-xs text-sky-100">Prefer calling or WhatsApp? Reach us right away</p>
                </div>
              </div>

              <div className="space-y-3">
                {SCHOOL_INFO.contacts.map((person) => (
                  <div
                    key={person.id}
                    className="rounded-2xl bg-white/10 border border-white/20 p-4 space-y-2.5"
                  >
                    <div>
                      <div className="font-display text-lg font-bold text-brand-yellow">
                        {person.name}
                      </div>
                      <div className="text-xs text-sky-100">{person.role}</div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href={person.phoneHref}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-brand-navy font-bold text-xs sm:text-sm hover:bg-amber-200 transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5 text-brand-blue" />
                        <span>{person.phoneDisplay}</span>
                      </a>
                      <a
                        href={buildWhatsAppLink(
                          person.whatsappNumber,
                          `Hello ${person.name}! I would like to enquire about admission at Little Stars Preschool.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-brand-green text-white font-bold text-xs sm:text-sm hover:bg-green-500 transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Fees & Timings Placeholder Note */}
            <div className="card-playful bg-amber-50 rounded-[2rem] border-2 border-amber-200 hover:border-amber-300 p-6 space-y-3">
              <div className="flex items-center gap-2 font-display font-bold text-brand-navy text-lg">
                <Info className="w-5 h-5 text-amber-600" />
                <span>School Timings &amp; Fees</span>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">
                <strong>School Timings:</strong> {SCHOOL_INFO.timings.preschoolBatches}
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                <strong>Fee Details:</strong> {ADMISSION_PLACEHOLDERS.feesNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Process & Documents (Placeholders ready to update) */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8">
          {/* Process */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-blue-100 text-brand-blue flex items-center justify-center">
                <ClipboardList className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-brand-navy">
                  Admission Process
                </h2>
                <p className="text-xs sm:text-sm text-slate-500">
                  Simple, parent-friendly steps (Detailed school procedure to be finalized later)
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {ADMISSION_PLACEHOLDERS.processSteps.map((step) => (
                <div
                  key={step.step}
                  className="card-playful rounded-3xl bg-sky-50/70 border border-sky-100 hover:border-sky-300 p-5 space-y-2"
                >
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-brand-blue text-white font-display font-bold text-sm">
                    {step.step}
                  </span>
                  <h3 className="font-display text-lg font-bold text-brand-navy">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Documents & Facilities Placeholders */}
          <div className="lg:col-span-5 space-y-6">
            <div className="card-playful rounded-[2rem] bg-emerald-50/70 border-2 border-emerald-200 hover:border-emerald-300 p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <FileText className="w-6 h-6 text-brand-green" />
                <h3 className="font-display text-2xl font-bold text-brand-navy">
                  Documents Required
                </h3>
              </div>
              <p className="text-xs text-slate-500">
                Placeholder checklist — exact list will be updated upon confirmation from the school.
              </p>
              <ul className="space-y-2.5">
                {ADMISSION_PLACEHOLDERS.documentsPlaceholder.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-playful rounded-[2rem] bg-sky-50 border-2 border-sky-200 hover:border-sky-300 p-6 sm:p-7 space-y-4">
              <div className="h-44 rounded-2xl overflow-hidden border border-sky-100 bg-white">
                <img
                  src="/media/events/navratri-bhondla-1.jpeg"
                  alt="Little Stars bright, decorated preschool classroom in Kasba Peth"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-display text-xl font-bold text-brand-navy">
                School Facilities (Preview)
              </h3>
              <ul className="space-y-2">
                {ADMISSION_PLACEHOLDERS.facilitiesPlaceholder.map((fac) => (
                  <li key={fac} className="flex items-start gap-2 text-sm text-slate-700">
                    <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span>{fac}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
