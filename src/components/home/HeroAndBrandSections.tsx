import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SALON_IMAGES } from '../../data/salonData';
import { BotanicalEmblem, EditorialImage } from '../EditorialMedia';
import { useRouter } from '../RouterContext';

export function HeroAndBrandSections() {
  const { navigate } = useRouter();

  return (
    <>
      {/* SECTION 01: IMMERSIVE BEAUTY CAMPAIGN HERO */}
      <section className="relative bg-[#120B12] overflow-hidden min-h-[84vh] lg:min-h-[88vh] flex items-center">
        {/* Full-bleed campaign photograph positioned right */}
        <motion.div
          initial={{ scale: 1.04, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <EditorialImage
            src={SALON_IMAGES.heroCampaign}
            alt="Contemporary Indian beauty model with luminous editorial makeup and glossy dark waves at Kaaya Atelier"
            objectPosition="76% 18%"
            fallbackLabel="Kaaya Atelier Beauty Campaign"
          />
          {/* Measured gradient scrim for WCAG AA contrast on left text column while letting the model shine on the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#120B12] via-[#120B12]/80 md:via-[#120B12]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#120B12] via-transparent to-[#120B12]/30" />
        </motion.div>

        {/* Subtle antique-gold architectural frame lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute top-10 bottom-10 left-8 w-px bg-gradient-to-b from-transparent via-[#BCB166]/40 to-transparent"
        />

        <div className="relative z-10 max-w-[1360px] mx-auto w-full px-5 sm:px-8 lg:px-14 py-20 md:py-28">
          <div className="max-w-xl lg:max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 text-xs tracking-[0.22em] uppercase text-[#BCB166] mb-6"
            >
              <span className="inline-block w-8 h-px bg-[#BCB166]" aria-hidden="true" />
              <span>The Art of Beauty · The Luxury of You</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-editorial text-5xl sm:text-6xl lg:text-[4.65rem] leading-[1.04] tracking-[-0.015em] text-[#FFEEC6]"
            >
              Beauty Beyond{' '}
              <span className="italic font-normal text-[#FFEEC6]">Ordinary.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 text-base sm:text-lg leading-relaxed text-[#FFEEC6]/85 max-w-lg"
            >
              Discover exceptional beauty, personalised care, and rejuvenating experiences designed
              to celebrate your individuality.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap items-center gap-5"
            >
              <button
                type="button"
                onClick={() => navigate('/#book-appointment')}
                className="px-7 py-4 text-xs font-semibold tracking-[0.15em] uppercase bg-[#BCB166] text-[#120B12] hover:bg-[#CFC47A] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                Book Your Experience
              </button>

              <button
                type="button"
                onClick={() => navigate('/#hair-studio')}
                className="group inline-flex items-center gap-2.5 px-6 py-4 text-xs font-semibold tracking-[0.15em] uppercase border border-[#FFEEC6]/35 text-[#FFEEC6] hover:border-[#BCB166] hover:text-[#BCB166] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </motion.div>

            {/* Quiet house directory line */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.36 }}
              className="mt-14 pt-6 border-t border-[#BCB166]/20 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#D8C6A0]"
            >
              <span>Indiranagar, Bengaluru</span>
              <span aria-hidden="true" className="text-[#BCB166]">
                ·
              </span>
              <span>Hair</span>
              <span aria-hidden="true" className="text-[#BCB166]">
                ·
              </span>
              <span>Nails</span>
              <span aria-hidden="true" className="text-[#BCB166]">
                ·
              </span>
              <span>Facials</span>
              <span aria-hidden="true" className="text-[#BCB166]">
                ·
              </span>
              <span>Spa &amp; Wellness</span>
              <span aria-hidden="true" className="text-[#BCB166]">
                ·
              </span>
              <span>Bridal Atelier</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 02: THE BEAUTY HOUSE – BRAND INTRODUCTION (CHAMPAGNE CREAM) */}
      <section className="bg-[#FFEEC6] text-[#120B12] py-20 md:py-28 lg:py-32">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left asymmetric luxury interior photograph */}
            <div className="lg:col-span-7 relative">
              <div className="relative overflow-hidden aspect-[4/3] rounded-t-[180px] sm:rounded-t-[240px] border border-[#341F34]/15">
                <EditorialImage
                  src={SALON_IMAGES.salonInterior}
                  alt="Curved travertine walls, arched antique brass mirrors, and aubergine velvet styling chairs at Kaaya Atelier"
                  fallbackLabel="Kaaya Atelier Interior"
                />
              </div>
              {/* Fine offset architectural frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-4 -right-4 w-32 h-32 border-r border-b border-[#BCB166]"
              />
            </div>

            {/* Right refined editorial narrative */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] uppercase text-[#341F34]">
                <BotanicalEmblem className="w-5 h-5 text-[#948844]" />
                <span>More Than a Salon</span>
              </div>

              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#120B12]">
                A Space Where Beauty Becomes an Experience.
              </h2>

              <div className="w-16 h-px bg-[#BCB166]" aria-hidden="true" />

              <p className="text-base leading-relaxed text-[#341F34]/90">
                Step into a thoughtfully designed beauty destination where expert styling,
                personalised treatments, and relaxing experiences come together. Every visit is an
                opportunity to feel refreshed, confident, and beautifully yourself.
              </p>

              {/* Three editorial brand philosophy highlights */}
              <div className="pt-4 space-y-5 border-t border-[#341F34]/15">
                {[
                  {
                    index: '01',
                    title: 'Personalised Beauty',
                    text: 'Individualised consultations honouring your hair texture, skin comfort, and occasion.',
                  },
                  {
                    index: '02',
                    title: 'Expert Attention',
                    text: 'Dedicated stylists, skincare therapists, and bridal artists focused solely on you.',
                  },
                  {
                    index: '03',
                    title: 'Relaxing Experiences',
                    text: 'Hushed travertine suites, warm lighting, and unhurried sensory care.',
                  },
                ].map((item) => (
                  <div key={item.index} className="flex items-start gap-4">
                    <span className="font-editorial italic text-lg text-[#8C803F] tabular-nums shrink-0 mt-0.5">
                      {item.index}.
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold tracking-[0.04em] text-[#120B12]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#341F34]/80 mt-0.5 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[#120B12] border-b border-[#120B12] pb-1.5 hover:text-[#341F34] hover:border-[#BCB166] transition-colors cursor-pointer"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
