import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICE_LIST, formatInr } from '../data/salonData';
import { EditorialImage, StudioArtPlate } from '../components/EditorialMedia';
import { useRouter } from '../components/RouterContext';

export function ServicesOverviewPage() {
  const { navigate } = useRouter();

  return (
    <main>
      {/* Masthead */}
      <section className="bg-[#120B12] text-[#FFEEC6] py-20 md:py-28 border-b border-[#BCB166]/20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166] mb-4">
            Six Signature Studios
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <h1 className="lg:col-span-7 font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.06]">
              Bespoke Beauty &amp;{' '}
              <span className="italic font-normal">Wellness Menus.</span>
            </h1>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#FFEEC6]/80 leading-relaxed">
              Every studio inside Kaaya Atelier is designed around a distinct mood and discipline.
              Explore our full treatment menu with transparent indicative tariffs in Indian Rupees
              (₹).
            </p>
          </div>
        </div>
      </section>

      {/* Six Distinct Alternating Studio Chapters */}
      <div className="divide-y divide-[#BCB166]/15">
        {SERVICE_LIST.map((category, index) => {
          const isLight = category.theme === 'light';
          const isBurgundy = category.theme === 'burgundy';
          const bgClass = isLight
            ? 'bg-[#FFEEC6] text-[#120B12]'
            : isBurgundy
            ? 'bg-[#341F34] text-[#FFEEC6]'
            : index % 2 === 0
            ? 'bg-[#1E1521] text-[#FFEEC6]'
            : 'bg-[#120B12] text-[#FFEEC6]';

          return (
            <section key={category.slug} className={`${bgClass} py-16 md:py-24`}>
              <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Visual Column (Alternates side) */}
                  <div
                    className={`lg:col-span-5 ${
                      index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {category.slug === 'nails' ? (
                      <StudioArtPlate
                        variant="nails-gold"
                        title="The Nail Artistry Edit"
                        subtitle="Manicures, Pedicures, Gel & Extensions"
                        className="aspect-[4/4]"
                      />
                    ) : category.slug === 'beauty-essentials' ? (
                      <StudioArtPlate
                        variant="essentials-palette"
                        title="Your Complete Beauty Edit"
                        subtitle="Makeup, Brows, Lashes & Finishing Care"
                        className="aspect-[4/4]"
                      />
                    ) : (
                      <div
                        className={`aspect-[4/3] overflow-hidden border ${
                          isLight ? 'border-[#341F34]/15' : 'border-[#BCB166]/25'
                        }`}
                      >
                        <EditorialImage
                          src={category.heroImage}
                          alt={category.heroAlt}
                          objectPosition={
                            category.slug === 'bridal'
                              ? '80% 18%'
                              : category.slug === 'hair'
                              ? 'center top'
                              : 'center 25%'
                          }
                        />
                      </div>
                    )}
                  </div>

                  {/* Narrative + Tariff Preview */}
                  <div
                    className={`lg:col-span-7 space-y-6 ${
                      index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <p
                      className={`text-xs tracking-[0.2em] uppercase ${
                        isLight ? 'text-[#341F34] font-semibold' : 'text-[#BCB166]'
                      }`}
                    >
                      0{index + 1} · {category.eyebrow}
                    </p>
                    <h2 className="font-editorial text-3xl sm:text-4xl leading-tight">
                      {category.headline}
                    </h2>
                    <p
                      className={`text-sm sm:text-base leading-relaxed max-w-2xl ${
                        isLight ? 'text-[#341F34]/90' : 'text-[#FFEEC6]/80'
                      }`}
                    >
                      {category.editorialIntro}
                    </p>

                    <div
                      className={`grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 pt-4 border-t ${
                        isLight ? 'border-[#341F34]/20' : 'border-[#BCB166]/20'
                      }`}
                    >
                      {category.items.map((item) => (
                        <div
                          key={item.id}
                          className={`flex items-baseline justify-between gap-3 py-2 border-b ${
                            isLight ? 'border-[#341F34]/12' : 'border-[#BCB166]/12'
                          }`}
                        >
                          <span className="text-sm font-medium">{item.name}</span>
                          <span
                            className={`text-xs tabular-nums whitespace-nowrap ${
                              isLight ? 'text-[#341F34] font-semibold' : 'text-[#BCB166]'
                            }`}
                          >
                            From {formatInr(item.startingPriceInr)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => navigate(category.route)}
                        className={`group inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                          isLight
                            ? 'bg-[#120B12] text-[#FFEEC6] hover:bg-[#341F34]'
                            : 'bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A]'
                        }`}
                      >
                        <span>{category.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          navigate('/contact#book', { preselectService: category.navLabel })
                        }
                        className={`text-xs font-semibold tracking-[0.14em] uppercase border-b pb-1 cursor-pointer transition-colors ${
                          isLight
                            ? 'text-[#120B12] border-[#120B12] hover:text-[#341F34]'
                            : 'text-[#FFEEC6] border-[#BCB166]/50 hover:text-[#BCB166]'
                        }`}
                      >
                        Book Consultation
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
