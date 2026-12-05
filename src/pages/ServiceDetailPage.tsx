import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import {
  NAIL_ARTISTRY_LOOKS,
  SALON_IMAGES,
  SERVICE_CATEGORIES,
  SERVICE_LIST,
  ServiceSlug,
  formatInr,
} from '../data/salonData';
import { BotanicalCornerLine, EditorialImage, StudioArtPlate } from '../components/EditorialMedia';
import { BridalEnquiryForm } from '../components/BridalEnquiryForm';
import { useRouter } from '../components/RouterContext';

interface ServiceDetailPageProps {
  slug: ServiceSlug;
}

export function ServiceDetailPage({ slug }: ServiceDetailPageProps) {
  const { navigate } = useRouter();
  const category = SERVICE_CATEGORIES[slug];
  const [selectedNailLookId, setSelectedNailLookId] = useState(NAIL_ARTISTRY_LOOKS[0].id);

  const isLight = category.theme === 'light';
  const siblingServices = SERVICE_LIST.filter((s) => s.slug !== slug);
  const activeNailLook =
    NAIL_ARTISTRY_LOOKS.find((l) => l.id === selectedNailLookId) || NAIL_ARTISTRY_LOOKS[0];

  return (
    <main>
      {/* Hero Header tailored to studio visual identity */}
      <section
        className={`relative overflow-hidden py-16 md:py-24 border-b ${
          isLight
            ? 'bg-[#FFEEC6] text-[#120B12] border-[#341F34]/15'
            : category.theme === 'burgundy'
            ? 'bg-[#341F34] text-[#FFEEC6] border-[#BCB166]/20'
            : 'bg-[#120B12] text-[#FFEEC6] border-[#BCB166]/20'
        }`}
      >
        {isLight && (
          <BotanicalCornerLine className="pointer-events-none absolute top-0 right-0 w-56 h-56 text-[#8C803F]/35" />
        )}

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8">
          <button
            type="button"
            onClick={() => navigate('/services')}
            className={`inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase mb-8 cursor-pointer transition-colors ${
              isLight ? 'text-[#341F34] hover:text-[#120B12]' : 'text-[#BCB166] hover:text-[#FFEEC6]'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Six Studios</span>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p
                className={`text-xs font-semibold tracking-[0.22em] uppercase ${
                  isLight ? 'text-[#341F34]' : 'text-[#BCB166]'
                }`}
              >
                {category.eyebrow}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.06]">
                {category.headline}
              </h1>
              <p
                className={`text-base leading-relaxed max-w-xl ${
                  isLight ? 'text-[#341F34]/90' : 'text-[#FFEEC6]/85'
                }`}
              >
                {category.editorialIntro}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    navigate(slug === 'bridal' ? '/services/bridal#bridal-form' : '/contact#book', {
                      preselectService: category.navLabel,
                    })
                  }
                  className={`px-7 py-4 text-xs font-semibold tracking-[0.15em] uppercase transition-colors cursor-pointer ${
                    isLight
                      ? 'bg-[#120B12] text-[#FFEEC6] hover:bg-[#341F34]'
                      : 'bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A]'
                  }`}
                >
                  {slug === 'bridal' ? 'Plan Your Bridal Look' : `Book ${category.navLabel} Service`}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              {slug === 'nails' ? (
                <StudioArtPlate
                  variant="nails-gold"
                  title={activeNailLook.title}
                  subtitle={`${activeNailLook.finish} · From ${formatInr(activeNailLook.priceInr)}`}
                  swatchHex={activeNailLook.swatchHex}
                  accentHex={activeNailLook.accentHex}
                  className="min-h-[400px]"
                />
              ) : slug === 'beauty-essentials' ? (
                <StudioArtPlate
                  variant="essentials-palette"
                  title="The Complete Beauty Edit"
                  subtitle="Tailored Makeup, Brows, Lashes & Finishing Rituals"
                  className="min-h-[400px]"
                />
              ) : (
                <div
                  className={`aspect-[4/3] overflow-hidden border ${
                    isLight ? 'border-[#341F34]/15' : 'border-[#BCB166]/30'
                  }`}
                >
                  <EditorialImage
                    src={category.heroImage}
                    alt={category.heroAlt}
                    objectPosition={
                      slug === 'bridal'
                        ? '80% 18%'
                        : slug === 'hair'
                        ? 'center top'
                        : 'center 25%'
                    }
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Nail Finishes Interactive Lookbook (Nails Studio Exclusive) */}
      {slug === 'nails' && (
        <section className="bg-[#1E1521] text-[#FFEEC6] py-16 border-b border-[#BCB166]/20">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
            <p className="text-xs tracking-[0.2em] uppercase text-[#BCB166] mb-3">
              Nail Inspiration Edit
            </p>
            <h2 className="font-editorial text-3xl text-[#FFEEC6] mb-8">
              Explore Our Signature Finishes
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {NAIL_ARTISTRY_LOOKS.map((look) => {
                const active = look.id === selectedNailLookId;
                return (
                  <button
                    key={look.id}
                    type="button"
                    onClick={() => setSelectedNailLookId(look.id)}
                    className={`text-left p-5 border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#341F34] border-[#BCB166]'
                        : 'bg-[#120B12] border-[#BCB166]/20 hover:border-[#BCB166]/55'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className="w-9 h-9 rounded-full border border-[#BCB166]/50"
                        style={{ backgroundColor: look.swatchHex }}
                      />
                      <span className="text-xs text-[#BCB166] tabular-nums">
                        From {formatInr(look.priceInr)}
                      </span>
                    </div>
                    <h3 className="font-editorial text-lg text-[#FFEEC6]">{look.title}</h3>
                    <p className="text-xs text-[#BCB166]/85 mt-1">{look.finish}</p>
                    <p className="text-xs text-[#FFEEC6]/75 mt-2.5 leading-relaxed">
                      {look.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Detailed Service Menu & Indian Rupee Tariffs */}
      <section className="bg-[#1E1521] text-[#FFEEC6] py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#BCB166]/20">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166] mb-2">
                Treatment Menu &amp; Tariffs
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#FFEEC6]">
                {category.navLabel} Experiences
              </h2>
            </div>
            <p className="text-xs text-[#D8C6A0] max-w-md">{category.consultationNote}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {category.items.map((item, idx) => (
              <div
                key={item.id}
                className="bg-[#120B12] border border-[#BCB166]/20 p-7 flex flex-col justify-between gap-6 hover:border-[#BCB166]/55 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4 text-xs text-[#BCB166]">
                    <span className="tabular-nums">
                      0{idx + 1}
                      {item.highlight ? ` · ${item.highlight}` : ''}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#D8C6A0]">
                      <Clock className="w-3.5 h-3.5 text-[#BCB166]" />
                      <span>{item.duration}</span>
                    </span>
                  </div>

                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-editorial text-2xl text-[#FFEEC6]">{item.name}</h3>
                    <span className="text-base font-semibold text-[#BCB166] tabular-nums whitespace-nowrap">
                      {formatInr(item.startingPriceInr)}
                    </span>
                  </div>

                  <p className="text-sm text-[#FFEEC6]/85 leading-relaxed">{item.summary}</p>
                  <p className="text-xs text-[#D8C6A0]/80 leading-relaxed pt-1">
                    {item.detailNote}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#BCB166]/15 flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#D8C6A0]/70">
                    Indicative Starting Tariff
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      navigate('/contact#book', {
                        preselectService: category.navLabel,
                        preselectNote: `Requesting appointment for ${item.name} (starting at ${formatInr(item.startingPriceInr)}).`,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#BCB166] hover:text-[#FFEEC6] transition-colors cursor-pointer"
                  >
                    <span>Book Service</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bridal Exclusive Section: Lookbook + Bridal Enquiry Form */}
      {slug === 'bridal' && (
        <section
          id="bridal-form"
          className="bg-[#341F34] text-[#FFEEC6] py-20 md:py-28 border-t border-[#BCB166]/25"
        >
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-6 space-y-6">
                <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166]">
                  Private Bridal Suite Reservations
                </p>
                <h2 className="font-editorial text-3xl sm:text-5xl leading-tight text-[#FFEEC6]">
                  Reserve Your Wedding Dates With Our Atelier.
                </h2>
                <p className="text-sm sm:text-base text-[#FFEEC6]/85 leading-relaxed">
                  Share your ceremony schedule, outfits, and preferred look direction. Our bridal
                  desk coordinates private trials, pre-bridal skin and hair preparation calendars,
                  and family styling.
                </p>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="aspect-[3/4] overflow-hidden border border-[#BCB166]/25">
                    <EditorialImage
                      src={SALON_IMAGES.hairStudio}
                      alt="Indian bridal hairstyling and glossy waves"
                      objectPosition="center top"
                    />
                  </div>
                  <div className="aspect-[3/4] overflow-hidden border border-[#BCB166]/25">
                    <EditorialImage
                      src={SALON_IMAGES.facialSanctuary}
                      alt="Pre-bridal luminous botanical facial care"
                      objectPosition="center 22%"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <BridalEnquiryForm />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Cross-Link Other Studios */}
      <section className="bg-[#FFEEC6] text-[#120B12] py-16 md:py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#341F34] mb-6">
            Explore Other Studios at Kaaya Atelier
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {siblingServices.map((sib) => (
              <button
                key={sib.slug}
                type="button"
                onClick={() => navigate(sib.route)}
                className="text-left p-5 bg-[#F5E1B3] border border-[#341F34]/15 hover:border-[#120B12] transition-colors cursor-pointer group"
              >
                <p className="text-[11px] uppercase tracking-[0.15em] text-[#341F34]/70">Studio</p>
                <p className="font-editorial text-xl text-[#120B12] mt-1 group-hover:underline">
                  {sib.navLabel}
                </p>
                <p className="text-xs text-[#341F34]/80 mt-2 line-clamp-2">{sib.subtitle}</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
