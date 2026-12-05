import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle2, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/salonData';
import { useRouter } from './RouterContext';

const SERVICE_OPTIONS = [
  'Hair',
  'Nails',
  'Facials',
  'Beauty Essentials',
  'Spa & Wellness',
  'Bridal Makeup',
];

const TIME_SLOTS = [
  '10:00 AM – 11:30 AM',
  '11:30 AM – 1:00 PM',
  '2:00 PM – 4:00 PM',
  '4:00 PM – 6:00 PM',
  '6:00 PM – 8:00 PM',
];

interface AppointmentFormProps {
  compact?: boolean;
}

export function AppointmentForm({ compact = false }: AppointmentFormProps) {
  const { preselectedService, preselectedNote } = useRouter();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(preselectedService || 'Hair');
  const [date, setDate] = useState('');
  const [time, setTime] = useState(TIME_SLOTS[1]);
  const [message, setMessage] = useState(preselectedNote || '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService && SERVICE_OPTIONS.includes(preselectedService)) {
      setService(preselectedService);
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedNote) {
      setMessage(preselectedNote);
    }
  }, [preselectedNote]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = phone.replace(/[\s\-+()]/g, '');
    if (!cleanPhone || cleanPhone.length < 10 || !/^\d+$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid 10-digit Indian phone number.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!date) {
      nextErrors.date = 'Please select your preferred appointment date.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const refNumber = `KA-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refNumber);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setFullName('');
    setPhone('');
    setEmail('');
    setDate('');
    setMessage('');
    setErrors({});
  };

  const whatsappDirect = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello Kaaya Atelier, my enquiry reference is ${submittedRef || 'New Booking'}. Name: ${fullName || 'Guest'}, Service: ${service}, Preferred Date: ${date || 'Flexible'}, Time: ${time}.`
  )}`;

  if (submittedRef) {
    return (
      <div className="bg-[#1E1521] border border-[#BCB166]/40 p-8 md:p-10 space-y-6">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="w-7 h-7 text-[#BCB166] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#BCB166]">
              Appointment Enquiry Received · <span className="tabular-nums">{submittedRef}</span>
            </p>
            <h3 className="font-editorial text-2xl md:text-3xl text-[#FFEEC6] mt-2">
              Thank you, {fullName}.
            </h3>
            <p className="text-sm text-[#FFEEC6]/80 mt-3 leading-relaxed">
              Our Indiranagar concierge desk has received your request for{' '}
              <span className="text-[#FFEEC6] font-medium">{service}</span> on{' '}
              <span className="text-[#FFEEC6] font-medium tabular-nums">{date}</span> ({time}). We
              will reach out shortly via phone or email to confirm your specialist.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-[#BCB166]/20 flex flex-wrap items-center gap-4">
          <a
            href={whatsappDirect}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.12em] uppercase bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Share on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="px-5 py-3 text-xs font-medium tracking-[0.12em] uppercase border border-[#BCB166]/40 text-[#FFEEC6] hover:border-[#BCB166] transition-colors cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-[#1E1521] border border-[#BCB166]/25 ${compact ? 'p-6 md:p-8' : 'p-7 md:p-10'}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Full Name */}
        <div>
          <label
            htmlFor="booking-fullname"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#FFEEC6]/80 mb-2"
          >
            Full Name *
          </label>
          <input
            id="booking-fullname"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Ananya Deshmukh"
            className="w-full h-12 px-4 bg-[#120B12] border border-[#BCB166]/25 text-sm text-[#FFEEC6] placeholder:text-[#FFEEC6]/35 focus:border-[#BCB166] focus:outline-none transition-colors"
          />
          {errors.fullName && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F5C0B8]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="booking-phone"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#FFEEC6]/80 mb-2"
          >
            Phone Number *
          </label>
          <input
            id="booking-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98450 00000"
            className="w-full h-12 px-4 bg-[#120B12] border border-[#BCB166]/25 text-sm text-[#FFEEC6] placeholder:text-[#FFEEC6]/35 focus:border-[#BCB166] focus:outline-none transition-colors tabular-nums"
          />
          {errors.phone && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F5C0B8]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.phone}</span>
            </p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor="booking-email"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#FFEEC6]/80 mb-2"
          >
            Email Address *
          </label>
          <input
            id="booking-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ananya@example.com"
            className="w-full h-12 px-4 bg-[#120B12] border border-[#BCB166]/25 text-sm text-[#FFEEC6] placeholder:text-[#FFEEC6]/35 focus:border-[#BCB166] focus:outline-none transition-colors"
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F5C0B8]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        {/* Select Service */}
        <div>
          <label
            htmlFor="booking-service"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#FFEEC6]/80 mb-2"
          >
            Select Service *
          </label>
          <select
            id="booking-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full h-12 px-4 bg-[#120B12] border border-[#BCB166]/25 text-sm text-[#FFEEC6] focus:border-[#BCB166] focus:outline-none transition-colors"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#120B12] text-[#FFEEC6]">
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Preferred Appointment Date */}
        <div>
          <label
            htmlFor="booking-date"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#FFEEC6]/80 mb-2"
          >
            Preferred Appointment Date *
          </label>
          <input
            id="booking-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full h-12 px-4 bg-[#120B12] border border-[#BCB166]/25 text-sm text-[#FFEEC6] focus:border-[#BCB166] focus:outline-none transition-colors tabular-nums [color-scheme:dark]"
          />
          {errors.date && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#F5C0B8]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.date}</span>
            </p>
          )}
        </div>

        {/* Preferred Time */}
        <div>
          <label
            htmlFor="booking-time"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#FFEEC6]/80 mb-2"
          >
            Preferred Time
          </label>
          <select
            id="booking-time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full h-12 px-4 bg-[#120B12] border border-[#BCB166]/25 text-sm text-[#FFEEC6] focus:border-[#BCB166] focus:outline-none transition-colors"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot} className="bg-[#120B12] text-[#FFEEC6]">
                {slot}
              </option>
            ))}
          </select>
        </div>

        {/* Additional Message */}
        <div className="md:col-span-2">
          <label
            htmlFor="booking-message"
            className="block text-xs font-medium tracking-[0.12em] uppercase text-[#FFEEC6]/80 mb-2"
          >
            Additional Message
          </label>
          <textarea
            id="booking-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share specific treatment preferences, stylist notes, or any questions..."
            className="w-full p-4 bg-[#120B12] border border-[#BCB166]/25 text-sm text-[#FFEEC6] placeholder:text-[#FFEEC6]/35 focus:border-[#BCB166] focus:outline-none transition-colors resize-none"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          className="px-8 py-4 text-xs font-semibold tracking-[0.15em] uppercase bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A] transition-colors duration-200 cursor-pointer whitespace-nowrap"
        >
          Request an Appointment
        </button>

        <div className="flex flex-wrap items-center gap-5 text-xs text-[#FFEEC6]/75">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 hover:text-[#BCB166] transition-colors tabular-nums"
          >
            <Phone className="w-3.5 h-3.5 text-[#BCB166]" />
            <span>{BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <a
            href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
              'Hello Kaaya Atelier, I would like to book an appointment.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#BCB166] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#BCB166]" />
            <span>WhatsApp Desk</span>
          </a>
        </div>
      </div>
    </form>
  );
}
