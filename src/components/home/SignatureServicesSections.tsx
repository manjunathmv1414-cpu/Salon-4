import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  NAIL_ARTISTRY_LOOKS,
  SALON_IMAGES,
  SERVICE_CATEGORIES,
  formatInr,
} from '../../data/salonData';
import {
  BotanicalCornerLine,
  BotanicalEmblem,
  EditorialImage,
  StudioArtPlate,
} from '../EditorialMedia';
import { BridalEnquiryForm } from '../BridalEnquiryForm';
import { useRouter } from '../RouterContext';

export function SignatureServicesSections() {
  const { navigate } = useRouter();

  const hair = SERVICE_CATEGORIES.hair;
  const nails = SERVICE_CATEGORIES.nails;
  const facials = SERVICE_CATEGORIES.facials;
  const essentials = SERVICE_CATEGORIES['beauty-essentials'];
  const spa = SERVICE_CATEGORIES['spa-wellness'];
  const bridal = SERVICE_CATEGORIES.bridal;

  const [activeHairId, setActiveHairId] = useState(hair.items[0].id);
  const [activeNailLookId, setActiveNailLookId] = useState(NAIL_ARTISTRY_LOOKS[0].id);
  const [activeFacialId, setActiveFacialId] = useState(facials.items[0].id);
  const [activeEssentialId, setActiveEssentialId] = useState(essentials.items[0].id);
  const [activeSpaId, setActiveSpaId] = useState(spa.items[0].id);

  const selectedHair = hair.items.find((i) => i.id === activeHairId) || hair.items[0];
  const selectedNailLook =
    NAIL_ARTISTRY_LOOKS.find((l) => l.id === activeNailLookId) || NAIL_ARTISTRY_LOOKS[0];
  const selectedFacial = facials.items.find((i) => i.id === activeFacialId) || facials.items[0];
  const selectedEssential =
    essentials.items.find((i) => i.id === activeEssentialId) || essentials.items[0];
  const selectedSpa = spa.items.find((i) => i.id === activeSpaId) || spa.items[0];

  return (
    <>
      {/* SECTION 03: HAIR – THE SIGNATURE HAIR STUDIO (DARK AUBERGINE EDITORIAL CAMPAIGN) */}
      <section
        id="hair-studio"
        className="bg-[#1E1521] text-[#FFEEC6] py-20 md:py-28 border-t border-[#BCB166]/15"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          {/* Top editorial masthead */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#BCB166]/20">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166] mb-3">
                01 · {hair.eyebrow}
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] text-[#FFEEC6]">
                Your Hair. <span className="italic font-normal">Your Signature.</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#FFEEC6]/80 max-w-md leading-relaxed">
              {hair.description}
            </p>
          </div>

          {/* Asymmetric portrait + active hair editorial panel */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Large Indian Hair Editorial Portrait */}
            <div className="lg:col-span-5 relative aspect-[3/4] lg:aspect-auto lg:min-h-[540px] overflow-hidden border border-[#BCB166]/20">
              <EditorialImage
                src={SALON_IMAGES.hairStudio}
                alt="Indian woman with thick glossy dark layered blowout styled at Kaaya Atelier"
                objectPosition="center top"
                fallbackLabel="The Signature Hair Studio"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#120B12]/90 via-[#120B12]/40 to-transparent p-6">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#BCB166]">
                  Hair Campaign Study
                </p>
                <p className="font-editorial italic text-lg text-[#FFEEC6] mt-1">
                  Movement, lustre, and architecture tailored to Indian hair.
                </p>
              </div>
            </div>

            {/* Right Column: Interactive spotlight + close-up texture detail + horizontal service navigator */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              {/* Active Ritual Detail Card */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 bg-[#120B12] border border-[#BCB166]/20 p-6 sm:p-8">
                <div className="sm:col-span-7 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#BCB166]">
                      <span>{selectedHair.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums font-semibold">
                        From {formatInr(selectedHair.startingPriceInr)}
                      </span>
                    </div>
                    <h3 className="font-editorial text-2xl sm:text-3xl text-[#FFEEC6] mt-2">
                      {selectedHair.name}
                    </h3>
                    <p className="text-sm text-[#FFEEC6]/85 mt-3 leading-relaxed">
                      {selectedHair.summary}
                    </p>
                    <p className="text-xs text-[#D8C6A0]/80 mt-2 leading-relaxed">
                      {selectedHair.detailNote}
                    </p>
                  </div>
                  <div className="pt-3 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        navigate('/contact#book', {
                          preselectService: 'Hair',
                          preselectNote: `Interested in ${selectedHair.name}.`,
                        })
                      }
                      className="px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A] transition-colors cursor-pointer"
                    >
                      Book This Service
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/services/hair')}
                      className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#FFEEC6] hover:text-[#BCB166] transition-colors cursor-pointer"
                    >
                      <span>{hair.ctaLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Close-up hair sheen crop */}
                <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto overflow-hidden border border-[#BCB166]/20">
                  <EditorialImage
                    src={SALON_IMAGES.hairStudio}
                    alt="Close-up texture of glossy layered Indian hair waves"
                    objectPosition="55% 78%"
                    className="scale-125"
                    fallbackLabel="Hair Texture Study"
                  />
                </div>
              </div>

              {/* Horizontal Visual Service Navigator */}
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#BCB166] mb-4">
                  Select a Hair Experience
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {hair.items.map((item, idx) => {
                    const isActive = item.id === activeHairId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveHairId(item.id)}
                        className={`text-left p-4 border transition-colors duration-200 cursor-pointer ${
                          isActive
                            ? 'bg-[#341F34] border-[#BCB166] text-[#FFEEC6]'
                            : 'bg-[#120B12]/60 border-[#BCB166]/15 text-[#FFEEC6]/80 hover:border-[#BCB166]/50 hover:text-[#FFEEC6]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] text-[#BCB166] mb-1.5 tabular-nums">
                          <span>0{idx + 1}</span>
                          <span>{formatInr(item.startingPriceInr)}</span>
                        </div>
                        <p className="text-sm font-medium leading-snug">{item.name}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 04: NAILS – THE NAIL ARTISTRY EDIT (DEEP BLACK PLUM ASYMMETRIC MAGAZINE) */}
      <section className="bg-[#120B12] text-[#FFEEC6] py-20 md:py-28 border-t border-[#BCB166]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Magazine Editorial Copy + Service Menu */}
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166]">
                02 · {nails.eyebrow}
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#FFEEC6]">
                Small Details. <span className="italic font-normal">Beautiful Statements.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#FFEEC6]/80 leading-relaxed">
                {nails.description}
              </p>

              {/* Editorial Service List with tabular Rupee tariffs */}
              <div className="pt-4 border-t border-[#BCB166]/20 divide-y divide-[#BCB166]/15">
                {nails.items.map((item) => (
                  <div
                    key={item.id}
                    className="py-3.5 flex items-baseline justify-between gap-4 group"
                  >
                    <div>
                      <h3 className="text-sm font-medium text-[#FFEEC6] group-hover:text-[#BCB166] transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-xs text-[#D8C6A0]/75 mt-0.5">{item.summary}</p>
                    </div>
                    <span className="text-xs font-medium text-[#BCB166] tabular-nums whitespace-nowrap shrink-0">
                      From {formatInr(item.startingPriceInr)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/services/nails')}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A] transition-colors cursor-pointer"
                >
                  <span>{nails.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Right Interactive Nail Artistry Lookbook Composition */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-7">
                <StudioArtPlate
                  variant="nails-gold"
                  title={selectedNailLook.title}
                  subtitle={`${selectedNailLook.finish} · ${selectedNailLook.toneName} · From ${formatInr(selectedNailLook.priceInr)}`}
                  swatchHex={selectedNailLook.swatchHex}
                  accentHex={selectedNailLook.accentHex}
                  className="h-full min-h-[430px]"
                />
              </div>

              <div className="md:col-span-5 flex flex-col justify-between gap-4">
                <div className="bg-[#1E1521] border border-[#BCB166]/20 p-5 space-y-2.5">
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#BCB166]">
                    Selected Finish Note
                  </p>
                  <p className="text-sm text-[#FFEEC6]/85 leading-relaxed">
                    {selectedNailLook.description}
                  </p>
                </div>

                {/* Interactive Finish Selector */}
                <div className="space-y-2.5">
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#D8C6A0]">
                    Explore Signature Finishes
                  </p>
                  {NAIL_ARTISTRY_LOOKS.map((look) => {
                    const active = look.id === activeNailLookId;
                    return (
                      <button
                        key={look.id}
                        type="button"
                        onClick={() => setActiveNailLookId(look.id)}
                        className={`w-full flex items-center gap-3.5 p-3.5 border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#341F34] border-[#BCB166]'
                            : 'bg-[#1E1521]/70 border-[#BCB166]/15 hover:border-[#BCB166]/45'
                        }`}
                      >
                        <span
                          className="w-7 h-7 rounded-full border border-[#BCB166]/50 shrink-0"
                          style={{ backgroundColor: look.swatchHex }}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium text-[#FFEEC6] truncate">
                            {look.title}
                          </p>
                          <p className="text-[11px] text-[#D8C6A0]/80 truncate">{look.finish}</p>
                        </div>
                        <span className="text-[11px] text-[#BCB166] tabular-nums shrink-0">
                          {formatInr(look.priceInr)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: FACIALS – THE SKINCARE SANCTUARY (LIGHT CHAMPAGNE CREAM) */}
      <section className="relative bg-[#FFEEC6] text-[#120B12] py-20 md:py-28 overflow-hidden">
        <BotanicalCornerLine className="pointer-events-none absolute top-0 right-0 w-56 h-56 text-[#948844]/40" />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            {/* Left Column: Treatment Explorer */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#341F34] mb-3">
                  03 · {facials.eyebrow}
                </p>
                <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#120B12]">
                  Give Your Skin the Attention{' '}
                  <span className="italic font-normal">It Deserves.</span>
                </h2>
                <p className="mt-5 text-sm sm:text-base text-[#341F34]/90 leading-relaxed max-w-xl">
                  {facials.description}
                </p>
              </div>

              {/* Interactive Treatment Accordion / Selector */}
              <div className="border-t border-[#341F34]/20 divide-y divide-[#341F34]/15">
                {facials.items.map((item) => {
                  const isOpen = item.id === activeFacialId;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        onClick={() => setActiveFacialId(item.id)}
                        className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <div className="flex items-baseline gap-3">
                          <span
                            className={`font-editorial text-lg sm:text-xl transition-colors ${
                              isOpen
                                ? 'text-[#120B12] font-medium'
                                : 'text-[#341F34]/80 group-hover:text-[#120B12]'
                            }`}
                          >
                            {item.name}
                          </span>
                          <span className="text-xs text-[#341F34]/65">{item.duration}</span>
                        </div>
                        <span className="text-xs font-semibold text-[#341F34] tabular-nums whitespace-nowrap">
                          From {formatInr(item.startingPriceInr)}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="pb-5 pr-4 space-y-2">
                          <p className="text-sm text-[#341F34]/90 leading-relaxed">
                            {item.summary}
                          </p>
                          <p className="text-xs text-[#341F34]/70">{item.detailNote}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/services/facials')}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase bg-[#120B12] text-[#FFEEC6] hover:bg-[#341F34] transition-colors cursor-pointer"
                >
                  <span>{facials.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <span className="text-xs text-[#341F34]/75">
                  Selected: {selectedFacial.name}
                </span>
              </div>
            </div>

            {/* Right Column: Serene Natural Indian Beauty Portrait Composition */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              <div className="relative flex-1 min-h-[420px] overflow-hidden border border-[#341F34]/15">
                <EditorialImage
                  src={SALON_IMAGES.facialSanctuary}
                  alt="Indian woman enjoying warm sunlight and botanical skincare tranquility at Kaaya Atelier"
                  objectPosition="center 22%"
                  fallbackLabel="The Skincare Sanctuary"
                />
              </div>
              <div className="bg-[#F5E1B3] border border-[#341F34]/15 p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#341F34]">
                    Sanctuary Promise
                  </p>
                  <p className="font-editorial italic text-base text-[#120B12] mt-1">
                    Gentle botanical formulations chosen calmly for individual skin comfort.
                  </p>
                </div>
                <BotanicalEmblem className="w-8 h-8 text-[#8C803F] shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06: BEAUTY ESSENTIALS – YOUR COMPLETE BEAUTY EDIT (RICH BURGUNDY PLUM) */}
      <section className="bg-[#341F34] text-[#FFEEC6] py-20 md:py-28 border-t border-[#BCB166]/20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Visual Cosmetic Catalogue Plate */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <StudioArtPlate
                variant="essentials-palette"
                title={selectedEssential.name}
                subtitle={`${selectedEssential.duration} · Starting at ${formatInr(selectedEssential.startingPriceInr)}`}
                className="min-h-[440px]"
              />
            </div>

            {/* Right Editorial Index Catalogue */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
              <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166]">
                04 · {essentials.eyebrow}
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.08] text-[#FFEEC6]">
                Everything You Need to{' '}
                <span className="italic font-normal">Feel Beautiful.</span>
              </h2>
              <p className="text-sm sm:text-base text-[#FFEEC6]/80 leading-relaxed">
                {essentials.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {essentials.items.map((item, idx) => {
                  const active = item.id === activeEssentialId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveEssentialId(item.id)}
                      className={`text-left p-4 border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#120B12] border-[#BCB166]'
                          : 'bg-[#1E1521]/75 border-[#BCB166]/20 hover:border-[#BCB166]/55'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] text-[#BCB166] tabular-nums">
                        <span>0{idx + 1}</span>
                        <span>From {formatInr(item.startingPriceInr)}</span>
                      </div>
                      <h3 className="font-editorial text-lg text-[#FFEEC6] mt-1.5">{item.name}</h3>
                      <p className="text-xs text-[#FFEEC6]/70 mt-1 line-clamp-2">{item.summary}</p>
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => navigate('/services/beauty-essentials')}
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-semibold tracking-[0.15em] uppercase bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A] transition-colors cursor-pointer"
                >
                  <span>{essentials.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 07: SPA & WELLNESS – THE ART OF UNWINDING (FULL-WIDTH CINEMATIC) */}
      <section className="relative bg-[#120B12] text-[#FFEEC6] py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <EditorialImage
            src={SALON_IMAGES.spaSanctuary}
            alt="Candlelit Indian luxury spa suite with warm brass diyas and floral water basin"
            objectPosition="center center"
            fallbackLabel="Spa & Wellness Sanctuary"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#120B12]/92 via-[#120B12]/72 to-[#120B12]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#120B12] via-transparent to-[#120B12]/40" />
        </div>

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166] mb-3">
              05 · {spa.eyebrow}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.06] text-[#FFEEC6]">
              Pause. Relax. <span className="italic font-normal">Reconnect.</span>
            </h2>
            <p className="mt-5 text-base text-[#FFEEC6]/85 leading-relaxed max-w-xl">
              {spa.description}
            </p>
          </div>

          {/* Interactive Spa Ritual Explorer docked on cinematic backdrop */}
          <div className="mt-12 bg-[#120B12]/88 backdrop-blur-md border border-[#BCB166]/30 p-6 sm:p-8">
            <div className="flex flex-wrap gap-2 pb-6 border-b border-[#BCB166]/20">
              {spa.items.map((item) => {
                const active = item.id === activeSpaId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSpaId(item.id)}
                    className={`px-4 py-2 text-xs font-medium tracking-[0.06em] transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#BCB166] text-[#120B12]'
                        : 'bg-[#1E1521] text-[#FFEEC6]/85 hover:text-[#FFEEC6] border border-[#BCB166]/20'
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>

            <div className="pt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-8 space-y-2">
                <div className="flex items-center gap-3 text-xs text-[#BCB166] tabular-nums">
                  <span>{selectedSpa.duration}</span>
                  <span aria-hidden="true">·</span>
                  <span>Starting at {formatInr(selectedSpa.startingPriceInr)}</span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#FFEEC6]">
                  {selectedSpa.name}
                </h3>
                <p className="text-sm text-[#FFEEC6]/85 leading-relaxed">
                  {selectedSpa.summary} {selectedSpa.detailNote}
                </p>
              </div>
              <div className="md:col-span-4 flex flex-wrap md:justify-end gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/services/spa-wellness')}
                  className="group inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{spa.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 08: BRIDAL MAKEUP – THE BRIDAL BEAUTY ATELIER (LUXURY WEDDING MAGAZINE) */}
      <section className="bg-[#1E1521] text-[#FFEEC6] py-20 md:py-28 border-t border-[#BCB166]/25">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-3 text-xs tracking-[0.22em] uppercase text-[#BCB166] mb-4">
              <span className="w-8 h-px bg-[#BCB166]/60" aria-hidden="true" />
              <span>06 · {bridal.eyebrow}</span>
              <span className="w-8 h-px bg-[#BCB166]/60" aria-hidden="true" />
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.06] text-[#FFEEC6]">
              Your Big Day. <span className="italic font-normal">Your Timeless Beauty.</span>
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#FFEEC6]/80 leading-relaxed">
              {bridal.description}
            </p>
          </div>

          {/* Editorial Bridal Layout: Left Showcase + Services, Right Gallery + Bridal Enquiry Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Bridal Editorial Showcase */}
            <div className="lg:col-span-6 space-y-6">
              <div className="relative overflow-hidden aspect-[4/5] rounded-t-[200px] border border-[#BCB166]/35 bg-[#120B12]">
                <EditorialImage
                  src={SALON_IMAGES.heroCampaign}
                  alt="Indian bridal couture makeup and hair styling portrait at Kaaya Bridal Atelier"
                  objectPosition="80% 15%"
                  fallbackLabel="The Bridal Beauty Atelier"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120B12]/90 via-transparent to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-7">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#BCB166]">
                    Heritage &amp; Contemporary Brides
                  </p>
                  <p className="font-editorial italic text-xl text-[#FFEEC6] mt-1">
                    Personalised complexion artistry, saree draping, and floral hairstyling.
                  </p>
                </div>
              </div>

              {/* Bridal Services Grid */}
              <div className="bg-[#341F34]/55 border border-[#BCB166]/25 p-6 sm:p-7">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#BCB166]/20">
                  <h3 className="font-editorial text-2xl text-[#FFEEC6]">Bridal Services Menu</h3>
                  <button
                    type="button"
                    onClick={() => navigate('/services/bridal')}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#BCB166] hover:text-[#FFEEC6] transition-colors cursor-pointer"
                  >
                    <span>Full Atelier</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {bridal.items.map((item) => (
                    <div
                      key={item.id}
                      className="pb-3 border-b border-[#BCB166]/15 last:border-b-0 sm:last:border-b"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-sm font-medium text-[#FFEEC6]">{item.name}</h4>
                        <span className="text-xs text-[#BCB166] tabular-nums whitespace-nowrap">
                          {formatInr(item.startingPriceInr)}
                        </span>
                      </div>
                      <p className="text-xs text-[#FFEEC6]/70 mt-1 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Companion Lookbook + Bridal Enquiry Form */}
            <div className="lg:col-span-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[4/3] overflow-hidden border border-[#BCB166]/25">
                  <EditorialImage
                    src={SALON_IMAGES.hairStudio}
                    alt="Indian bridal and reception hairstyling portrait"
                    objectPosition="center 15%"
                    fallbackLabel="Bridal Hairstyling"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden border border-[#BCB166]/25">
                  <EditorialImage
                    src={SALON_IMAGES.facialSanctuary}
                    alt="Pre-wedding luminous skin preparation"
                    objectPosition="center 22%"
                    fallbackLabel="Pre-Bridal Glow"
                  />
                </div>
              </div>

              <BridalEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
