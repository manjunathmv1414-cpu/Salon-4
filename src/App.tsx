import React from 'react';
import { RouterProvider, useRouter } from './components/RouterContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesOverviewPage } from './pages/ServicesOverviewPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { GalleryPage } from './pages/GalleryPage';
import { JournalArticlePage, JournalListPage } from './pages/JournalPages';
import {
  ContactPage,
  FaqPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/ContactFaqPolicyPages';
import { SERVICE_CATEGORIES, ServiceSlug } from './data/salonData';

function PageView() {
  const { path } = useRouter();

  if (path === '/') return <HomePage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/services') return <ServicesOverviewPage />;

  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '') as ServiceSlug;
    if (slug in SERVICE_CATEGORIES) {
      return <ServiceDetailPage slug={slug} />;
    }
    return <ServicesOverviewPage />;
  }

  if (path === '/gallery') return <GalleryPage />;
  if (path === '/journal') return <JournalListPage />;
  if (path.startsWith('/journal/')) {
    const slug = path.replace('/journal/', '');
    return <JournalArticlePage slug={slug} />;
  }

  if (path === '/contact') return <ContactPage />;
  if (path === '/faq') return <FaqPage />;
  if (path === '/privacy') return <PrivacyPolicyPage />;
  if (path === '/terms') return <TermsPage />;

  return <HomePage />;
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-[#120B12] text-[#FFEEC6]">
        <Navbar />
        <div className="flex-1">
          <PageView />
        </div>
        <Footer />
      </div>
    </RouterProvider>
  );
}
