import React, { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BUSINESS_INFO, FAQ_ITEMS, FaqItem, SALON_IMAGES } from '../data/salonData';
import { AppointmentForm } from '../components/AppointmentForm';
import { EditorialImage } from '../components/EditorialMedia';
import { useRouter } from '../components/RouterContext';

export function ContactPage() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Kaaya Atelier, I would like to book an appointment or ask about your services.'
  )}`;
  const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    '100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038'
  )}`;

  return (
    <main>
      <section className="bg-[#120B12] text-[#FFEEC6] py-20 md:py-24 border-b border-[#BCB166]/20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166] mb-3">
            Contact &amp; Reservations
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <h1 className="lg:col-span-7 font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.06]">
              Begin Your Visit to{' '}
              <span className="italic font-normal">Kaaya Atelier.</span>
            </h1>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#FFEEC6]/80 leading-relaxed">
              Reach our Indiranagar concierge desk to schedule a hair, nail, skincare, spa, or
              private bridal consultation.
            </p>
          </div>
        </div>
      </section>

      <section id="book" className="bg-[#120B12] text-[#FFEEC6] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Details + Interactive Studio Map Card */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#1E1521] border border-[#BCB166]/25 p-7 space-y-6">
              <h2 className="font-editorial text-2xl text-[#FFEEC6]">Bengaluru Studio Desk</h2>

              <div className="space-y-4 text-sm text-[#FFEEC6]/85">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#BCB166] mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-[#FFEEC6]">{BUSINESS_INFO.addressLine1}</p>
                    <p className="text-[#FFEEC6]/75">{BUSINESS_INFO.addressLine2}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <Phone className="w-4 h-4 text-[#BCB166] shrink-0" />
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="hover:text-[#BCB166] transition-colors tabular-nums"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3.5">
                  <Mail className="w-4 h-4 text-[#BCB166] shrink-0" />
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="hover:text-[#BCB166] transition-colors"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>

                <div className="flex items-start gap-3.5 pt-2 border-t border-[#BCB166]/15">
                  <Clock className="w-4 h-4 text-[#BCB166] mt-1 shrink-0" />
                  <div className="space-y-1 w-full">
                    {BUSINESS_INFO.hours.map((h) => (
                      <div key={h.days} className="flex justify-between gap-4 text-xs">
                        <span className="text-[#D8C6A0]">{h.days}</span>
                        <span className="text-[#FFEEC6]">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Studio</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase border border-[#BCB166]/45 text-[#FFEEC6] hover:border-[#BCB166] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#BCB166]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Architectural Location & Directions Map Card */}
            <div className="bg-[#1E1521] border border-[#BCB166]/25 overflow-hidden">
              <div className="relative h-56 overflow-hidden">
                <EditorialImage
                  src={SALON_IMAGES.salonInterior}
                  alt="Kaaya Atelier Indiranagar studio entrance and interior"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120B12] via-[#120B12]/45 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#BCB166]">
                      100 Feet Road · Indiranagar
                    </p>
                    <p className="font-editorial text-xl text-[#FFEEC6] mt-0.5">
                      Valet Parking Available
                    </p>
                  </div>
                  <a
                    href={mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase bg-[#FFEEC6] text-[#120B12] hover:bg-[#BCB166] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Directions</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
              <div className="p-5 text-xs text-[#D8C6A0] flex items-center justify-between">
                <span>12.9718° N, 77.6412° E · Near 12th Main Junction</span>
                <span>Bengaluru</span>
              </div>
            </div>
          </div>

          {/* Appointment Enquiry Form */}
          <div className="lg:col-span-7">
            <AppointmentForm />
          </div>
        </div>
      </section>
    </main>
  );
}

const FAQ_CATEGORIES: Array<'All' | FaqItem['category']> = [
  'All',
  'Appointments',
  'Services',
  'Bridal',
  'Salon Etiquette',
];

export function FaqPage() {
  const { navigate } = useRouter();
  const [category, setCategory] = useState<'All' | FaqItem['category']>('All');
  const [openIndex, setOpenIndex] = useState<number>(0);

  const visibleFaqs =
    category === 'All' ? FAQ_ITEMS : FAQ_ITEMS.filter((item) => item.category === category);

  return (
    <main>
      <section className="bg-[#120B12] text-[#FFEEC6] py-20 md:py-24 border-b border-[#BCB166]/20">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
          <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166] mb-3">
            Guest Information
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.06]">
            Frequently Asked <span className="italic font-normal">Questions.</span>
          </h1>
          <p className="mt-5 text-sm sm:text-base text-[#FFEEC6]/80 max-w-2xl leading-relaxed">
            Helpful guidance on appointment reservations, indicative Indian Rupee service tariffs,
            bridal bookings, and studio etiquette.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setOpenIndex(0);
                }}
                className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  category === cat
                    ? 'bg-[#BCB166] text-[#120B12]'
                    : 'bg-[#1E1521] border border-[#BCB166]/25 text-[#FFEEC6]/85 hover:border-[#BCB166]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FFEEC6] text-[#120B12] py-16 md:py-24">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8">
          <div className="border-t border-[#341F34]/20 divide-y divide-[#341F34]/15">
            {visibleFaqs.map((faq, idx) => {
              const isOpen = idx === openIndex;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.16em] text-[#341F34]/70 mb-1">
                        {faq.category}
                      </span>
                      <span className="font-editorial text-xl sm:text-2xl text-[#120B12] group-hover:text-[#341F34]">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#341F34] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-sm sm:text-base text-[#341F34]/90 leading-relaxed max-w-3xl">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-14 bg-[#1E1521] text-[#FFEEC6] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-editorial text-2xl">Have another question for our concierge?</h2>
              <p className="text-sm text-[#FFEEC6]/80 mt-1">
                Our team is happy to assist with custom itineraries or bridal dates.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact#book')}
              className="px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A] cursor-pointer whitespace-nowrap"
            >
              Contact Concierge
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export function PrivacyPolicyPage() {
  return (
    <main className="bg-[#FFEEC6] text-[#120B12] py-20 md:py-28">
      <div className="max-w-[820px] mx-auto px-5 sm:px-8 space-y-8">
        <div className="pb-6 border-b border-[#341F34]/20">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#341F34] mb-3">
            House Policies
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#120B12]">Privacy Policy</h1>
        </div>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#341F34]/90">
          <p>
            {BUSINESS_INFO.name} respects your personal privacy and handles all appointment
            enquiries, bridal consultation notes, and contact details with strict confidentiality.
          </p>
          <h2 className="font-editorial text-2xl text-[#120B12] pt-2">Information We Collect</h2>
          <p>
            When you submit an appointment or bridal enquiry form, we collect your name, phone
            number, email address, preferred service category, appointment timing preferences, and
            any personalisation notes you choose to share.
          </p>
          <h2 className="font-editorial text-2xl text-[#120B12] pt-2">How We Use Your Details</h2>
          <p>
            Your contact information is used solely to coordinate bookings, confirm specialist
            availability, share pre-visit preparation guidance, and respond to your direct requests.
            We never sell, rent, or distribute guest records to third-party marketers.
          </p>
          <h2 className="font-editorial text-2xl text-[#120B12] pt-2">Contact Regarding Privacy</h2>
          <p>
            To update or remove your guest profile details, please write to{' '}
            <a href={`mailto:${BUSINESS_INFO.email}`} className="underline text-[#120B12]">
              {BUSINESS_INFO.email}
            </a>{' '}
            or call {BUSINESS_INFO.phoneDisplay}.
          </p>
        </div>
      </div>
    </main>
  );
}

export function TermsPage() {
  return (
    <main className="bg-[#FFEEC6] text-[#120B12] py-20 md:py-28">
      <div className="max-w-[820px] mx-auto px-5 sm:px-8 space-y-8">
        <div className="pb-6 border-b border-[#341F34]/20">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#341F34] mb-3">
            House Policies
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#120B12]">
            Terms &amp; Conditions
          </h1>
        </div>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#341F34]/90">
          <h2 className="font-editorial text-2xl text-[#120B12]">
            Appointments &amp; Consultations
          </h2>
          <p>
            Online appointment requests are confirmed by our concierge desk subject to specialist
            and treatment suite availability. All indicative tariffs displayed on this website are
            quoted in Indian Rupees (₹) and are confirmed individually during your pre-service
            consultation.
          </p>
          <h2 className="font-editorial text-2xl text-[#120B12]">Rescheduling &amp; Arrival</h2>
          <p>
            We kindly request 12 hours’ notice for rescheduling salon or spa appointments, and 72
            hours’ notice for Bridal Beauty Atelier bookings. Late arrivals may require adjusting
            treatment duration so subsequent guests are respected.
          </p>
          <h2 className="font-editorial text-2xl text-[#120B12]">
            Personal Comfort &amp; Allergies
          </h2>
          <p>
            Please inform your therapist or stylist of any known ingredient sensitivities, skin
            preferences, or comfort needs prior to your session. Our facial and spa rituals are
            cosmetic wellness experiences and are not intended as medical treatments.
          </p>
        </div>
      </div>
    </main>
  );
}
