import React, { useState } from 'react';
import { SALON_IMAGES } from '../data/salonData';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackLabel?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  fallbackLabel = 'Kaaya Atelier',
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#341F34] via-[#1E1521] to-[#120B12] text-[#FFEEC6] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <BotanicalEmblem className="w-12 h-12 text-[#BCB166] opacity-70 mb-3" />
        <span className="font-editorial italic text-sm text-[#FFEEC6]/80">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}

export function BotanicalEmblem({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M32 6C32 6 42 18 42 32C42 46 32 58 32 58C32 58 22 46 22 32C22 18 32 6 32 6Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M12 32C12 32 22 24 32 24C42 24 52 32 52 32C52 32 42 40 32 40C22 40 12 32 12 32Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <circle cx="32" cy="32" r="3" stroke="currentColor" strokeWidth="1.1" />
      <line x1="32" y1="2" x2="32" y2="62" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.5" />
    </svg>
  );
}

export function BotanicalCornerLine({ className = 'w-44 h-44' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 208C58 158 106 102 188 24"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.45"
      />
      <path
        d="M78 134C74 102 88 74 114 62C116 94 104 122 78 134Z"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.5"
      />
      <path
        d="M116 96C146 92 174 104 188 128C158 130 130 120 116 96Z"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.45"
      />
      <path
        d="M48 168C44 142 54 120 74 110C76 134 66 156 48 168Z"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.38"
      />
      <circle cx="192" cy="20" r="3" fill="currentColor" fillOpacity="0.45" />
    </svg>
  );
}

/**
 * Bespoke art-directed editorial visual plates for Nail Artistry, Beauty Essentials,
 * and Bridal Couture details (zero broken images, luxury magazine tactile aesthetic).
 */
