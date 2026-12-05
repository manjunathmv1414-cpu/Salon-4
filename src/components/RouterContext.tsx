import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { JOURNAL_ARTICLES, SERVICE_CATEGORIES, ServiceSlug } from '../data/salonData';

interface RouterContextValue {
  path: string;
  navigate: (to: string, options?: { preselectService?: string; preselectNote?: string }) => void;
  preselectedService: string;
  preselectedNote: string;
  setBookingIntent: (service: string, note?: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

function normalizePath(raw: string): string {
  if (!raw || raw === '') return '/';
  const cleaned = raw.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

function getPageSeo(path: string): { title: string; description: string } {
  if (path === '/') {
    return {
      title: 'Kaaya Atelier – Luxury Indian Salon & Spa | Hair, Bridal & Wellness',
      description:
        'Discover bespoke hair styling, nail artistry, botanical facials, spa rituals, and Indian bridal makeup at Kaaya Atelier in Bengaluru.',
    };
  }
  if (path === '/about') {
    return {
      title: 'About Us – Kaaya Atelier Luxury Indian Salon & Spa',
      description:
        'Explore the philosophy, architecture, and unhurried client experience at Kaaya Atelier on Indiranagar 100 Feet Road, Bengaluru.',
    };
  }
  if (path === '/services') {
    return {
      title: 'Beauty & Spa Services – Kaaya Atelier | Tariffs in ₹',
      description:
        'Browse Hair, Nails, Facials, Beauty Essentials, Spa & Wellness, and Bridal Makeup services with transparent indicative Indian Rupee pricing.',
    };
  }
  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '') as ServiceSlug;
    const cat = SERVICE_CATEGORIES[slug];
    if (cat) {
      return {
        title: `${cat.navLabel} Services – ${cat.eyebrow} | Kaaya Atelier`,
        description: `${cat.description} Explore personalised ${cat.navLabel.toLowerCase()} treatments and starting tariffs in ₹ at Kaaya Atelier.`,
      };
    }
  }
  if (path === '/gallery') {
    return {
      title: 'Beauty Transformation Gallery – Kaaya Atelier',
      description:
        'Explore curated hair styling, nail artistry, skincare sanctuary, bridal makeup, and luxury interior photography from Kaaya Atelier.',
    };
  }
  if (path === '/journal') {
    return {
      title: 'The Beauty Journal – Kaaya Atelier Editorial',
      description:
        'Read hair care guides, Indian bridal beauty timelines, skincare rituals, nail trends, and spa wellness notes from Kaaya Atelier.',
    };
  }
  if (path.startsWith('/journal/')) {
    const slug = path.replace('/journal/', '');
    const article = JOURNAL_ARTICLES.find((a) => a.slug === slug);
    if (article) {
      return {
        title: `${article.title} | The Beauty Journal – Kaaya Atelier`,
        description: article.excerpt,
      };
    }
  }
  if (path === '/contact') {
    return {
      title: 'Contact & Book Appointment – Kaaya Atelier Bengaluru',
      description:
        'Request an appointment or bridal consultation at Kaaya Atelier, Indiranagar, Bengaluru. Call, WhatsApp, or submit an online enquiry.',
    };
  }
  if (path === '/faq') {
    return {
      title: 'Frequently Asked Questions – Kaaya Atelier Salon & Spa',
      description:
        'Answers to common questions about appointments, Indian Rupee service tariffs, bridal consultations, skincare preparation, and hygiene policies.',
    };
  }
  if (path === '/privacy') {
    return {
      title: 'Privacy Policy – Kaaya Atelier',
      description: 'How Kaaya Atelier protects your appointment enquiries and personal contact information.',
    };
  }
  if (path === '/terms') {
    return {
      title: 'Terms & Conditions – Kaaya Atelier',
      description: 'Appointment scheduling, bridal consultation, and salon service terms for Kaaya Atelier.',
    };
  }
  return {
    title: 'Kaaya Atelier – Luxury Indian Salon & Spa',
    description: 'The Art of Beauty. The Luxury of You.',
  };
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [path, setPath] = useState<string>(() => normalizePath(window.location.pathname));
  const [preselectedService, setPreselectedService] = useState<string>('Hair');
  const [preselectedNote, setPreselectedNote] = useState<string>('');

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const seo = getPageSeo(path);
    document.title = seo.title;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', seo.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', seo.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', seo.description);
  }, [path]);

  const setBookingIntent = useCallback((service: string, note = '') => {
    if (service) setPreselectedService(service);
    setPreselectedNote(note);
  }, []);

  const navigate = useCallback(
    (to: string, options?: { preselectService?: string; preselectNote?: string }) => {
      if (options?.preselectService) {
        setPreselectedService(options.preselectService);
      }
      if (options?.preselectNote !== undefined) {
        setPreselectedNote(options.preselectNote);
      }

      const [rawRoute, hash] = to.split('#');
      const targetPath = normalizePath(rawRoute || '/');

      if (targetPath !== path) {
        window.history.pushState({}, '', hash ? `${targetPath}#${hash}` : targetPath);
        setPath(targetPath);
      }

      if (hash) {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [path]
  );

  return (
    <RouterContext.Provider
      value={{ path, navigate, preselectedService, preselectedNote, setBookingIntent }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used inside RouterProvider');
  return ctx;
}
