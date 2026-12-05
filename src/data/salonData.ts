import heroCampaignImg from '../assets/images/hero_indian_beauty_campaign_1795605089792.jpg';
import salonInteriorImg from '../assets/images/salon_interior_luxury_1795605089919.jpg';
import hairStudioImg from '../assets/images/hair_studio_portrait_1795605090284.jpg';
import facialSanctuaryImg from '../assets/images/facial_sanctuary_portrait_1795605095009.jpg';
import spaSanctuaryImg from '../assets/images/spa_wellness_sanctuary_1795605095891.jpg';

export const SALON_IMAGES = {
  heroCampaign: heroCampaignImg,
  salonInterior: salonInteriorImg,
  hairStudio: hairStudioImg,
  facialSanctuary: facialSanctuaryImg,
  spaSanctuary: spaSanctuaryImg,
} as const;

export const BUSINESS_INFO = {
  name: 'Kaaya Atelier',
  tagline: 'The Art of Beauty. The Luxury of You.',
  addressLine1: '742, 100 Feet Road, HAL 2nd Stage',
  addressLine2: 'Indiranagar, Bengaluru, Karnataka 560038',
  phoneDisplay: '+91 80 4128 9400',
  phoneHref: 'tel:+918041289400',
  whatsappNumber: '918041289400',
  email: 'concierge@kaayaatelier.in',
  instagramHandle: '@kaayaatelier.india',
  hours: [
    { days: 'Tuesday – Friday', time: '10:00 AM – 8:30 PM' },
    { days: 'Saturday – Sunday', time: '9:30 AM – 9:00 PM' },
    { days: 'Monday', time: 'By Private Bridal Appointment Only' },
  ],
};

export type ServiceSlug =
  | 'hair'
  | 'nails'
  | 'facials'
  | 'beauty-essentials'
  | 'spa-wellness'
  | 'bridal';

export interface ServiceItem {
  id: string;
  name: string;
  duration: string;
  startingPriceInr: number;
  summary: string;
  detailNote: string;
  highlight?: string;
}

