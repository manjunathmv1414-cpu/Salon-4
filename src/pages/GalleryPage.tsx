import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/salonData';
import { EditorialImage, StudioArtPlate } from '../components/EditorialMedia';
import { useRouter } from '../components/RouterContext';

const CATEGORIES: Array<'All' | GalleryItem['category']> = [
  'All',
  'Hair',
  'Nails',
  'Skincare',
  'Beauty',
  'Bridal',
];

export function GalleryPage() {
  const { navigate } = useRouter();
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const visible =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((i) => i.category === filter);

  useEffect(() => {
    if (!activeItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveItem(null);
      if (e.key === 'ArrowRight') {
        const idx = visible.findIndex((i) => i.id === activeItem.id);
        if (idx >= 0) setActiveItem(visible[(idx + 1) % visible.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = visible.findIndex((i) => i.id === activeItem.id);
        if (idx >= 0) setActiveItem(visible[(idx - 1 + visible.length) % visible.length]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeItem, visible]);

  return (
    <main>
      <section className="bg-[#120B12] text-[#FFEEC6] py-20 md:py-24 border-b border-[#BCB166]/20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-4">
            <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166]">
              The Transformation &amp; Interior Archive
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.06]">
              Studio <span className="italic font-normal">Gallery.</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-[#1E1521] p-1.5 border border-[#BCB166]/25">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  filter === cat
                    ? 'bg-[#BCB166] text-[#120B12]'
                    : 'text-[#FFEEC6]/80 hover:text-[#FFEEC6]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FFEEC6] text-[#120B12] py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {visible.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveItem(item)}
                className={`group relative overflow-hidden text-left border border-[#341F34]/15 bg-[#1E1521] cursor-pointer ${
                  filter === 'All' ? item.aspectClass : 'md:col-span-6 aspect-[4/3]'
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
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120B12]/90 via-[#120B12]/45 to-transparent p-5">
                  <p className="text-[11px] tracking-[0.16em] uppercase text-[#BCB166]">
                    {item.category} · {item.subtitle}
                  </p>
                  <p className="font-editorial text-lg text-[#FFEEC6] mt-0.5">{item.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#120B12]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#1E1521] border border-[#BCB166]/30 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-20 w-10 h-10 flex items-center justify-center bg-[#120B12]/80 text-[#FFEEC6] border border-[#BCB166]/30 hover:border-[#BCB166] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-7 aspect-[4/3] md:aspect-auto md:min-h-[420px] bg-[#120B12]">
                {activeItem.image ? (
                  <EditorialImage
                    src={activeItem.image}
                    alt={activeItem.title}
                    objectPosition={activeItem.imagePosition || 'center center'}
                  />
                ) : (
                  <StudioArtPlate
                    variant={activeItem.artPlate || 'nails-gold'}
                    title={activeItem.title}
                    subtitle={activeItem.subtitle}
                    className="h-full"
                  />
                )}
              </div>
              <div className="md:col-span-5 p-7 flex flex-col justify-between text-[#FFEEC6]">
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase text-[#BCB166]">
                    {activeItem.category} · {activeItem.subtitle}
                  </p>
                  <h2 className="font-editorial text-2xl sm:text-3xl mt-3">{activeItem.title}</h2>
                  <p className="text-sm text-[#FFEEC6]/80 mt-4 leading-relaxed">
                    {activeItem.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#BCB166]/20 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveItem(null);
                      navigate('/contact#book', {
                        preselectService:
                          activeItem.category === 'Skincare'
                            ? 'Facials'
                            : activeItem.category === 'Beauty'
                            ? 'Beauty Essentials'
                            : activeItem.category === 'Bridal'
                            ? 'Bridal Makeup'
                            : activeItem.category,
                        preselectNote: `Enquiring about look: ${activeItem.title}`,
                      });
                    }}
                    className="px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A] cursor-pointer"
                  >
                    Book This Look
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous gallery item"
                      onClick={() => {
                        const idx = visible.findIndex((i) => i.id === activeItem.id);
                        setActiveItem(visible[(idx - 1 + visible.length) % visible.length]);
                      }}
                      className="w-9 h-9 flex items-center justify-center border border-[#BCB166]/30 hover:border-[#BCB166] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next gallery item"
                      onClick={() => {
                        const idx = visible.findIndex((i) => i.id === activeItem.id);
                        setActiveItem(visible[(idx + 1) % visible.length]);
                      }}
                      className="w-9 h-9 flex items-center justify-center border border-[#BCB166]/30 hover:border-[#BCB166] cursor-pointer"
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
    </main>
  );
}
