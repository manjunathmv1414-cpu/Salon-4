import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SERVICE_LIST } from '../data/salonData';
import { useRouter } from './RouterContext';

export function Navbar() {
  const { path, navigate } = useRouter();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [path]);

  const handleLink = (e: React.MouseEvent, to: string) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#1E1521]/95 backdrop-blur-md border-b border-[#BCB166]/20">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single clean wordmark */}
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="font-editorial text-xl md:text-2xl tracking-[0.14em] uppercase text-[#FFEEC6] hover:text-[#BCB166] transition-colors duration-200 whitespace-nowrap shrink-0"
        >
          Kaaya Atelier
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#FFEEC6]/85"
        >
          <a
            href="/about"
            onClick={(e) => handleLink(e, '/about')}
            className={`py-1 border-b transition-colors duration-200 whitespace-nowrap shrink-0 ${
              path === '/about'
                ? 'text-[#FFEEC6] border-[#BCB166]'
                : 'border-transparent hover:text-[#FFEEC6] hover:border-[#BCB166]/60'
            }`}
          >
            About
          </a>

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`inline-flex items-center gap-1.5 py-1 border-b transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                path.startsWith('/services')
                  ? 'text-[#FFEEC6] border-[#BCB166]'
                  : 'border-transparent hover:text-[#FFEEC6] hover:border-[#BCB166]/60'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#BCB166] transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[320px]">
                <div className="bg-[#1E1521] border border-[#BCB166]/25 shadow-2xl p-5">
                  <a
                    href="/services"
                    onClick={(e) => handleLink(e, '/services')}
                    className="block pb-3 mb-3 border-b border-[#BCB166]/20 text-xs tracking-[0.18em] uppercase text-[#BCB166] hover:text-[#FFEEC6] transition-colors"
                  >
                    Explore All Six Studios
                  </a>
                  <ul className="space-y-1.5">
                    {SERVICE_LIST.map((service) => (
                      <li key={service.slug}>
                        <a
                          href={service.route}
                          onClick={(e) => handleLink(e, service.route)}
                          className={`flex items-center justify-between py-2 px-2.5 text-sm transition-colors ${
                            path === service.route
                              ? 'bg-[#341F34] text-[#FFEEC6]'
                              : 'text-[#FFEEC6]/85 hover:bg-[#341F34]/60 hover:text-[#FFEEC6]'
                          }`}
                        >
                          <span className="font-medium">{service.navLabel}</span>
                          <span className="text-[11px] text-[#BCB166]/80 font-editorial italic">
                            Studio
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <a
            href="/services/bridal"
            onClick={(e) => handleLink(e, '/services/bridal')}
            className={`py-1 border-b transition-colors duration-200 whitespace-nowrap shrink-0 ${
              path === '/services/bridal'
                ? 'text-[#FFEEC6] border-[#BCB166]'
                : 'border-transparent hover:text-[#FFEEC6] hover:border-[#BCB166]/60'
            }`}
          >
            Bridal
          </a>

          <a
            href="/gallery"
            onClick={(e) => handleLink(e, '/gallery')}
            className={`py-1 border-b transition-colors duration-200 whitespace-nowrap shrink-0 ${
              path === '/gallery'
                ? 'text-[#FFEEC6] border-[#BCB166]'
                : 'border-transparent hover:text-[#FFEEC6] hover:border-[#BCB166]/60'
            }`}
          >
            Gallery
          </a>

          <a
            href="/journal"
            onClick={(e) => handleLink(e, '/journal')}
            className={`py-1 border-b transition-colors duration-200 whitespace-nowrap shrink-0 ${
              path.startsWith('/journal')
                ? 'text-[#FFEEC6] border-[#BCB166]'
                : 'border-transparent hover:text-[#FFEEC6] hover:border-[#BCB166]/60'
            }`}
          >
            Journal
          </a>
        </nav>

        {/* Zone 3: Single primary action (+ mobile menu toggle on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigate('/contact#book')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#FFEEC6] border border-[#BCB166]/30 hover:border-[#BCB166] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#120B12] border-t border-[#BCB166]/20 px-6 py-6 max-h-[82vh] overflow-y-auto">
          <nav aria-label="Mobile navigation" className="space-y-4">
            {[
              { label: 'Home', to: '/' },
              { label: 'About Us', to: '/about' },
              { label: 'All Services', to: '/services' },
              { label: 'Gallery', to: '/gallery' },
              { label: 'The Beauty Journal', to: '/journal' },
              { label: 'FAQ', to: '/faq' },
              { label: 'Contact & Booking', to: '/contact' },
            ].map((item) => (
              <a
                key={item.to}
                href={item.to}
                onClick={(e) => handleLink(e, item.to)}
                className={`block py-2 text-base font-medium border-b border-[#BCB166]/10 ${
                  path === item.to ? 'text-[#BCB166]' : 'text-[#FFEEC6]'
                }`}
              >
                {item.label}
              </a>
            ))}

            <div className="pt-2">
              <p className="text-xs tracking-[0.18em] uppercase text-[#BCB166] mb-3">
                Signature Studios
              </p>
              <div className="grid grid-cols-2 gap-2">
                {SERVICE_LIST.map((service) => (
                  <a
                    key={service.slug}
                    href={service.route}
                    onClick={(e) => handleLink(e, service.route)}
                    className="py-2.5 px-3 bg-[#1E1521] border border-[#BCB166]/15 text-sm text-[#FFEEC6]/90 hover:border-[#BCB166]/50"
                  >
                    {service.navLabel}
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={() => navigate('/contact#book')}
                className="w-full py-3.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A] transition-colors cursor-pointer"
              >
                Book Your Experience
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