export interface ServiceCategory {
  slug: ServiceSlug;
  route: string;
  navLabel: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  description: string;
  editorialIntro: string;
  ctaLabel: string;
  heroImage: string;
  heroAlt: string;
  theme: 'dark' | 'light' | 'burgundy';
  items: ServiceItem[];
  consultationNote: string;
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const SERVICE_CATEGORIES: Record<ServiceSlug, ServiceCategory> = {
  hair: {
    slug: 'hair',
    route: '/services/hair',
    navLabel: 'Hair',
    eyebrow: 'The Signature Hair Studio',
    headline: 'Your Hair. Your Signature.',
    subtitle: 'Architectural cuts, dimensional colour, and restorative Indian scalp rituals.',
    description:
      'Discover professional hair services designed to complement your personality, style, and individual preferences.',
    editorialIntro:
      'Every hair appointment at Kaaya Atelier begins with an unhurried texture, movement, and lifestyle consultation. From precision dry-cut shaping to luminous gloss colouring and warm botanical scalp therapies, each service is calibrated to how your hair lives every day.',
    ctaLabel: 'Explore Hair Services',
    heroImage: SALON_IMAGES.hairStudio,
    heroAlt: 'Indian woman with glossy layered blowout hair styled at Kaaya Atelier Hair Studio',
    theme: 'dark',
    consultationNote:
      'Indicative starting tariffs in Indian Rupees (₹). Final consultation pricing depends on hair length, density, and bespoke formulation.',
    items: [
      {
        id: 'haircuts-styling',
        name: 'Haircuts and Styling',
        duration: '60 min',
        startingPriceInr: 1800,
        summary: 'Precision cuts tailored to bone structure, natural wave, and effortless grow-out.',
        detailNote: 'Includes clarifying botanical cleanse, calming scalp massage, and signature silk blowout.',
        highlight: 'Signature',
      },
      {
        id: 'hair-colouring',
        name: 'Hair Colouring',
        duration: '120–180 min',
        startingPriceInr: 4500,
        summary: 'Dimensional balayage, rich espresso glazes, and ammonia-gentle root refinement.',
        detailNote: 'Custom-blended warm chestnut, caramel, and deep plum-chocolate tonal palettes crafted for Indian undertones.',
      },
      {
        id: 'hair-treatments',
        name: 'Hair Treatments',
        duration: '75 min',
        startingPriceInr: 3200,
        summary: 'Intensive lipid repair, bond restoration, and humidity-shielding shine rituals.',
        detailNote: 'Targeted nourishment designed to restore suppleness to colour-treated or heat-styled strands.',
      },
      {
        id: 'hair-smoothening',
        name: 'Hair Smoothening',
        duration: '150–210 min',
        startingPriceInr: 6800,
        summary: 'Controlled, frizz-softening keratin and amino smoothening with natural movement.',
        detailNote: 'Formulated to tame monsoon humidity while preserving natural crown volume and softness.',
      },
      {
        id: 'hair-spa',
        name: 'Hair Spa',
        duration: '60 min',
        startingPriceInr: 2400,
        summary: 'Warm botanical oil infusion, micro-mist steam therapy, and rhythmic head acupressure.',
        detailNote: 'A deeply calming sensory ritual inspired by traditional Indian oil nourishment.',
        highlight: 'House Favourite',
      },
      {
        id: 'special-occasion-hair',
        name: 'Hair Styling for Special Occasions',
        duration: '60–90 min',
        startingPriceInr: 2800,
        summary: 'Sculpted chignons, soft Hollywood waves, and fresh mogra floral drapery.',
        detailNote: 'Engineered for longevity across sangeet evenings, cocktail receptions, and intimate celebrations.',
      },
    ],
  },
  nails: {
    slug: 'nails',
    route: '/services/nails',
    navLabel: 'Nails',
    eyebrow: 'The Nail Artistry Edit',
    headline: 'Small Details. Beautiful Statements.',
    subtitle: 'Architectural nail care, sheer couture glazes, and refined metallic linework.',
    description:
      'Express your personal style through carefully designed nail experiences, from timeless elegance to creative nail artistry.',
    editorialIntro:
      'Set in our sunlit quiet alcove, The Nail Artistry Edit approaches manicure and pedicure care with meticulous precision. Expect Russian-style dry cuticle refinement, featherlight sculpted overlays, and delicate editorial finishes inspired by champagne silk and antique gold.',
    ctaLabel: 'Discover Nail Artistry',
    heroImage: SALON_IMAGES.salonInterior,
    heroAlt: 'Luxury manicure and pedicure atelier inside Kaaya Atelier Bengaluru',
    theme: 'dark',
    consultationNote:
      'All nail tools undergo hospital-grade autoclaving between every guest. Tariffs shown are starting rates in ₹.',
    items: [
      {
        id: 'manicure',
        name: 'Manicure',
        duration: '45 min',
        startingPriceInr: 1200,
        summary: 'Refined cuticle grooming, warm botanical exfoliation, hand massage, and high-gloss polish.',
        detailNote: 'Finished with warm champagne shea balm and strengthening base coat.',
      },
      {
        id: 'pedicure',
        name: 'Pedicure',
        duration: '60 min',
        startingPriceInr: 1800,
        summary: 'Warm rose-petal copper soak, gentle heel refinement, lower-leg massage, and satin finish.',
        detailNote: 'Available with classic breathable lacquer or mirror-shine gel colour.',
        highlight: 'Signature',
      },
      {
        id: 'gel-nails',
        name: 'Gel Nails',
        duration: '60 min',
        startingPriceInr: 1900,
        summary: 'Chip-resistant, ultra-glossy soak-off gel manicures in curated neutral and plum shades.',
        detailNote: 'Includes precision shaping and gentle UV-LED cured glass-finish top coat.',
      },
      {
        id: 'nail-extensions',
        name: 'Nail Extensions',
        duration: '105 min',
        startingPriceInr: 3400,
        summary: 'Custom-sculpted almond, ballerina, or squoval soft-gel and builder extensions.',
        detailNote: 'Featherlight architectural apex built for comfort and seamless natural proportions.',
      },
      {
        id: 'nail-art',
        name: 'Nail Art',
        duration: '30–60 min',
        startingPriceInr: 800,
        summary: 'Minimalist gold-leaf accents, velvet cat-eye glaze, pearl chrome, and micro-French art.',
        detailNote: 'Bespoke hand-painted accents tailored to bridal jewellery or festive ensembles.',
        highlight: 'Editorial',
      },
      {
        id: 'nail-care',
        name: 'Nail Care',
        duration: '40 min',
        startingPriceInr: 1400,
        summary: 'Restorative Japanese-inspired nail buffing, keratin serum treatment, and safe soak-off removal.',
        detailNote: 'Designed for bare-nail luminosity between gel or extension appointments.',
      },
    ],
  },
  facials: {
    slug: 'facials',
    route: '/services/facials',
    navLabel: 'Facials',
    eyebrow: 'The Skincare Sanctuary',
    headline: 'Give Your Skin the Attention It Deserves.',
    subtitle: 'Unhurried botanical facials and luminous complexion rituals in warm serenity.',
    description:
      'Explore personalised facial experiences and skincare treatments selected to suit individual skin needs and beauty preferences.',
    editorialIntro:
      'Our private facial suites are wrapped in warm champagne travertine and hushed natural light. Each session begins with a gentle skin-comfort assessment, pairing botanical essences, lymphatic facial massage, and hydrating masks chosen for how your skin feels today.',
    ctaLabel: 'Explore Facial Treatments',
    heroImage: SALON_IMAGES.facialSanctuary,
    heroAlt: 'Radiant Indian woman resting in warm sunlight during a skincare ritual at Kaaya Atelier',
    theme: 'light',
    consultationNote:
      'All facial treatments are cosmetic wellness experiences tailored to individual skin comfort and preferences.',
    items: [
      {
        id: 'hydrating-facials',
        name: 'Hydrating Facials',
        duration: '60 min',
        startingPriceInr: 3200,
        summary: 'Moisture-replenishing botanical infusions with cooling rose-water compress and dew mask.',
        detailNote: 'Leaves dry or travel-fatigued skin feeling supple, calm, and softly cushioned.',
      },
      {
        id: 'deep-cleansing-facials',
        name: 'Deep Cleansing Facials',
        duration: '65 min',
        startingPriceInr: 2900,
        summary: 'Gentle enzymatic polish, soothing steam, refined pore care, and balancing clay veil.',
        detailNote: 'Designed to refresh urban-stressed skin while maintaining a calm, comfortable barrier.',
      },
      {
        id: 'glow-facials',
        name: 'Glow Facials',
        duration: '75 min',
        startingPriceInr: 4200,
        summary: 'Saffron, vitamin-rich botanical serums, and sculptural lymphatic massage for fresh radiance.',
        detailNote: 'A thoughtful preparation prior to festive dinners, portraits, or evening celebrations.',
        highlight: 'Signature',
      },
      {
        id: 'skin-rejuvenation',
        name: 'Skin Rejuvenation Treatments',
        duration: '75 min',
        startingPriceInr: 4800,
        summary: 'Restorative peptide-enriched facial therapy paired with rhythmic sculpting massage.',
        detailNote: 'Focused on revitalising tired complexions with silky hydration and relaxation.',
      },
      {
        id: 'premium-facial-experiences',
        name: 'Premium Facial Experiences',
        duration: '90 min',
        startingPriceInr: 6200,
        summary: 'Multi-layered luxury sanctuary ritual combining gua sha sculpting, LED relaxation, and neck-decollete care.',
        detailNote: 'Our most unhurried facial ritual, complete with warm herbal tea service.',
        highlight: 'Sanctuary Edit',
      },
      {
        id: 'special-occasion-facials',
        name: 'Special Occasion Facials',
        duration: '75 min',
        startingPriceInr: 4600,
        summary: 'Gentle, zero-downtime red-carpet prep ritual for smooth, makeup-ready skin luminosity.',
        detailNote: 'Recommended 24 to 48 hours ahead of weddings, engagements, or milestone evenings.',
      },
    ],
  },
  'beauty-essentials': {
    slug: 'beauty-essentials',
    route: '/services/beauty-essentials',
    navLabel: 'Beauty Essentials',
    eyebrow: 'Your Complete Beauty Edit',
    headline: 'Everything You Need to Feel Beautiful.',
    subtitle: 'Polished everyday grooming, expressive eye artistry, and event-ready makeup.',
    description:
      'Explore essential beauty services and finishing touches designed to complete your look and elevate your everyday beauty routine.',
    editorialIntro:
      'True polish lives in the quiet details—an impeccably balanced brow arch, softly fluttered lashes, velvety skin preparation, and modern makeup that enhances rather than masks your natural features.',
    ctaLabel: 'Explore Beauty Essentials',
    heroImage: SALON_IMAGES.heroCampaign,
    heroAlt: 'Editorial Indian beauty look with refined makeup and sculpted brows',
    theme: 'burgundy',
    consultationNote:
      'We use single-use applicators, gentle botanical waxes, and prestige international makeup kits.',
    items: [
      {
        id: 'professional-makeup',
        name: 'Professional Makeup',
        duration: '75 min',
        startingPriceInr: 5500,
        summary: 'Editorial, cocktail, and festive makeup tailored to Indian undertones and camera lighting.',
        detailNote: 'Includes skin-prep hydration, custom base matching, and refined eye definition.',
        highlight: 'Signature',
      },
      {
        id: 'eyebrow-shaping',
        name: 'Eyebrow Shaping',
        duration: '25 min',
        startingPriceInr: 450,
        summary: 'Architectural brow mapping, gentle shaping, and optional botanical tinting or lamination.',
        detailNote: 'Preserves natural fullness while creating effortless symmetry.',
      },
      {
        id: 'eyelash-services',
        name: 'Eyelash Services',
        duration: '60 min',
        startingPriceInr: 2600,
        summary: 'Keratin lash lift, subtle tinting, and weightless classic or wispy lash artistry.',
        detailNote: 'Enhances eye openness without heavy mascara or harsh adhesives.',
      },
      {
        id: 'threading',
        name: 'Threading',
        duration: '15–30 min',
        startingPriceInr: 250,
        summary: 'Ultra-gentle organic cotton facial and brow threading finished with chilled rose-aloe gel.',
        detailNote: 'Clean, precise detailing with soothing post-care.',
      },
      {
        id: 'waxing',
        name: 'Waxing',
        duration: '30–60 min',
        startingPriceInr: 900,
        summary: 'Low-temperature Italian botanical film and strip wax in private comfort suites.',
        detailNote: 'Formulated for sensitive skin with calming calendula oil finish.',
      },
      {
        id: 'beauty-grooming',
        name: 'Beauty Grooming',
        duration: '45 min',
        startingPriceInr: 1600,
        summary: 'Curated finishing sessions combining brow sculpting, lip care, and express radiance prep.',
        detailNote: 'Ideal between major appointments or ahead of important workdays and travel.',
      },
    ],
  },
  'spa-wellness': {
    slug: 'spa-wellness',
    route: '/services/spa-wellness',
    navLabel: 'Spa & Wellness',
    eyebrow: 'The Art of Unwinding',
    headline: 'Pause. Relax. Reconnect.',
    subtitle: 'Candlelit Indian botanical rituals, warm oil therapies, and quiet sensory restoration.',
    description:
      'Take a break from everyday routines and enjoy thoughtfully designed spa and wellness experiences in a calming environment.',
    editorialIntro:
      'Step past carved teak doors into warm flickering brass light, notes of vetiver, sandalwood, and jasmine, and unhurried stillness. Each spa session is crafted to slow the pace of the city and restore bodily ease.',
    ctaLabel: 'Discover Spa Experiences',
    heroImage: SALON_IMAGES.spaSanctuary,
    heroAlt: 'Candlelit luxury Indian spa treatment room with brass diyas and floral basin at Kaaya Atelier',
    theme: 'dark',
    consultationNote:
      'Arrive 15 minutes early to unwind in our relaxation lounge with spiced saffron-tulsi infusion.',
    items: [
      {
        id: 'relaxing-body-massage',
        name: 'Relaxing Body Massage',
        duration: '60 / 90 min',
        startingPriceInr: 3800,
        summary: 'Flowing full-body rhythmic massage with warm cold-pressed botanical oils.',
        detailNote: 'Pressure calibrated individually from feather-soft calm to deep shoulder release.',
        highlight: 'Signature',
      },
      {
        id: 'aromatherapy-experiences',
        name: 'Aromatherapy Experiences',
        duration: '75 min',
        startingPriceInr: 4400,
        summary: 'Bespoke essential oil blending featuring Mysuru sandalwood, jasmine, or calm lavender.',
        detailNote: 'Pairs mindful inhalation ritual with slow, restorative lymphatic strokes.',
      },
      {
        id: 'body-polishing',
        name: 'Body Polishing',
        duration: '60 min',
        startingPriceInr: 3600,
        summary: 'Silky sandalwood, saffron, and sweet-almond polish for velvety, luminous skin.',
        detailNote: 'Followed by warm rain shower and rich champagne body butter application.',
      },
      {
        id: 'body-scrubs',
        name: 'Body Scrubs',
        duration: '45 min',
        startingPriceInr: 2800,
        summary: 'Fine Himalayan mineral salt and wild-coffee botanical exfoliation.',
        detailNote: 'Gently buffs away dryness while awakening circulation.',
      },
      {
        id: 'spa-rituals',
        name: 'Spa Rituals',
        duration: '120 min',
        startingPriceInr: 6800,
        summary: 'Complete sanctuary immersion combining foot ritual, body polish, massage, and scalp calm.',
        detailNote: 'Our signature two-hour retreat designed for total unhurried renewal.',
        highlight: 'House Retreat',
      },
      {
        id: 'wellness-treatments',
        name: 'Wellness Treatments',
        duration: '60 min',
        startingPriceInr: 3200,
        summary: 'Focused back, neck, shoulder, and reflexology-inspired foot restoration.',
        detailNote: 'Ideal for relieving travel fatigue or extended desk posture tension.',
      },
    ],
  },
  bridal: {
    slug: 'bridal',
    route: '/services/bridal',
    navLabel: 'Bridal Makeup',
    eyebrow: 'The Bridal Beauty Atelier',
    headline: 'Your Big Day. Your Timeless Beauty.',
    subtitle: 'Couture Indian bridal artistry crafted for heritage ceremonies and contemporary celebrations.',
    description:
      'Celebrate your special moments with thoughtfully personalised bridal makeup experiences designed around your style, preferences, and wedding vision.',
    editorialIntro:
      'Whether you envision timeless Kanjeevaram grace with fresh mogra jasmine or luminous contemporary minimalism for an intimate twilight phera, our Bridal Beauty Atelier walks beside you from your private look consultation to the final drape pin.',
    ctaLabel: 'Plan Your Bridal Look',
    heroImage: SALON_IMAGES.heroCampaign,
    heroAlt: 'Luxury Indian bridal beauty styling and makeup at Kaaya Atelier Bridal Suite',
    theme: 'dark',
    consultationNote:
      'Private bridal suite bookings and destination wedding enquiries are confirmed following a personal consultation.',
    items: [
      {
        id: 'bridal-makeup',
        name: 'Bridal Makeup',
        duration: '150–180 min',
        startingPriceInr: 24000,
        summary: 'Bespoke HD or airbrush bridal complexion artistry, heritage eye detailing, and jewellery setting.',
        detailNote: 'Includes pre-event skin preparation, personalised shade blending, and saree or lehenga dupatta draping.',
        highlight: 'Signature Atelier',
      },
      {
        id: 'engagement-makeup',
        name: 'Engagement Makeup',
        duration: '120 min',
        startingPriceInr: 14500,
        summary: 'Soft-focus luminous radiance, romantic eye definition, and contemporary styling.',
        detailNote: 'Crafted to photograph effortlessly under both natural daylight and evening chandelier glow.',
      },
      {
        id: 'reception-makeup',
        name: 'Reception Makeup',
        duration: '120 min',
        startingPriceInr: 16500,
        summary: 'Sculpted evening glamour with metallic champagne highlights or deep velvet lip statements.',
        detailNote: 'Includes complete hair transformation and touch-up luxury lip edit.',
      },
      {
        id: 'pre-wedding-makeup',
        name: 'Pre-Wedding Makeup',
        duration: '90 min',
        startingPriceInr: 11000,
        summary: 'Fresh, breathable skin artistry for Mehendi, Haldi, Sangeet, and editorial portrait shoots.',
        detailNote: 'Humidity-resilient textures built for dancing and warm outdoor celebrations.',
      },
      {
        id: 'bridal-hairstyling',
        name: 'Bridal Hairstyling',
        duration: '75–90 min',
        startingPriceInr: 6500,
        summary: 'Traditional South & North Indian braids, sculpted buns, passas, maang tikka, and floral weaving.',
        detailNote: 'Fresh jasmine, rose, or baby’s breath floral placement coordinated with your bridal ensemble.',
      },
      {
        id: 'special-occasion-makeup',
        name: 'Special Occasion Makeup',
        duration: '75 min',
        startingPriceInr: 7500,
        summary: 'Refined family, bridesmaid, and mother-of-the-bride beauty styling.',
        detailNote: 'Harmonised looks created for the bridal party within our private dressing suite.',
      },
    ],
  },
};

export const SERVICE_LIST: ServiceCategory[] = [
  SERVICE_CATEGORIES.hair,
  SERVICE_CATEGORIES.nails,
  SERVICE_CATEGORIES.facials,
  SERVICE_CATEGORIES['beauty-essentials'],
  SERVICE_CATEGORIES['spa-wellness'],
  SERVICE_CATEGORIES.bridal,
];

export interface NailLook {
  id: string;
  title: string;
  finish: string;
  toneName: string;
  swatchHex: string;
  accentHex: string;
  priceInr: number;
  description: string;
  patternType: 'foil' | 'french' | 'velvet' | 'pearl';
}

export const NAIL_ARTISTRY_LOOKS: NailLook[] = [
  {
    id: 'champagne-gold-leaf',
    title: 'Champagne Silk & Gold Foil',
    finish: 'Sheer Glass Gel',
    toneName: 'Warm Champagne · 24K Foil',
    swatchHex: '#EEDAB5',
    accentHex: '#BCB166',
    priceInr: 2600,
    description:
      'Translucent milky-champagne gel base delicately accented with asymmetrical antique gold leaf along the cuticle arc.',
    patternType: 'foil',
  },
  {
    id: 'aubergine-velvet',
    title: 'Deep Aubergine Velvet',
    finish: 'Magnetic Cat-Eye',
    toneName: 'Black Plum · Satin Shift',
    swatchHex: '#341F34',
    accentHex: '#D8C6A0',
    priceInr: 2900,
    description:
      'Rich burgundy-plum magnetic glaze that catches ambient light like crushed silk velvet on sculpted almond tips.',
    patternType: 'velvet',
  },
  {
    id: 'micro-gold-french',
    title: 'Architectural Micro-French',
    finish: 'Sculpted Builder Overlay',
    toneName: 'Nude Blush · Brushed Gold',
    swatchHex: '#D9B8A3',
    accentHex: '#BCB166',
    priceInr: 2800,
    description:
      'Skin-matched Indian rose-beige builder base finished with a whisper-thin metallic antique gold smile line.',
    patternType: 'french',
  },
  {
    id: 'mogra-pearl-chrome',
    title: 'Mogra Pearl Glaze',
    finish: 'Luminous Pearl Chrome',
    toneName: 'Ivory Pearl · Soft Sheen',
    swatchHex: '#F7E7C8',
    accentHex: '#E5CFA3',
    priceInr: 2500,
    description:
      'A bridal favourite inspired by morning jasmine petals—weightless pearlescent luminosity over natural or extended nails.',
    patternType: 'pearl',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Hair' | 'Nails' | 'Skincare' | 'Beauty' | 'Bridal';
  subtitle: string;
  image?: string;
  imagePosition?: string;
  artPlate?: 'nails-gold' | 'essentials-palette' | 'bridal-atelier';
  aspectClass: string;
  description: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Dimensional Espresso Blowout',
    category: 'Hair',
    subtitle: 'Signature Cut & Gloss Ritual',
    image: SALON_IMAGES.hairStudio,
    imagePosition: 'center top',
    aspectClass: 'md:col-span-5 md:row-span-2 aspect-[3/4]',
    description:
      'Soft face-framing layers paired with a luminous warm-chestnut gloss and silk blowout for natural Indian hair density.',
  },
  {
    id: 'gal-2',
    title: 'Luminous Bridal Editorial',
    category: 'Bridal',
    subtitle: 'Evening Reception & Cocktail Edit',
    image: SALON_IMAGES.heroCampaign,
    imagePosition: '82% center',
    aspectClass: 'md:col-span-7 aspect-[16/10]',
    description:
      'Skin-true radiance with diffused plum-bronze eye contour, brushed brows, and glossy architectural waves.',
  },
  {
    id: 'gal-3',
    title: 'Botanical Morning Radiance',
    category: 'Skincare',
    subtitle: 'The Skincare Sanctuary',
    image: SALON_IMAGES.facialSanctuary,
    imagePosition: 'center 25%',
    aspectClass: 'md:col-span-4 aspect-[3/4]',
    description:
      'Calm, deeply hydrated natural complexion following our 75-minute saffron and rose-water glow facial ritual.',
  },
  {
    id: 'gal-4',
    title: 'Champagne Gold-Leaf Artistry',
    category: 'Nails',
    subtitle: 'The Nail Artistry Edit',
    artPlate: 'nails-gold',
    aspectClass: 'md:col-span-3 aspect-[3/4]',
    description:
      'Minimalist sheer champagne gel extensions detailed with fine hand-placed antique gold foil.',
  },
  {
    id: 'gal-5',
    title: 'Candlelit Botanical Sanctuary',
    category: 'Skincare',
    subtitle: 'Spa & Wellness Suite',
    image: SALON_IMAGES.spaSanctuary,
    imagePosition: 'center center',
    aspectClass: 'md:col-span-7 aspect-[16/9]',
    description:
      'Private teakwood spa suite prepared with brass diyas, marigold-petal water basin, and warm cold-pressed sandalwood oil.',
  },
  {
    id: 'gal-6',
    title: 'The Travertine Styling Floor',
    category: 'Beauty',
    subtitle: 'Kaaya Atelier Architecture',
    image: SALON_IMAGES.salonInterior,
    imagePosition: 'center center',
    aspectClass: 'md:col-span-5 aspect-[4/3]',
    description:
      'Arched brushed-brass mirrors and deep aubergine velvet chairs designed for unhurried personal styling.',
  },
  {
    id: 'gal-7',
    title: 'Velvet Plum & Gold Cosmetics Edit',
    category: 'Beauty',
    subtitle: 'Beauty Essentials Studio',
    artPlate: 'essentials-palette',
    aspectClass: 'md:col-span-4 aspect-[4/3]',
    description:
      'Curated matte plum, rosewood, and warm champagne finishes prepared for tailored event makeup appointments.',
  },
  {
    id: 'gal-8',
    title: 'Heritage Bridal Styling Study',
    category: 'Bridal',
    subtitle: 'The Bridal Beauty Atelier',
    artPlate: 'bridal-atelier',
    aspectClass: 'md:col-span-8 aspect-[16/9]',
    description:
      'Bespoke consultation sketches, drape pinning, and timeless heritage hairstyling tailored to Indian bridal trousseaus.',
  },
];

export interface SalonSpace {
  id: string;
  number: string;
  name: string;
  zone: string;
  description: string;
  detail: string;
  image: string;
  imagePosition: string;
}

export const SALON_SPACES: SalonSpace[] = [
  {
    id: 'styling-floor',
    number: '01',
    name: 'The Arched Styling Floor',
    zone: 'Hair Studio',
    description:
      'Curved champagne travertine walls, full-height brushed brass mirrors, and generously spaced aubergine velvet chairs ensure every hair ritual feels private and unhurried.',
    detail: 'Natural daylight colour-matching bay with whisper-quiet acoustics.',
    image: SALON_IMAGES.salonInterior,
    imagePosition: 'center center',
  },
  {
    id: 'skincare-suite',
    number: '02',
    name: 'The Skincare Sanctuary Suites',
    zone: 'Facial Studios',
    description:
      'Enclosed warm-stone suites bathed in filtered natural light, equipped with heated linen treatment beds and hushed acoustic drapery.',
    detail: 'Dedicated botanical preparation bar for bespoke mask blending.',
    image: SALON_IMAGES.facialSanctuary,
    imagePosition: 'center 20%',
  },
  {
    id: 'spa-sanctuary',
    number: '03',
    name: 'The Candlelit Wellness Suite',
    zone: 'Spa & Body',
    description:
      'Carved teak architecture, flickering brass diyas, stone petal basins, and en-suite steam showers invite complete disconnection from the pace of Bengaluru.',
    detail: 'Complimentary warm saffron-tulsi infusion served post-ritual.',
    image: SALON_IMAGES.spaSanctuary,
    imagePosition: 'center center',
  },
  {
    id: 'bridal-atelier',
    number: '04',
    name: 'The Private Bridal Dressing Suite',
    zone: 'Bridal Atelier',
    description:
      'An exclusive sanctuary designed for brides and their closest family—complete with calibrated daylight-to-evening vanity lighting, full drape mirrors, and lounge seating.',
    detail: 'Available for private half-day and full-day ceremonial bookings.',
    image: SALON_IMAGES.heroCampaign,
    imagePosition: '80% center',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Personalised Beauty Experiences',
    description:
      'Every appointment starts with a thoughtful conversation about your hair texture, skin comfort, occasion, and personal aesthetic—never a one-size-fits-all routine.',
  },
  {
    number: '02',
    title: 'Attention to Individual Preferences',
    description:
      'From ambient room warmth and aromatherapy notes to makeup coverage and nail length, subtle details are noted and respected throughout your visit.',
  },
  {
    number: '03',
    title: 'Professional Beauty Services',
    description:
      'Trained stylists, skincare therapists, nail artists, and bridal specialists work with carefully selected international and Indian botanical formulations.',
  },
  {
    number: '04',
    title: 'Comfortable Salon Environment',
    description:
      'Designed with generous spacing, acoustic calm, warm architectural lighting, and hospital-grade sterilisation protocols across every suite.',
  },
  {
    number: '05',
    title: 'Multiple Beauty and Wellness Services',
    description:
      'Hair, nails, facials, everyday beauty grooming, boutique spa rituals, and bridal artistry come together effortlessly under one serene roof.',
  },
  {
    number: '06',
    title: 'Focus on Client Experience',
    description:
      'Unhurried appointment scheduling means you are welcomed promptly, cared for attentively, and never rushed out of the chair.',
  },
];

export interface JournalArticle {
  slug: string;
  title: string;
  category:
    | 'Hair Care & Styling'
    | 'Nail Trends'
    | 'Skincare Tips'
    | 'Beauty Essentials'
    | 'Spa & Wellness'
    | 'Bridal Beauty Inspiration';
  readTime: string;
  publishedLabel: string;
  excerpt: string;
  image: string;
  imagePosition?: string;
  featured: boolean;
  body: {
    intro: string;
    sections: { heading: string; paragraphs: string[] }[];
    closingNote: string;
  };
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'bridal-skin-hair-timeline-indian-weddings',
    title: 'A Calm Six-Week Beauty Timeline Before an Indian Wedding',
    category: 'Bridal Beauty Inspiration',
    readTime: '5 min read',
    publishedLabel: 'Bridal Edit',
    excerpt:
      'How to pace hair glossing, botanical facials, nail shaping, and your bridal look consultation without last-minute overwhelm.',
    image: SALON_IMAGES.heroCampaign,
    imagePosition: '78% center',
    featured: true,
    body: {
      intro:
        'Preparing for an Indian wedding celebration involves multiple events—from sunlit Haldi mornings to candlelit Sangeet nights and the timeless grace of the main ceremony. A calm, structured timeline allows your hair and skin to feel naturally rested rather than overworked.',
      sections: [
        {
          heading: 'Six Weeks Prior: The Consultation & Hair Architecture',
          paragraphs: [
            'Schedule your private bridal consultation alongside a subtle hair-shaping session. If you plan to introduce warm espresso or subtle caramel dimension, completing colour work four to six weeks ahead allows the tone to settle into effortless sheen.',
            'Share fabric swatches of your lehenga or Kanjeevaram silk, jewellery photographs, and lighting notes for each ceremony so your makeup artist can design distinct yet cohesive looks.',
          ],
        },
        {
          heading: 'Two to Three Weeks Prior: Hydration & Hair Spa Rituals',
          paragraphs: [
            'Shift focus toward gentle nourishment rather than anything overly intense. A hydrating botanical facial paired with a warm oil hair spa ritual restores softness and luminosity while keeping skin calm and predictable.',
          ],
        },
        {
          heading: 'The Final 72 Hours: Nails, Brows & Quiet Rest',
          paragraphs: [
            'Complete eyebrow shaping, gentle waxing, and sculpted gel or pearl-chrome nail artistry two days before festivities begin. Reserve one quiet hour for an aromatherapy back and shoulder ritual to release pre-wedding tension.',
          ],
        },
      ],
      closingNote:
        'Our Bridal Beauty Atelier prepares an individualised calendar for every bride during her initial studio consultation.',
    },
  },
  {
    slug: 'monsoon-humidity-silk-hair-rituals',
    title: 'Keeping Gloss & Movement in Indian Hair Through Changing Seasons',
    category: 'Hair Care & Styling',
    readTime: '4 min read',
    publishedLabel: 'Hair Studio',
    excerpt:
      'Why balanced scalp care, weightless lipid masks, and precision layering matter more than heavy heat styling.',
    image: SALON_IMAGES.hairStudio,
    imagePosition: 'center top',
    featured: true,
    body: {
      intro:
        'Indian hair is celebrated for its richness, density, and natural lustre—yet shifts between dry urban air conditioning and humid monsoon evenings can quickly disturb its surface smoothness.',
      sections: [
        {
          heading: 'Start at the Scalp, Not Just the Ends',
          paragraphs: [
            'Light buildup from hard water and daily pollution often dulls natural shine long before strands are truly dry. A monthly clarifying botanical hair spa paired with warm micro-mist steam resets scalp comfort without stripping essential softness.',
          ],
        },
        {
          heading: 'Cut for Natural Movement',
          paragraphs: [
            'Strategic internal layering removes unnecessary bulk around the crown while preserving generous fullness through the perimeter—allowing your hair to fall gracefully even on days you skip heat tools.',
          ],
        },
      ],
      closingNote:
        'Visit The Signature Hair Studio for a personalised texture and scalp consultation tailored to your daily routine.',
    },
  },
  {
    slug: 'evening-botanical-skincare-pause',
    title: 'The Sanctuary Mindset: Turning Skincare Into an Evening Pause',
    category: 'Skincare Tips',
    readTime: '3 min read',
    publishedLabel: 'Skincare Sanctuary',
    excerpt:
      'Simple sensory rituals—warm linen compresses, slow facial massage, and hydrating serums—that bring spa stillness home.',
    image: SALON_IMAGES.facialSanctuary,
    imagePosition: 'center 25%',
    featured: true,
    body: {
      intro:
        'Between long commutes and bright screens, evening skincare often becomes a rushed checklist. Borrowing two unhurried habits from our Skincare Sanctuary transforms cleansing into a calming transition.',
      sections: [
        {
          heading: 'Warm Compress Over Friction',
          paragraphs: [
            'Instead of briskly rubbing cleanser across the skin, press a warm damp cotton cloth gently over the face for ten quiet seconds. Warmth softens the day’s sunscreen and invites the jaw muscles to unclench.',
          ],
        },
        {
          heading: 'Upward Press, Never Pull',
          paragraphs: [
            'Apply hydrating botanical oils or creams using slow, featherlight upward palms from the collarbone to the temples. Consistency and gentleness support comfortable, glowing skin far better than aggressive exfoliation.',
          ],
        },
      ],
      closingNote:
        'Experience our Hydrating and Glow Facials in our travertine suites whenever your skin calls for deeper quiet care.',
    },
  },
  {
    slug: 'quiet-luxury-indian-nail-palettes',
    title: 'Sheer Champagne, Deep Plum & Gold Leaf: The Modern Nail Palette',
    category: 'Nail Trends',
    readTime: '3 min read',
    publishedLabel: 'Nail Edit',
    excerpt:
      'Exploring refined, jewellery-friendly nail silhouettes that transition effortlessly from boardroom weekdays to festive evenings.',
    image: SALON_IMAGES.salonInterior,
    imagePosition: 'center center',
    featured: false,
    body: {
      intro:
        'Contemporary nail artistry is moving away from loud, bulky ornamentation toward architectural precision—ultra-clean cuticles, slender almond silhouettes, and translucent glazes that complement Indian gold and diamond jewellery.',
      sections: [
        {
          heading: 'Undertone-Matched Sheers',
          paragraphs: [
            'Selecting a sheer nude with warm peach, honey, or soft rose-taupe undertones instantly brightens the hands and grows out gracefully over three weeks.',
          ],
        },
        {
          heading: 'Whisper-Thin Metallic Accents',
          paragraphs: [
            'A single hairline antique-gold French edge or subtle foil placement on the ring finger adds editorial poise without competing with bridal bangles or heirloom rings.',
          ],
        },
      ],
      closingNote:
        'Explore our full colour library at The Nail Artistry Edit during your next manicure appointment.',
    },
  },
  {
    slug: 'art-of-candlelit-aromatherapy',
    title: 'Vetiver, Sandalwood & Jasmine: Choosing Your Spa Aroma Note',
    category: 'Spa & Wellness',
    readTime: '4 min read',
    publishedLabel: 'Wellness Notes',
    excerpt:
      'How classic Indian botanicals shape calm, grounding, or uplifting sensory spa sessions.',
    image: SALON_IMAGES.spaSanctuary,
    imagePosition: 'center center',
    featured: false,
    body: {
      intro:
        'Before a single massage stroke begins in our wellness suite, scent signals the nervous system that it is time to slow down. Indian botanicals offer remarkable nuance depending on the energy you arrive with.',
      sections: [
        {
          heading: 'Grounding Earthy Notes',
          paragraphs: [
            'Warm Mysuru sandalwood and cool vetiver root are deeply settling after weeks of travel or intense focus, encouraging slower breathing and restful stillness.',
          ],
        },
        {
          heading: 'Luminous Evening Florals',
          paragraphs: [
            'Mogra jasmine paired with soft sweet orange brings gentle warmth and uplift—an exquisite companion to a body polish or full two-hour sanctuary ritual.',
          ],
        },
      ],
      closingNote:
        'Your therapist blends your preferred warm oil aroma fresh ahead of every Spa & Wellness appointment.',
    },
  },
];

