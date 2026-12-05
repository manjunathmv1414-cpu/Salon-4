import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';

const EVENT_TYPES = [
  'Wedding Muhurtham / Phera',
  'Engagement Ceremony',
  'Reception Evening',
  'Mehendi / Haldi / Sangeet',
  'Multiple Wedding Events',
  'Special Family Occasion',
];

const BRIDAL_SERVICES = [
  'Bridal Makeup',
  'Engagement Makeup',
  'Reception Makeup',
  'Pre-Wedding Makeup',
  'Bridal Hairstyling',
  'Special Occasion Makeup',
];

export function BridalEnquiryForm() {
  const [name, setName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [preferredService, setPreferredService] = useState(BRIDAL_SERVICES[0]);
  const [requirements, setRequirements] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter the bride or family contact name.';
    }
    const digits = contactNumber.replace(/[\s\-+()]/g, '');
    if (!digits || digits.length < 10 || !/^\d+$/.test(digits)) {
      nextErrors.contactNumber = 'Please enter a valid 10-digit phone number.';
    }
    if (!weddingDate) {
      nextErrors.weddingDate = 'Please choose your wedding or event date.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
  };

  if (submitted) {
    const whatsappHref = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      `Hello Kaaya Bridal Atelier! Name: ${name}, Date: ${weddingDate}, Event: ${eventType}, Service: ${preferredService}.`
    )}`;
    return (
      <div className="bg-[#120B12] border border-[#BCB166]/40 p-7 md:p-8 space-y-5">
        <div className="flex items-start gap-3.5">
          <CheckCircle2 className="w-6 h-6 text-[#BCB166] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#BCB166]">
              Bridal Consultation Requested
            </p>
            <h4 className="font-editorial text-2xl text-[#FFEEC6] mt-1.5">
              We look forward to celebrating with you, {name}.
            </h4>
            <p className="text-sm text-[#FFEEC6]/80 mt-2.5 leading-relaxed">
              Our Lead Bridal Specialist has received your enquiry for{' '}
              <span className="text-[#FFEEC6] font-medium">{preferredService}</span> ({eventType} ·{' '}
              <span className="tabular-nums">{weddingDate}</span>). We will connect with you on{' '}
              <span className="tabular-nums">{contactNumber}</span> to schedule your private bridal
              suite consultation.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Continue on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName('');
              setContactNumber('');
              setWeddingDate('');
              setRequirements('');
            }}
            className="px-5 py-2.5 text-xs uppercase tracking-[0.12em] border border-[#BCB166]/35 text-[#FFEEC6] hover:border-[#BCB166] transition-colors cursor-pointer"
          >
            New Bridal Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#120B12]/90 border border-[#BCB166]/30 p-6 md:p-8"
    >
      <div className="mb-6 pb-4 border-b border-[#BCB166]/20">
        <p className="text-[11px] tracking-[0.2em] uppercase text-[#BCB166]">
          Private Bridal Desk
        </p>
        <h3 className="font-editorial text-2xl text-[#FFEEC6] mt-1">Plan Your Bridal Look</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="bridal-name"
            className="block text-[11px] tracking-[0.12em] uppercase text-[#FFEEC6]/80 mb-1.5"
          >
            Name *
          </label>
          <input
            id="bridal-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Meera Kulkarni"
            className="w-full h-11 px-3.5 bg-[#1E1521] border border-[#BCB166]/25 text-sm text-[#FFEEC6] placeholder:text-[#FFEEC6]/35 focus:border-[#BCB166] focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1 flex items-center gap-1 text-xs text-[#F5C0B8]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="bridal-phone"
            className="block text-[11px] tracking-[0.12em] uppercase text-[#FFEEC6]/80 mb-1.5"
          >
            Contact Number *
          </label>
          <input
            id="bridal-phone"
            type="tel"
            value={contactNumber}
            onChange={(e) => setContactNumber(e.target.value)}
            placeholder="+91 98450 00000"
            className="w-full h-11 px-3.5 bg-[#1E1521] border border-[#BCB166]/25 text-sm text-[#FFEEC6] placeholder:text-[#FFEEC6]/35 focus:border-[#BCB166] focus:outline-none tabular-nums"
          />
          {errors.contactNumber && (
            <p className="mt-1 flex items-center gap-1 text-xs text-[#F5C0B8]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.contactNumber}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="bridal-date"
            className="block text-[11px] tracking-[0.12em] uppercase text-[#FFEEC6]/80 mb-1.5"
          >
            Wedding Date *
          </label>
          <input
            id="bridal-date"
            type="date"
            value={weddingDate}
            onChange={(e) => setWeddingDate(e.target.value)}
            className="w-full h-11 px-3.5 bg-[#1E1521] border border-[#BCB166]/25 text-sm text-[#FFEEC6] focus:border-[#BCB166] focus:outline-none tabular-nums [color-scheme:dark]"
          />
          {errors.weddingDate && (
            <p className="mt-1 flex items-center gap-1 text-xs text-[#F5C0B8]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.weddingDate}</span>
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="bridal-event"
            className="block text-[11px] tracking-[0.12em] uppercase text-[#FFEEC6]/80 mb-1.5"
          >
            Event Type
          </label>
          <select
            id="bridal-event"
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            className="w-full h-11 px-3.5 bg-[#1E1521] border border-[#BCB166]/25 text-sm text-[#FFEEC6] focus:border-[#BCB166] focus:outline-none"
          >
            {EVENT_TYPES.map((item) => (
              <option key={item} value={item} className="bg-[#120B12]">
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="bridal-service"
            className="block text-[11px] tracking-[0.12em] uppercase text-[#FFEEC6]/80 mb-1.5"
          >
            Preferred Service
          </label>
          <select
            id="bridal-service"
            value={preferredService}
            onChange={(e) => setPreferredService(e.target.value)}
            className="w-full h-11 px-3.5 bg-[#1E1521] border border-[#BCB166]/25 text-sm text-[#FFEEC6] focus:border-[#BCB166] focus:outline-none"
          >
            {BRIDAL_SERVICES.map((item) => (
              <option key={item} value={item} className="bg-[#120B12]">
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="bridal-notes"
            className="block text-[11px] tracking-[0.12em] uppercase text-[#FFEEC6]/80 mb-1.5"
          >
            Additional Requirements
          </label>
          <textarea
            id="bridal-notes"
            rows={2}
            value={requirements}
            onChange={(e) => setRequirements(e.target.value)}
            placeholder="Share venue city, saree/lehenga draping notes, or family styling count..."
            className="w-full p-3.5 bg-[#1E1521] border border-[#BCB166]/25 text-sm text-[#FFEEC6] placeholder:text-[#FFEEC6]/35 focus:border-[#BCB166] focus:outline-none resize-none"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-5 w-full py-3.5 text-xs font-semibold tracking-[0.15em] uppercase bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A] transition-colors cursor-pointer"
      >
        Plan Your Bridal Look
      </button>
    </form>
  );
}
