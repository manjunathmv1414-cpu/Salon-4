import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BUSINESS_INFO,
  SALON_IMAGES,
  SALON_SPACES,
  WHY_CHOOSE_PILLARS,
} from '../data/salonData';
import { BotanicalEmblem, EditorialImage } from '../components/EditorialMedia';
import { useRouter } from '../components/RouterContext';

const STUDIO_PRACTICES = [
  {
    role: 'Hair Architecture & Colour',
    description:
      'Specialists trained in precision cutting for Indian hair density, warm tonal colour formulation, and botanical scalp rituals.',
  },
  {
    role: 'Nail Artistry & Cuticle Care',
    description:
      'Dedicated nail technicians focused on ultra-clean dry cuticle detailing, sculpted builder overlays, and editorial metallic finishes.',
  },
  {
    role: 'Botanical Skincare & Spa Therapy',
    description:
      'Therapists combining gentle cosmetic facials, lymphatic touch, and traditional Indian aromatherapy body rituals.',
  },
  {
    role: 'Bridal Beauty Atelier',
    description:
      'Bridal artists experienced in multi-event Indian ceremonies—from early-morning Muhurtham draping to twilight receptions.',
  },
];

export function AboutPage() {
  const { navigate } = useRouter();

  return (
    <main>
      {/* Editorial Opening */}
      <section className="bg-[#120B12] text-[#FFEEC6] py-20 md:py-28 border-b border-[#BCB166]/20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166]">
                About {BUSINESS_INFO.name}
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.06]">
                The Art of Beauty.{' '}
                <span className="italic font-normal">The Luxury of You.</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#FFEEC6]/80 leading-relaxed">
                Conceived as a quiet architectural refuge in Indiranagar, Bengaluru, Kaaya Atelier
                brings together hair craftsmanship, nail artistry, botanical facials, candlelit
                wellness, and Indian bridal styling in one unhurried house.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story & Interior Split */}
      <section className="bg-[#FFEEC6] text-[#120B12] py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 aspect-[4/3] overflow-hidden border border-[#341F34]/15">
              <EditorialImage
                src={SALON_IMAGES.salonInterior}
                alt="Luxury interior of Kaaya Atelier featuring travertine walls and brushed brass mirrors"
              />
            </div>
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#341F34]">
                <BotanicalEmblem className="w-5 h-5 text-[#8C803F]" />
                <span>Our Philosophy</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl leading-snug text-[#120B12]">
                Beauty Should Never Feel Rushed.
              </h2>
              <p className="text-sm sm:text-base text-[#341F34]/90 leading-relaxed">
                Conventional salons often feel noisy, brightly lit, and transactional. We designed
                Kaaya Atelier to feel like stepping into a private boutique residence—curved warm
                travertine stone, hushed acoustic zoning, natural daylight bays, and generous time
                allotted between appointments.
              </p>
              <p className="text-sm sm:text-base text-[#341F34]/85 leading-relaxed">
                Whether you visit for a forty-five-minute manicure or a full-day bridal suite
                preparation, every consultation listens first to how you live, what textures you
                love, and how you want to feel when you walk out the door.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Studio Specialists & Disciplines */}
      <section className="bg-[#1E1521] text-[#FFEEC6] py-20 md:py-28 border-t border-[#BCB166]/20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166] mb-3">
              Craft &amp; Specialists
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl text-[#FFEEC6]">
              Dedicated Artists Across Every Studio.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STUDIO_PRACTICES.map((item, idx) => (
              <div
                key={item.role}
                className="bg-[#120B12] border border-[#BCB166]/20 p-7 sm:p-8 space-y-3"
              >
                <span className="font-editorial italic text-xl text-[#BCB166] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="font-editorial text-2xl text-[#FFEEC6]">{item.role}</h3>
                <p className="text-sm text-[#FFEEC6]/80 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architectural Spaces Showcase */}
      <section className="bg-[#120B12] text-[#FFEEC6] py-20 md:py-28 border-t border-[#BCB166]/15">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#BCB166] mb-3">
                The Sanctuary
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl text-[#FFEEC6]">
                Four Distinct Zones of Calm.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/contact#book')}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A] cursor-pointer self-start sm:self-auto"
            >
              <span>Schedule a Visit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SALON_SPACES.map((space) => (
              <div
                key={space.id}
                className="bg-[#1E1521] border border-[#BCB166]/20 overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <EditorialImage
                    src={space.image}
                    alt={space.name}
                    objectPosition={space.imagePosition}
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-2.5 flex-1">
                  <p className="text-xs tracking-[0.18em] uppercase text-[#BCB166]">
                    {space.number} · {space.zone}
                  </p>
                  <h3 className="font-editorial text-2xl text-[#FFEEC6]">{space.name}</h3>
                  <p className="text-sm text-[#FFEEC6]/80 leading-relaxed">{space.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Experience Pillars */}
      <section className="bg-[#FFEEC6] text-[#120B12] py-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {WHY_CHOOSE_PILLARS.slice(0, 3).map((pillar) => (
              <div key={pillar.number} className="border-t border-[#341F34]/25 pt-6 space-y-2">
                <span className="font-editorial italic text-xl text-[#8C803F] tabular-nums">
                  {pillar.number}.
                </span>
                <h3 className="font-editorial text-xl text-[#120B12]">{pillar.title}</h3>
                <p className="text-sm text-[#341F34]/85 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