export function StudioArtPlate({
  variant,
  title,
  subtitle,
  swatchHex = '#EEDAB5',
  accentHex = '#BCB166',
  className = '',
}: {
  variant: 'nails-gold' | 'essentials-palette' | 'bridal-atelier';
  title?: string;
  subtitle?: string;
  swatchHex?: string;
  accentHex?: string;
  className?: string;
}) {
  if (variant === 'nails-gold') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-b from-[#2A192B] via-[#1A101C] to-[#120B12] border border-[#BCB166]/25 flex flex-col justify-between p-6 md:p-8 ${className}`}
      >
        <div className="flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-[#BCB166]">
          <span>Nail Atelier Plate</span>
          <span className="tabular-nums">Finish Study</span>
        </div>

        {/* Sculptural almond nail silhouettes in gold-foil editorial composition */}
        <div className="relative my-6 flex items-center justify-center">
          <svg
            viewBox="0 0 280 220"
            className="w-full max-w-[260px] h-auto"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Outer architectural arch */}
            <path
              d="M28 205V115C28 54 78 14 140 14C202 14 252 54 252 115V205"
              stroke="#BCB166"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            {/* Three sculpted almond nail forms */}
            <g transform="translate(56, 62)">
              <path
                d="M24 0C36 0 46 28 46 74C46 106 36 122 24 122C12 122 2 106 2 74C2 28 12 0 24 0Z"
                fill={swatchHex}
                fillOpacity="0.88"
                stroke="#BCB166"
                strokeWidth="1"
              />
              <path
                d="M11 26C17 18 31 18 37 26"
                stroke={accentHex}
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M16 14C22 10 27 12 31 16"
                stroke="#FFFFFF"
                strokeOpacity="0.5"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </g>
            <g transform="translate(116, 36)">
              <path
                d="M24 0C38 0 48 32 48 84C48 120 38 140 24 140C10 140 0 120 0 84C0 32 10 0 24 0Z"
                fill={swatchHex}
                stroke="#BCB166"
                strokeWidth="1.2"
              />
              {/* Delicate gold foil leaf accent */}
              <path
                d="M10 102C16 94 26 90 38 96"
                stroke={accentHex}
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M14 24C21 15 31 17 35 28"
                stroke="#FFFFFF"
                strokeOpacity="0.55"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="24" cy="72" r="2.2" fill={accentHex} />
            </g>
            <g transform="translate(178, 68)">
              <path
                d="M22 0C34 0 44 26 44 70C44 100 34 116 22 116C10 116 0 100 0 70C0 26 10 0 22 0Z"
                fill={swatchHex}
                fillOpacity="0.82"
                stroke="#BCB166"
                strokeWidth="1"
              />
              <path
                d="M8 18C15 11 29 11 36 18"
                stroke={accentHex}
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>

        <div className="border-t border-[#BCB166]/20 pt-4">
          {title && <p className="font-editorial text-lg text-[#FFEEC6]">{title}</p>}
          {subtitle && <p className="text-xs text-[#D8C6A0] mt-1">{subtitle}</p>}
        </div>
      </div>
    );
  }

  if (variant === 'essentials-palette') {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#231424] via-[#1B111E] to-[#120B12] border border-[#BCB166]/25 p-6 md:p-8 flex flex-col justify-between ${className}`}
      >
        <div className="flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-[#BCB166]">
          <span>Atelier Colour Study</span>
          <span>Velvet &amp; Silk</span>
        </div>

        <div className="my-6 grid grid-cols-12 gap-4 items-center">
          <div className="col-span-7 relative aspect-[4/5] overflow-hidden border border-[#BCB166]/25">
            <EditorialImage
              src={SALON_IMAGES.heroCampaign}
              alt="Indian editorial makeup portrait featuring warm bronze glow and sculpted brows"
              objectPosition="76% 18%"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120B12]/70 via-transparent to-transparent" />
          </div>
          <div className="col-span-5 space-y-3">
            {[
              { name: 'Velvet Plum', hex: '#4B2446', note: 'Lip & Contour' },
              { name: 'Rose Terracotta', hex: '#A46458', note: 'Cheek Flush' },
              { name: 'Antique Gold', hex: '#BCB166', note: 'Lid Luminiser' },
              { name: 'Warm Champagne', hex: '#FFEEC6', note: 'Inner Glow' },
            ].map((tone) => (
              <div key={tone.name} className="flex items-center gap-3">
                <span
                  className="w-7 h-7 rounded-full border border-[#BCB166]/40 shrink-0"
                  style={{ backgroundColor: tone.hex }}
                />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#FFEEC6] truncate">{tone.name}</p>
                  <p className="text-[11px] text-[#D8C6A0]/80 truncate">{tone.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[#BCB166]/20 pt-4 flex items-end justify-between gap-4">
          <div>
            {title && <p className="font-editorial text-lg text-[#FFEEC6]">{title}</p>}
            {subtitle && <p className="text-xs text-[#D8C6A0] mt-0.5">{subtitle}</p>}
          </div>
          <BotanicalEmblem className="w-7 h-7 text-[#BCB166]/70 shrink-0" />
        </div>
      </div>
    );
  }

  // bridal-atelier
  return (
    <div
      className={`relative overflow-hidden bg-[#1E1521] border border-[#BCB166]/30 ${className}`}
    >
      <div className="absolute inset-0">
        <EditorialImage
          src={SALON_IMAGES.heroCampaign}
          alt="Luxury Indian bridal portrait styling"
          objectPosition="82% 20%"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#120B12]/90 via-[#1E1521]/55 to-transparent" />
      </div>
      <div className="relative z-10 h-full p-6 md:p-10 flex flex-col justify-between min-h-[260px]">
        <div className="flex items-center gap-3 text-[11px] tracking-[0.22em] uppercase text-[#BCB166]">
          <BotanicalEmblem className="w-5 h-5" />
          <span>The Bridal Beauty Atelier</span>
        </div>
        <div className="max-w-md">
          {title && (
            <p className="font-editorial text-2xl md:text-3xl text-[#FFEEC6] leading-snug">
              {title}
            </p>
          )}
          {subtitle && (
            <p className="text-sm text-[#FFEEC6]/80 mt-2 leading-relaxed">{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
}