export interface GuestReflection {
  id: string;
  quote: string;
  visitContext: string;
  serviceCategory: string;
}

export const GUEST_REFLECTIONS: GuestReflection[] = [
  {
    id: 'ref-1',
    quote:
      'From the moment you step onto the travertine floor, the noise of the city disappears. My bridal consultation felt like sitting with a couture stylist who truly listened to how I wanted to feel.',
    visitContext: 'Private Bridal Atelier Consultation',
    serviceCategory: 'Bridal Makeup',
  },
  {
    id: 'ref-2',
    quote:
      'Rarely does a hair studio take twenty unhurried minutes just to understand natural wave and daily routine before touching the scissors. The cut still falls effortlessly weeks later.',
    visitContext: 'Signature Hair Studio Guest',
    serviceCategory: 'Hair Services',
  },
  {
    id: 'ref-3',
    quote:
      'Warm brass light, subtle sandalwood notes, and zero rush. The ninety-minute sanctuary spa ritual was the calmest afternoon I have gifted myself all year.',
    visitContext: 'Wellness Sanctuary Visit',
    serviceCategory: 'Spa & Wellness',
  },
  {
    id: 'ref-4',
    quote:
      'The sheer champagne gel manicure with antique gold detailing paired seamlessly with my festive jewellery—refined, featherlight, and impeccably finished.',
    visitContext: 'The Nail Artistry Edit Guest',
    serviceCategory: 'Nail Services',
  },
];

