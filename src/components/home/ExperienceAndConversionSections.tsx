import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  X,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  GALLERY_ITEMS,
  GUEST_REFLECTIONS,
  GalleryItem,
  JOURNAL_ARTICLES,
  SALON_IMAGES,
  SALON_SPACES,
  SPECIAL_EXPERIENCES,
  WHY_CHOOSE_PILLARS,
} from '../../data/salonData';
import { BotanicalEmblem, EditorialImage, StudioArtPlate } from '../EditorialMedia';
import { AppointmentForm } from '../AppointmentForm';
import { useRouter } from '../RouterContext';

const GALLERY_FILTERS: Array<'All' | GalleryItem['category']> = [
  'All',
  'Hair',
  'Nails',
  'Skincare',
  'Beauty',
  'Bridal',
];

export function ExperienceAndConversionSections() {
  const { navigate } = useRouter();
  const [galleryFilter, setGalleryFilter] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [spaceIndex, setSpaceIndex] = useState(0);
  const [reflectionIndex, setReflectionIndex] = useState(0);

  const filteredGallery =
    galleryFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  const featuredJournal = JOURNAL_ARTICLES.filter((a) => a.featured).slice(0, 3);
  const activeSpace = SALON_SPACES[spaceIndex];
  const activeReflection = GUEST_REFLECTIONS[reflectionIndex];

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowRight') {
        const idx = filteredGallery.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0) setLightboxItem(filteredGallery[(idx + 1) % filteredGallery.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = filteredGallery.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0)
          setLightboxItem(
            filteredGallery[(idx - 1 + filteredGallery.length) % filteredGallery.length]
          );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem, filteredGallery]);

  return (
    <>
      {/* SECTION 09: THE BEAUTY TRANSFORMATION GALLERY (CHAMPAGNE EDITORIAL COLLAGE) */}
      <section className="bg-[#FFEEC6] text-[#120B12] py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#341F34] mb-3">
                The Visual Edit
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#120B12]">
                Beauty &amp; Studio{' '}
                <span className="italic font-normal">Transformations.</span>
              </h2>
            </div>

            {/* Category filter controls */}
            <div className="flex flex-wrap items-center gap-1.5 bg-[#F5E1B3] p-1.5 border border-[#341F34]/15">
              {GALLERY_FILTERS.map((cat) => {
                const active = galleryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setGalleryFilter(cat)}
                    className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#120B12] text-[#FFEEC6]'
                        : 'text-[#341F34] hover:text-[#120B12]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Asymmetric Collage */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {filteredGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className={`group relative overflow-hidden text-left border border-[#341F34]/15 bg-[#1E1521] cursor-pointer ${
                  galleryFilter === 'All' ? item.aspectClass : 'md:col-span-6 aspect-[4/3]'
                }`}
              >
                {item.image ? (
                  <EditorialImage
                    src={item.image}
                    alt={`${item.title} — ${item.subtitle}`}
                    objectPosition={item.imagePosition || 'center center'}
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <StudioArtPlate
                    variant={item.artPlate || 'nails-gold'}
                    title={item.title}
                    subtitle={item.subtitle}
                    className="h-full w-full"
                  />
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120B12]/90 via-[#120B12]/40 to-transparent p-5 opacity-95 group-hover:opacity-100 transition-opacity">
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#BCB166]">
                    {item.category} · {item.subtitle}
                  </p>
                  <p className="font-editorial text-lg text-[#FFEEC6] mt-0.5">{item.title}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-10 flex justify-end">
            <button
              type="button"
              onClick={() => navigate('/gallery')}
              className="group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#120B12] border-b border-[#120B12] pb-1.5 hover:border-[#BCB166] transition-colors cursor-pointer"
            >
              <span>View Complete Gallery</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Lightbox Modal */}
        {lightboxItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            className="fixed inset-0 z-50 bg-[#120B12]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxItem(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-[#1E1521] border border-[#BCB166]/30 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-[#120B12]/80 text-[#FFEEC6] border border-[#BCB166]/30 hover:border-[#BCB166] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-7 aspect-[4/3] md:aspect-auto md:min-h-[420px] bg-[#120B12]">
                  {lightboxItem.image ? (
                    <EditorialImage
                      src={lightboxItem.image}
                      alt={lightboxItem.title}
                      objectPosition={lightboxItem.imagePosition || 'center center'}
                    />
                  ) : (
                    <StudioArtPlate
                      variant={lightboxItem.artPlate || 'nails-gold'}
                      title={lightboxItem.title}
                      subtitle={lightboxItem.subtitle}
                      className="h-full"
                    />
                  )}
                </div>
                <div className="md:col-span-5 p-7 flex flex-col justify-between">
                  <div>
                    <p className="text-xs tracking-[0.2em] uppercase text-[#BCB166]">
                      {lightboxItem.category} · {lightboxItem.subtitle}
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-3xl text-[#FFEEC6] mt-3">
                      {lightboxItem.title}
                    </h3>
                    <p className="text-sm text-[#FFEEC6]/80 mt-4 leading-relaxed">
                      {lightboxItem.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#BCB166]/20 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        setLightboxItem(null);
                        navigate('/contact#book', {
                          preselectService:
                            lightboxItem.category === 'Skincare'
                              ? 'Facials'
                              : lightboxItem.category === 'Beauty'
                              ? 'Beauty Essentials'
                              : lightboxItem.category === 'Bridal'
                              ? 'Bridal Makeup'
                              : lightboxItem.category,
                          preselectNote: `Inspired by "${lightboxItem.title}" from the gallery.`,
                        });
                      }}
                      className="px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A] cursor-pointer"
                    >
                      Enquire This Look
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Previous image"
                        onClick={() => {
                          const idx = filteredGallery.findIndex((i) => i.id === lightboxItem.id);
                          setLightboxItem(
                            filteredGallery[
                              (idx - 1 + filteredGallery.length) % filteredGallery.length
                            ]
                          );
                        }}
                        className="w-9 h-9 flex items-center justify-center border border-[#BCB166]/30 text-[#FFEEC6] hover:border-[#BCB166] cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next image"
                        onClick={() => {
                          const idx = filteredGallery.findIndex((i) => i.id === lightboxItem.id);
                          setLightboxItem(filteredGallery[(idx + 1) % filteredGallery.length]);
                        }}
                        className="w-9 h-9 flex items-center justify-center border border-[#BCB166]/30 text-[#FFEEC6] hover:border-[#BCB166] cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* SECTION 10: THE SALON EXPERIENCE (DEEP BLACK PLUM CINEMATIC SEQUENCE) */}
      <section className="bg-[#120B12] text-[#FFEEC6] py-20 md:py-28 border-t border-[#BCB166]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166] mb-3">
                The Salon Experience
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#FFEEC6]">
                Designed Around{' '}
                <span className="italic font-normal">Your Comfort.</span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous studio room"
                onClick={() =>
                  setSpaceIndex((prev) => (prev - 1 + SALON_SPACES.length) % SALON_SPACES.length)
                }
                className="w-11 h-11 flex items-center justify-center border border-[#BCB166]/35 text-[#FFEEC6] hover:border-[#BCB166] hover:text-[#BCB166] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <span className="text-xs text-[#BCB166] tabular-nums px-2">
                0{spaceIndex + 1} / 0{SALON_SPACES.length}
              </span>
              <button
                type="button"
                aria-label="Next studio room"
                onClick={() => setSpaceIndex((prev) => (prev + 1) % SALON_SPACES.length)}
                className="w-11 h-11 flex items-center justify-center border border-[#BCB166]/35 text-[#FFEEC6] hover:border-[#BCB166] hover:text-[#BCB166] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-8 aspect-[16/10] overflow-hidden border border-[#BCB166]/25">
              <EditorialImage
                src={activeSpace.image}
                alt={`${activeSpace.name} — ${activeSpace.zone} at Kaaya Atelier`}
                objectPosition={activeSpace.imagePosition}
              />
            </div>

            <div className="lg:col-span-4 bg-[#1E1521] border border-[#BCB166]/20 p-7 sm:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <p className="text-xs tracking-[0.2em] uppercase text-[#BCB166]">
                  {activeSpace.number} · {activeSpace.zone}
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#FFEEC6]">
                  {activeSpace.name}
                </h3>
                <p className="text-sm text-[#FFEEC6]/80 leading-relaxed">
                  {activeSpace.description}
                </p>
                <p className="text-xs text-[#D8C6A0] pt-3 border-t border-[#BCB166]/15">
                  {activeSpace.detail}
                </p>
              </div>

              <div className="pt-8 space-y-2">
                {SALON_SPACES.map((space, idx) => (
                  <button
                    key={space.id}
                    type="button"
                    onClick={() => setSpaceIndex(idx)}
                    className={`w-full flex items-center justify-between py-2.5 px-3 text-xs text-left transition-colors cursor-pointer ${
                      idx === spaceIndex
                        ? 'bg-[#341F34] text-[#FFEEC6] border-b border-[#BCB166]'
                        : 'text-[#FFEEC6]/65 hover:text-[#FFEEC6]'
                    }`}
                  >
                    <span>
                      {space.number}. {space.name}
                    </span>
                    <span className="text-[#BCB166]/80">{space.zone}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: WHY CLIENTS CHOOSE OUR BEAUTY HOUSE (DARK AUBERGINE TWO-COLUMN EDITORIAL) */}
      <section className="bg-[#1E1521] text-[#FFEEC6] py-20 md:py-28 border-t border-[#BCB166]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166]">
                The House Standard
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#FFEEC6]">
                Why Guests Choose{' '}
                <span className="italic font-normal">Kaaya Atelier.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#FFEEC6]/80 leading-relaxed max-w-md">
                Quiet craftsmanship, attentive listening, and a genuinely calm atmosphere guide
                every hour you spend within our Indiranagar house.
              </p>
              <div className="pt-3">
                <BotanicalEmblem className="w-10 h-10 text-[#BCB166]/65" />
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#BCB166]/20 border-t border-b border-[#BCB166]/20">
              {WHY_CHOOSE_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
                >
                  <span className="sm:col-span-2 font-editorial italic text-2xl text-[#BCB166] tabular-nums">
                    {pillar.number}.
                  </span>
                  <div className="sm:col-span-10 space-y-2">
                    <h3 className="font-editorial text-xl sm:text-2xl text-[#FFEEC6]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#FFEEC6]/78 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: THE BEAUTY JOURNAL (CHAMPAGNE EDITORIAL PUBLICATION) */}
      <section className="bg-[#FFEEC6] text-[#120B12] py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14 pb-6 border-b border-[#341F34]/15">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#341F34] mb-3">
                Editorial Notes
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#120B12]">
                The Beauty Journal.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/journal')}
              className="group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#120B12] border-b border-[#120B12] pb-1.5 hover:border-[#BCB166] cursor-pointer self-start sm:self-auto"
            >
              <span>All Editorial Stories</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Asymmetric 3-article magazine layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* Lead Featured Article */}
            {featuredJournal[0] && (
              <article className="lg:col-span-7 flex flex-col">
                <a
                  href={`/journal/${featuredJournal[0].slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/journal/${featuredJournal[0].slug}`);
                  }}
                  className="group block overflow-hidden aspect-[16/10] border border-[#341F34]/15"
                >
                  <EditorialImage
                    src={featuredJournal[0].image}
                    alt={featuredJournal[0].title}
                    objectPosition={featuredJournal[0].imagePosition}
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                </a>
                <div className="pt-6 space-y-3">
                  <div className="flex items-center gap-2 text-xs text-[#341F34]/75">
                    <span>{featuredJournal[0].category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredJournal[0].readTime}</span>
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-3xl leading-snug text-[#120B12]">
                    <a
                      href={`/journal/${featuredJournal[0].slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/journal/${featuredJournal[0].slug}`);
                      }}
                      className="hover:text-[#341F34] transition-colors"
                    >
                      {featuredJournal[0].title}
                    </a>
                  </h3>
                  <p className="text-sm sm:text-base text-[#341F34]/85 leading-relaxed max-w-xl">
                    {featuredJournal[0].excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => navigate(`/journal/${featuredJournal[0].slug}`)}
                    className="inline-flex items-center gap-2 pt-2 text-xs font-semibold tracking-[0.15em] uppercase text-[#120B12] hover:text-[#341F34] cursor-pointer"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            )}

            {/* Two staggered editorial side stories */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-10">
              {featuredJournal.slice(1, 3).map((article) => (
                <article
                  key={article.slug}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pb-8 border-b border-[#341F34]/15 last:border-b-0 last:pb-0"
                >
                  <a
                    href={`/journal/${article.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/journal/${article.slug}`);
                    }}
                    className="sm:col-span-5 aspect-[4/5] overflow-hidden border border-[#341F34]/15 block group"
                  >
                    <EditorialImage
                      src={article.image}
                      alt={article.title}
                      objectPosition={article.imagePosition}
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                  </a>
                  <div className="sm:col-span-7 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs text-[#341F34]/70">
                      <span>{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-editorial text-xl leading-snug text-[#120B12]">
                      <a
                        href={`/journal/${article.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigate(`/journal/${article.slug}`);
                        }}
                        className="hover:text-[#341F34] transition-colors"
                      >
                        {article.title}
                      </a>
                    </h3>
                    <p className="text-xs sm:text-sm text-[#341F34]/80 leading-relaxed">
                      {article.excerpt}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate(`/journal/${article.slug}`)}
                      className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold tracking-[0.14em] uppercase text-[#120B12] hover:text-[#341F34] cursor-pointer"
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: CLIENT LOVE & EXPERIENCES (SOFT CHAMPAGNE HORIZONTAL SLIDER) */}
      <section className="bg-[#F5E1B3] text-[#120B12] py-20 md:py-24 border-t border-[#341F34]/15">
        <div className="max-w-[1100px] mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#341F34] mb-6">
            Guest Notes &amp; Studio Reflections
          </p>

          <div
            aria-hidden="true"
            className="font-editorial text-6xl leading-none text-[#8C803F]/60 mb-2 select-none"
          >
            “
          </div>

          <blockquote className="font-editorial italic text-2xl sm:text-3xl lg:text-[2.15rem] leading-[1.35] text-[#120B12] max-w-3xl mx-auto">
            {activeReflection.quote}
          </blockquote>

          <div className="mt-7 flex items-center justify-center gap-3 text-xs tracking-[0.15em] uppercase text-[#341F34]">
            <span className="font-semibold">{activeReflection.visitContext}</span>
            <span aria-hidden="true">·</span>
            <span>{activeReflection.serviceCategory}</span>
          </div>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous reflection"
              onClick={() =>
                setReflectionIndex(
                  (prev) => (prev - 1 + GUEST_REFLECTIONS.length) % GUEST_REFLECTIONS.length
                )
              }
              className="w-10 h-10 flex items-center justify-center border border-[#341F34]/30 text-[#120B12] hover:bg-[#120B12] hover:text-[#FFEEC6] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2">
              {GUEST_REFLECTIONS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Read guest reflection ${idx + 1}`}
                  onClick={() => setReflectionIndex(idx)}
                  className={`h-1.5 transition-all cursor-pointer ${
                    idx === reflectionIndex
                      ? 'w-8 bg-[#120B12]'
                      : 'w-2.5 bg-[#341F34]/30 hover:bg-[#341F34]/60'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next reflection"
              onClick={() =>
                setReflectionIndex((prev) => (prev + 1) % GUEST_REFLECTIONS.length)
              }
              className="w-10 h-10 flex items-center justify-center border border-[#341F34]/30 text-[#120B12] hover:bg-[#120B12] hover:text-[#FFEEC6] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 14: BEAUTY MEMBERSHIP & SPECIAL EXPERIENCES (RICH BURGUNDY PLUM) */}
      <section className="bg-[#341F34] text-[#FFEEC6] py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166]">
                Curated Studio Experiences
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#FFEEC6]">
                Make Time for <span className="italic font-normal">Yourself.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#FFEEC6]/80 leading-relaxed max-w-lg">
                Whether preparing for a festive season, gifting an afternoon of spa stillness, or
                curating a multi-visit pre-bridal calendar, our concierge crafts personalised
                itineraries around your schedule.
              </p>

              <ul className="pt-2 divide-y divide-[#BCB166]/20 border-t border-b border-[#BCB166]/20">
                {SPECIAL_EXPERIENCES.map((exp) => (
                  <li key={exp.title} className="py-3.5">
                    <h3 className="text-sm font-semibold text-[#FFEEC6]">{exp.title}</h3>
                    <p className="text-xs text-[#FFEEC6]/75 mt-0.5 leading-relaxed">
                      {exp.summary}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    navigate('/#book-appointment', {
                      preselectService: 'Spa & Wellness',
                      preselectNote:
                        'I would like to enquire about Personalised Beauty Packages & Seasonal Experiences.',
                    })
                  }
                  className="px-7 py-4 text-xs font-semibold tracking-[0.15em] uppercase bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A] transition-colors cursor-pointer"
                >
                  Enquire About Packages
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden border border-[#BCB166]/30">
                <EditorialImage
                  src={SALON_IMAGES.spaSanctuary}
                  alt="Curated spa and beauty ritual experience at Kaaya Atelier"
                  fallbackLabel="Make Time for Yourself"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120B12]/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                  <p className="font-editorial italic text-xl text-[#FFEEC6] max-w-sm">
                    Personalised rituals crafted individually by our Indiranagar concierge desk.
                  </p>
                  <BotanicalEmblem className="w-8 h-8 text-[#BCB166] shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 15: APPOINTMENT BOOKING EXPERIENCE (DEEP BLACK PLUM) */}
      <section
        id="book-appointment"
        className="bg-[#120B12] text-[#FFEEC6] py-20 md:py-28 border-t border-[#BCB166]/20"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166]">
                Reservations &amp; Enquiries
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#FFEEC6]">
                Your Next Beauty Experience{' '}
                <span className="italic font-normal">Starts Here.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#FFEEC6]/80 leading-relaxed">
                Tell us what you are looking for, and our team will help you with your appointment
                enquiry.
              </p>

              <div className="pt-6 mt-6 border-t border-[#BCB166]/20 space-y-4 text-sm text-[#FFEEC6]/80">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#BCB166] mb-1">
                    Bengaluru Flagship
                  </p>
                  <p>
                    {BUSINESS_INFO.addressLine1}, {BUSINESS_INFO.addressLine2}
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#BCB166] mb-1">
                    Concierge Hours
                  </p>
                  <p>Tue–Fri: 10:00 AM – 8:30 PM · Sat–Sun: 9:30 AM – 9:00 PM</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 16: INSTAGRAM BEAUTY FEED (DARK AUBERGINE IRREGULAR COLLAGE) */}
      <section className="bg-[#1E1521] text-[#FFEEC6] py-20 md:py-24 border-t border-[#BCB166]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166] mb-2">
                Inside The House
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#FFEEC6]">
                Follow {BUSINESS_INFO.instagramHandle}
              </h2>
            </div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase border border-[#BCB166]/45 text-[#FFEEC6] hover:bg-[#BCB166] hover:text-[#120B12] transition-colors self-start sm:self-auto"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow on Instagram</span>
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-12 gap-4 items-stretch">
            <div className="col-span-2 md:col-span-4 aspect-[4/5] overflow-hidden border border-[#BCB166]/20 relative group">
              <EditorialImage
                src={SALON_IMAGES.hairStudio}
                alt="Behind the scenes hair styling at Kaaya Atelier"
                objectPosition="center top"
                className="transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#120B12]/85 to-transparent text-xs text-[#FFEEC6]">
                Signature Espresso Blowout
              </div>
            </div>

            <div className="col-span-1 md:col-span-3 flex flex-col gap-4">
              <div className="flex-1 aspect-square overflow-hidden border border-[#BCB166]/20 relative group">
                <EditorialImage
                  src={SALON_IMAGES.salonInterior}
                  alt="Travertine mirrors inside Kaaya Atelier"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 aspect-[4/3] overflow-hidden border border-[#BCB166]/20 relative">
                <StudioArtPlate
                  variant="nails-gold"
                  title="Gold-Foil Nail Edit"
                  className="h-full p-4"
                />
              </div>
            </div>

            <div className="col-span-1 md:col-span-5 flex flex-col gap-4">
              <div className="aspect-[16/10] overflow-hidden border border-[#BCB166]/20 relative group">
                <EditorialImage
                  src={SALON_IMAGES.spaSanctuary}
                  alt="Evening diya lighting inside the spa suite"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#120B12]/85 to-transparent text-xs text-[#FFEEC6]">
                  Evening Botanical Spa Prep
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 flex-1">
                <div className="aspect-[4/3] overflow-hidden border border-[#BCB166]/20 group">
                  <EditorialImage
                    src={SALON_IMAGES.facialSanctuary}
                    alt="Morning botanical skincare glow"
                    objectPosition="center 20%"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden border border-[#BCB166]/20 group">
                  <EditorialImage
                    src={SALON_IMAGES.heroCampaign}
                    alt="Bridal beauty campaign evening look"
                    objectPosition="82% 20%"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
