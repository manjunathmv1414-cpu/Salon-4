import React from 'react';
import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, SERVICE_LIST } from '../data/salonData';
import { BotanicalEmblem } from './EditorialMedia';
import { useRouter } from './RouterContext';

export function Footer() {
  const { navigate } = useRouter();

  const handleNav = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    navigate(to);
  };

  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hello Kaaya Atelier, I would like to enquire about booking a beauty appointment.'
  )}`;

  return (
    <footer className="bg-[#120B12] text-[#FFEEC6] border-t border-[#BCB166]/25">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-16 pb-10 md:pt-24 md:pb-12">
        {/* Top Row: Brand intro + Appointment CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-[#BCB166]/20">
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3">
              <BotanicalEmblem className="w-7 h-7 text-[#BCB166]" />
              <span className="font-editorial text-2xl tracking-[0.14em] uppercase text-[#FFEEC6]">
                {BUSINESS_INFO.name}
              </span>
            </div>
            <p className="font-editorial italic text-lg text-[#BCB166]">
              “{BUSINESS_INFO.tagline}”
            </p>
            <p className="text-sm leading-relaxed text-[#FFEEC6]/75 max-w-md">
              A contemporary Indian beauty house and wellness sanctuary in Indiranagar, Bengaluru—bringing
              together bespoke hair artistry, refined nail craft, botanical facials, candlelit spa
              rituals, and timeless bridal makeup under one serene roof.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/contact#book')}
                className="px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A] transition-colors cursor-pointer whitespace-nowrap"
              >
                Request an Appointment
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] uppercase text-[#FFEEC6]/85 hover:text-[#BCB166] transition-colors border-b border-[#BCB166]/40 pb-1"
              >
                <span>WhatsApp Concierge</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#BCB166] mb-5">
              Navigation
            </h2>
            <ul className="space-y-3 text-sm text-[#FFEEC6]/80">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Services', to: '/services' },
                { label: 'Gallery', to: '/gallery' },
                { label: 'Beauty Journal', to: '/journal' },
                { label: 'FAQ', to: '/faq' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <a
                    href={link.to}
                    onClick={(e) => handleNav(e, link.to)}
                    className="hover:text-[#BCB166] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#BCB166] mb-5">
              Services
            </h2>
            <ul className="space-y-3 text-sm text-[#FFEEC6]/80">
              {SERVICE_LIST.map((service) => (
                <li key={service.slug}>
                  <a
                    href={service.route}
                    onClick={(e) => handleNav(e, service.route)}
                    className="hover:text-[#BCB166] transition-colors"
                  >
                    {service.navLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-3 space-y-5">
            <h2 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#BCB166]">
              Visit The House
            </h2>
            <div className="space-y-3.5 text-sm text-[#FFEEC6]/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#BCB166] mt-0.5 shrink-0" />
                <p className="leading-relaxed">
                  {BUSINESS_INFO.addressLine1}
                  <br />
                  {BUSINESS_INFO.addressLine2}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#BCB166] shrink-0" />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-[#BCB166] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#BCB166] shrink-0" />
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-[#BCB166] transition-colors"
                >
                  {BUSINESS_INFO.email}
                </a>
              </div>
            </div>

            <div className="pt-2 border-t border-[#BCB166]/15 space-y-1.5 text-xs text-[#FFEEC6]/70">
              <p className="text-[#BCB166] uppercase tracking-[0.14em] font-medium mb-2">
                Studio Hours
              </p>
              {BUSINESS_INFO.hours.map((row) => (
                <div key={row.days} className="flex justify-between gap-4">
                  <span>{row.days}</span>
                  <span className="text-[#FFEEC6]/90 text-right">{row.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Quiet Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FFEEC6]/60">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved. Prices listed in INR (₹).</p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#BCB166] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{BUSINESS_INFO.instagramHandle}</span>
            </a>
            <a
              href="/privacy"
              onClick={(e) => handleNav(e, '/privacy')}
              className="hover:text-[#BCB166] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => handleNav(e, '/terms')}
              className="hover:text-[#BCB166] transition-colors"
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