export const SPECIAL_EXPERIENCES = [
  {
    title: 'Seasonal Beauty Experiences',
    summary: 'Thoughtfully curated hair, skincare, and spa pairings tailored to Bengaluru’s changing seasons.',
  },
  {
    title: 'Bridal Consultation',
    summary: 'Private one-on-one planning for wedding ceremonies, pre-wedding celebrations, and family styling.',
  },
  {
    title: 'Personalised Beauty Packages',
    summary: 'Bespoke multi-service half-day and full-day studio itineraries curated around your calendar.',
  },
  {
    title: 'Spa Experiences',
    summary: 'Unhurried candlelit body polishing, aromatherapy, and botanical wellness retreats.',
  },
  {
    title: 'Special Occasion Services',
    summary: 'Coordinated makeup, hairstyling, and nail artistry for milestone evenings and celebrations.',
  },
];

export interface FaqItem {
  category: 'Appointments' | 'Services' | 'Bridal' | 'Salon Etiquette';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'Appointments',
    question: 'How do I book an appointment at Kaaya Atelier?',
    answer:
      'You can submit an appointment enquiry directly through our online booking form, call our Indiranagar concierge desk at +91 80 4128 9400, or message us via WhatsApp. Our team confirms your preferred specialist and timing promptly.',
  },
  {
    category: 'Appointments',
    question: 'How early should I arrive before my scheduled session?',
    answer:
      'We recommend arriving 10 minutes prior to salon services and 15 minutes ahead of Spa & Wellness or Facial rituals so you can unwind with our warm herbal infusion and complete a brief preference consultation.',
  },
  {
    category: 'Services',
    question: 'Are service prices listed in Indian Rupees inclusive of consultation?',
    answer:
      'Yes. All indicative tariffs across our website are in Indian Rupees (₹) and include an individualised consultation. For hair colouring, smoothening, or bespoke nail art, your specialist confirms the exact tariff before beginning the service.',
  },
  {
    category: 'Services',
    question: 'How do you customise facial treatments for sensitive skin?',
    answer:
      'Every facial begins with a gentle skin-comfort dialogue. We select mild botanical cleansers, soothing hydration, and light touch suited to your skin’s preferences, avoiding harsh abrasives or unnecessary irritation.',
  },
  {
    category: 'Bridal',
    question: 'How far in advance should I enquire for Bridal Makeup bookings?',
    answer:
      'For peak Indian wedding dates, we recommend reaching out 2 to 5 months in advance to reserve your wedding dates, private bridal suite access, and pre-bridal planning timeline.',
  },
  {
    category: 'Bridal',
    question: 'Do you offer styling for the bride’s family and bridal party?',
    answer:
      'Yes. Our Special Occasion Makeup and Hairstyling team accommodates mothers, sisters, and close family members either in our Private Bridal Dressing Suite or at your venue by prior arrangement.',
  },
  {
    category: 'Salon Etiquette',
    question: 'What is your rescheduling and cancellation policy?',
    answer:
      'We kindly request at least 12 hours’ notice for rescheduling salon or spa appointments, and 72 hours for private suite or bridal reservations so we can thoughtfully accommodate other guests.',
  },
  {
    category: 'Salon Etiquette',
    question: 'What hygiene standards are followed for nail and skincare tools?',
    answer:
      'All metallic nail instruments are cleaned and sterilised in medical-grade autoclaves between guests, while buffers, files, and makeup applicators are single-use or thoroughly sanitised under strict house protocols.',
  },
];
