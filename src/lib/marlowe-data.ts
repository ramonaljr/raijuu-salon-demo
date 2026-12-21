export const BASE_PATH = "/salon-demo";

export const MEDIA = {
  heroStudio: `${BASE_PATH}/media/hero-studio.jpg`,
  studioCare: `${BASE_PATH}/media/studio-care.jpg`,
  styleCut: `${BASE_PATH}/media/style-cut.jpg`,
  styleColour: `${BASE_PATH}/media/style-colour.jpg`,
  look1: `${BASE_PATH}/media/look-1.jpg`,
  look2: `${BASE_PATH}/media/look-2.jpg`,
  look3: `${BASE_PATH}/media/look-3.jpg`,
  look4: `${BASE_PATH}/media/look-4.jpg`,
  baBalayageBefore: `${BASE_PATH}/media/ba-balayage-before.jpg`,
  baBalayageAfter: `${BASE_PATH}/media/ba-balayage-after.jpg`,
  baCurlsBefore: `${BASE_PATH}/media/ba-curls-before.jpg`,
  baCurlsAfter: `${BASE_PATH}/media/ba-curls-after.jpg`,
  baFadeAfter: `${BASE_PATH}/media/ba-fade-after.jpg`,
} as const;

export const MARQUEE_ITEMS = [
  "Balayage",
  "Beard sculpts",
  "Silk press",
  "Colour correction",
  "Hot towel shaves",
  "Kids cuts",
] as const;

export interface StudioSpecialty {
  id: string;
  number: string;
  label: string;
  caption: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export const STUDIO_SPECIALTIES: StudioSpecialty[] = [
  {
    id: "spec-fade",
    number: "01",
    label: "Skin fade",
    caption: "Razor-clean blends shaped to bone structure.",
    image: MEDIA.baFadeAfter,
    imageAlt: "Finished crisp skin fade and beard portrait in arched salon chair",
    objectPosition: "object-top",
  },
  {
    id: "spec-curls",
    number: "02",
    label: "Curls",
    caption: "Dry-sculpted 2C–4C shape that air-dries effortlessly.",
    image: MEDIA.baCurlsAfter,
    imageAlt: "Defined curly reshape with soft fringe inside Marlowe Studio",
    objectPosition: "object-top",
  },
  {
    id: "spec-balayage",
    number: "03",
    label: "Balayage",
    caption: "Hand-painted colour that grows out softly.",
    image: MEDIA.baBalayageAfter,
    imageAlt: "Sunlit soft blonde balayage waves inside arched travertine studio",
    objectPosition: "object-[58%_25%]",
  },
  {
    id: "spec-beard",
    number: "04",
    label: "Beard",
    caption: "Scissor balance, hot towel steam, and straight-razor detail.",
    image: MEDIA.look4,
    imageAlt: "Close-up scissor detailing and beard sculpt",
    objectPosition: "object-center",
  },
  {
    id: "spec-layers",
    number: "05",
    label: "Long layers",
    caption: "Fluid movement cut to your natural fall line.",
    image: MEDIA.styleCut,
    imageAlt: "Precision shears cutting sleek long dark layers",
    objectPosition: "object-top",
  },
];

export const BRAND = {
  name: "Marlowe Studio",
  shortName: "MARLOWE",
  tagline: "The Art of Great Hair.",
  subtitle: "Hair, Colour & Grooming Studio",
  description:
    "Precision dry cutting, lived-in dimensional colour, and calm botanical rituals across Williamsburg & Austin — built around your texture, schedule, and grow-out.",
  city: "Williamsburg & Austin",
  address: "118 Wythe Ave, Suite 2B, Brooklyn, NY 11249",
  secondaryAddress: "1704 E. Cesar Chavez St, Austin, TX 78702",
  phone: "(718) 555-0164",
  phoneHref: "tel:+17185550164",
  email: "chair@marlowe-demo.example",
  hours: "Tue–Sun · 9 AM – 8 PM",
  availability: "Accepting New Clients",
  license: "Fictional Concept Studio · NY / TX Demo",
  disclosureShort: "Demo Build",
  rating: "4.9",
  reviewCount: 412,
  highlights: [
    "All textures & lengths",
    "Low-tox ammonia-free colour",
    "Formula card saved for life",
  ],
} as const;

/* -------------------------------------------------------------------------- */
/*                               SERVICE MENU                                 */
/* -------------------------------------------------------------------------- */

export type ServiceCategory =
  | "Cuts"
  | "Colour & Balayage"
  | "Grooming"
  | "Treatments";

export const SALON_CATEGORIES: ServiceCategory[] = [
  "Cuts",
  "Colour & Balayage",
  "Grooming",
  "Treatments",
];

export interface SalonService {
  id: string;
  category: ServiceCategory;
  title: string;
  durationMin: number;
  priceUsd: number;
  description: string;
  popular?: boolean;
  image: string;
  funnelValue: string;
}

export const SALON_SERVICES: SalonService[] = [
  {
    id: "signature-cut",
    category: "Cuts",
    title: "Signature Tailored Cut",
    durationMin: 60,
    priceUsd: 115,
    description:
      "Consultation, calming botanical wash, precision wet-and-dry cut shaped to your natural fall, and effortless blow-dry finish.",
    popular: true,
    image: MEDIA.styleCut,
    funnelValue: "cuts",
  },
  {
    id: "curly-dry-cut",
    category: "Cuts",
    title: "Curly & Coily Dry Sculpt",
    durationMin: 75,
    priceUsd: 140,
    description:
      "Curl-by-curl dry shaping for 2C–4C patterns, hydrating cleanse, tension-balanced detangling, and diffused definition.",
    image: MEDIA.look2,
    funnelValue: "cuts",
  },
  {
    id: "balayage-gloss",
    category: "Colour & Balayage",
    title: "Balayage & Gloss",
    durationMin: 120,
    priceUsd: 240,
    description:
      "Hand-painted lived-in dimension designed for soft 12-week grow-out, finished with an ammonia-free gloss toner and blowout.",
    popular: true,
    image: MEDIA.styleColour,
    funnelValue: "colour",
  },
  {
    id: "copper-transformation",
    category: "Colour & Balayage",
    title: "Full Custom Colour",
    durationMin: 150,
    priceUsd: 295,
    description:
      "Root-to-end tonal transformation—rich espresso, sunlit copper, or luminous blonde—formulated with bond-protecting lipids.",
    image: MEDIA.look1,
    funnelValue: "colour",
  },
  {
    id: "crop-skin-fade",
    category: "Grooming",
    title: "Textured Crop & Skin Fade",
    durationMin: 45,
    priceUsd: 78,
    description:
      "Scissor-over-comb crown work blended into a razor-clean taper or skin fade, hot-towel neck shave, and matte clay finish.",
    popular: true,
    image: MEDIA.look4,
    funnelValue: "grooming",
  },
  {
    id: "cut-beard-sculpt",
    category: "Grooming",
    title: "Executive Cut & Beard Sculpt",
    durationMin: 60,
    priceUsd: 105,
    description:
      "Full bespoke haircut paired with aromatic steam towel, straight-razor cheek and neckline detailing, and cedar beard oil.",
    image: MEDIA.look4,
    funnelValue: "grooming",
  },
  {
    id: "keratin-smoothing",
    category: "Treatments",
    title: "Botanical Keratin Smoothing",
    durationMin: 120,
    priceUsd: 280,
    description:
      "Formaldehyde-free amino smoothing ritual that calms frizz and cuts blow-dry time in half for up to 14 weeks.",
    image: MEDIA.studioCare,
    funnelValue: "treatments",
  },
  {
    id: "head-spa-ritual",
    category: "Treatments",
    title: "Warm Scalp & Bond Reset",
    durationMin: 60,
    priceUsd: 135,
    description:
      "Micro-camera scalp check, exfoliating rosemary serum, 20-minute Japanese head-spa steam massage, and deep peptide mask.",
    popular: true,
    image: MEDIA.studioCare,
    funnelValue: "treatments",
  },
];

export interface SalonAddon {
  id: string;
  title: string;
  priceUsd: number;
  durationMin: number;
  description: string;
}

export const SALON_ADDONS: SalonAddon[] = [
  {
    id: "bond-repair",
    title: "Bond Repair Treatment",
    priceUsd: 45,
    durationMin: 15,
    description: "Re-links disulfide bonds inside lightened or heat-stressed hair.",
  },
  {
    id: "scalp-steam",
    title: "Botanical Scalp Steam",
    priceUsd: 35,
    durationMin: 15,
    description: "Warm eucalyptus mist & tension-release meridian scalp massage.",
  },
  {
    id: "gloss-toner",
    title: "High-Shine Gloss Toner",
    priceUsd: 55,
    durationMin: 20,
    description: "Demi-permanent glass shine veil that cancels brassiness.",
  },
];

export interface Stylist {
  id: string;
  name: string;
  shortName: string;
  role: string;
  specialty: string;
  tierLabel: string;
  multiplier: number;
  portrait: string;
  availability: string;
  bio: string;
  instagram: string;
}

export const STYLISTS: Stylist[] = [
  {
    id: "claire-marlowe",
    name: "Claire Marlowe",
    shortName: "Claire",
    role: "Founder & Creative Director",
    specialty: "Dry Cuts & Architectural Bobs",
    tierLabel: "Director (+15%)",
    multiplier: 1.15,
    portrait: MEDIA.look1,
    availability: "Thu–Sun · Brooklyn",
    bio: "14 years cutting in London & New York. Obsessed with weightlines that fall into place with air-drying alone.",
    instagram: "@claire.marlowe",
  },
  {
    id: "nadia-bennett",
    name: "Nadia Bennett",
    shortName: "Nadia",
    role: "Master Colourist",
    specialty: "Lived-In Balayage & Copper",
    tierLabel: "Senior (+10%)",
    multiplier: 1.1,
    portrait: MEDIA.look3,
    availability: "Tue–Sat · Brooklyn",
    bio: "Crafts low-maintenance dimensional ribbons and translucent gloss formulas designed to fade gracefully.",
    instagram: "@nadia.colour",
  },
  {
    id: "imani-brooks",
    name: "Imani Brooks",
    shortName: "Imani",
    role: "Texture & Curl Specialist",
    specialty: "Curly Shags, Coils & Head Spa",
    tierLabel: "Senior (+10%)",
    multiplier: 1.1,
    portrait: MEDIA.look2,
    availability: "Wed–Sun · Austin",
    bio: "Trained in dry-curl sculpting and holistic scalp care for every pattern from soft bends to tight coils.",
    instagram: "@imani.texture",
  },
  {
    id: "mateo-ruiz",
    name: "Mateo Ruiz",
    shortName: "Mateo",
    role: "Lead Barber & Groomer",
    specialty: "Textured Crops & Skin Fades",
    tierLabel: "Studio Rate",
    multiplier: 1,
    portrait: MEDIA.look4,
    availability: "Tue–Sat · Austin & Brooklyn",
    bio: "Blends Savile Row scissor work with razor-sharp contemporary tapers and relaxed straight-razor beard care.",
    instagram: "@mateo.cuts",
  },
];

export interface ChairEstimate {
  basePrice: number;
  addonsPrice: number;
  stylistAdjustment: number;
  totalPrice: number;
  totalMinutes: number;
  durationLabel: string;
  depositUsd: number;
  addonsSelected: SalonAddon[];
}

export function formatMinutes(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  if (hours === 0) return `${mins} min`;
  if (mins === 0) return `${hours} hr`;
  return `${hours} hr ${mins} min`;
}

export function estimateChairBooking(
  service: SalonService,
  addonIds: string[],
  stylist: Stylist
): ChairEstimate {
  const addonsSelected = SALON_ADDONS.filter((addon) =>
    addonIds.includes(addon.id)
  );
  const basePrice = service.priceUsd;
  const addonsPrice = addonsSelected.reduce(
    (sum, addon) => sum + addon.priceUsd,
    0
  );
  const adjustedService = Math.round(basePrice * stylist.multiplier);
  const stylistAdjustment = adjustedService - basePrice;
  const totalPrice = adjustedService + addonsPrice;
  const totalMinutes =
    service.durationMin +
    addonsSelected.reduce((sum, addon) => sum + addon.durationMin, 0);
  const depositUsd = Math.max(35, Math.round((totalPrice * 0.25) / 5) * 5);

  return {
    basePrice,
    addonsPrice,
    stylistAdjustment,
    totalPrice,
    totalMinutes,
    durationLabel: formatMinutes(totalMinutes),
    depositUsd,
    addonsSelected,
  };
}

/* -------------------------------------------------------------------------- */
/*                     EDITORIAL PILLARS & TRANSFORMATIONS                    */
/* -------------------------------------------------------------------------- */

export interface StudioPillar {
  id: string;
  number: string;
  countLabel: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  imageAlt: string;
}

export const STUDIO_PILLARS: StudioPillar[] = [
  {
    id: "consultation-first",
    number: "01",
    countLabel: "01 / 04",
    title: "Consultation first",
    description:
      "Every visit starts with ten unhurried minutes at the mirror. We agree on the look, the time and the price before we begin.",
    tags: ["Face shape", "Texture check", "Clear pricing"],
    image: MEDIA.look3,
    imageAlt: "Stylist and client during a warm chair consultation",
  },
  {
    id: "every-hair-type",
    number: "02",
    countLabel: "02 / 04",
    title: "Every hair type, every person",
    description:
      "Fades, coils, fine straight hair or thick curls. Our barbers and colourists train across every texture, so nobody is turned away.",
    tags: ["Barbers", "Colourists", "Curl specialists"],
    image: MEDIA.look2,
    imageAlt: "Editorial portrait celebrating natural textured curls",
  },
  {
    id: "products-we-trust",
    number: "03",
    countLabel: "03 / 04",
    title: "Products we trust",
    description:
      "Professional, low tox colour and care, matched to your hair and explained so you can keep it looking good at home.",
    tags: ["Low tox", "Salon grade", "Cruelty free"],
    image: MEDIA.studioCare,
    imageAlt: "Botanical scalp wash and conditioning ritual at the studio basin",
  },
  {
    id: "calm-open-studio",
    number: "04",
    countLabel: "04 / 04",
    title: "A calm, open studio",
    description:
      "Natural light, good music and no rush. One open floor where everyone books by the service, never by who they are.",
    tags: ["Open floor", "Walk ins", "Free coffee"],
    image: MEDIA.heroStudio,
    imageAlt: "Bright open Marlowe Studio floor with stylist working at the mirror",
  },
];

export interface TransformationCase {
  id: string;
  number: string;
  tabLabel: string;
  title: string;
  summary: string;
  service: string;
  stylist: string;
  duration: string;
  priceUsd: number;
  formulaNote: string;
  beforeLabel?: string;
  afterLabel: string;
  beforeImage?: string;
  afterImage: string;
  beforeAlt?: string;
  afterAlt: string;
  serviceId: string;
  funnelService: string;
}

export const TRANSFORMATIONS: TransformationCase[] = [
  {
    id: "balayage",
    number: "01",
    tabLabel: "Brunette to soft blonde",
    title: "Sunlit ribbon balayage",
    summary:
      "Flat grown-out brunette lifted with hand-painted clay lightener and finished with a sheer honey-beige gloss for effortless grow-out.",
    service: "Balayage and gloss",
    stylist: "Nadia Bennett, master colourist",
    duration: "140 min",
    priceUsd: 240,
    formulaNote:
      "Hand-painted micro-ribbons, bond builder in bowl, cool-neutral gloss toner, and loose brushed waves.",
    beforeLabel: "Before",
    afterLabel: "After",
    beforeImage: MEDIA.baBalayageBefore,
    afterImage: MEDIA.baBalayageAfter,
    beforeAlt: "Client in studio chair before balayage colour service",
    afterAlt: "Same client with dimensional soft blonde balayage waves after service",
    serviceId: "balayage-gloss",
    funnelService: "colour",
  },
  {
    id: "curls",
    number: "02",
    tabLabel: "Curl reshape",
    title: "Sculpted shape & soft fringe",
    summary:
      "Stretched, uneven lengths dry-carved curl by curl into balanced volume with a wispy, face-framing curly fringe.",
    service: "Curly & coily dry sculpt",
    stylist: "Imani Brooks, texture specialist",
    duration: "75 min",
    priceUsd: 140,
    formulaNote:
      "Dry pattern mapping, botanical hydration cleanse, tension-balanced detangling, and diffused finish.",
    beforeLabel: "Before",
    afterLabel: "After",
    beforeImage: MEDIA.baCurlsBefore,
    afterImage: MEDIA.baCurlsAfter,
    beforeAlt: "Client in studio chair with relaxed curls before reshape",
    afterAlt: "Same client with defined curls and shaped curly fringe after service",
    serviceId: "curly-dry-cut",
    funnelService: "cuts",
  },
  {
    id: "fade",
    number: "03",
    tabLabel: "Skin fade & beard",
    title: "From overgrown to sharp",
    summary:
      "A low skin fade blended cleanly into textured length on top, paired with a razor-defined beard sculpted to match the jawline.",
    service: "Skin fade and beard sculpt",
    stylist: "Mateo Ruiz, senior barber",
    duration: "45 min",
    priceUsd: 65,
    formulaNote:
      "0.5–2 taper transition, scissor-over-comb crown texture, eucalyptus hot towel, and matte clay finish.",
    afterLabel: "Studio finish",
    afterImage: MEDIA.baFadeAfter,
    afterAlt: "Finished skin fade and sculpted beard portrait in arched studio chair",
    serviceId: "crop-skin-fade",
    funnelService: "grooming",
  },
];

/* -------------------------------------------------------------------------- */
/*                      VISIT JOURNEY, LOOKBOOK & REVIEWS                     */
/* -------------------------------------------------------------------------- */

export interface VisitStep {
  id: string;
  number: string;
  title: string;
  duration: string;
  description: string;
  comfortNote: string;
  image: string;
  imageAlt: string;
}

export const VISIT_STEPS: VisitStep[] = [
  {
    id: "mirror-consultation",
    number: "01",
    title: "Mirror Consultation",
    duration: "10 min",
    description:
      "Espresso or iced matcha in hand, we review inspo photos, growth pattern, hair history, and maintenance cadence before a single strand is touched.",
    comfortNote: "Exact time & price agreed upfront",
    image: MEDIA.look3,
    imageAlt: "Stylist smiling with client during a mirror consultation",
  },
  {
    id: "precision-geometry",
    number: "02",
    title: "Precision Geometry",
    duration: "45–120 min",
    description:
      "Unhurried wet-and-dry shaping, curl-by-curl carving, razor-clean tapers, or hand-painted ribbon placement inside daylight stations.",
    comfortNote: "Quiet-chair option always available",
    image: MEDIA.styleCut,
    imageAlt: "Precision shears detailing sleek hair layers",
  },
  {
    id: "botanical-wash",
    number: "03",
    title: "Botanical Wash & Gloss",
    duration: "20 min",
    description:
      "Warm eucalyptus towel steam, tension-release scalp massage, and low-tox ammonia-free glossing or bond-repair lipid conditioning.",
    comfortNote: "Zero harsh sulfates or ammonia",
    image: MEDIA.studioCare,
    imageAlt: "Eyes-closed scalp wash and botanical conditioning ritual",
  },
  {
    id: "final-mirror",
    number: "04",
    title: "Final Mirror & Care Plan",
    duration: "10 min",
    description:
      "Finished style checked from every angle. Your exact pigment formula, guard numbers, and home care notes are saved to your profile for next time.",
    comfortNote: "Formula card saved for life",
    image: MEDIA.baBalayageAfter,
    imageAlt: "Finished sunlit dimensional waves styled naturally in studio",
  },
];

export interface LookbookPortrait {
  id: string;
  cutLabel: string;
  stylist: string;
  textureNote: string;
  image: string;
  tiltDeg: number;
  offsetY: number;
  objectPosition?: string;
}

export const LOOKBOOK_PORTRAITS: LookbookPortrait[] = [
  {
    id: "lb-1",
    cutLabel: "Warm Sand Bob",
    stylist: "Claire Marlowe",
    textureNote: "Fine–Medium · Dry cut",
    image: MEDIA.look1,
    tiltDeg: -5,
    offsetY: 22,
    objectPosition: "object-top",
  },
  {
    id: "lb-2",
    cutLabel: "Curl Reshape & Fringe",
    stylist: "Imani Brooks",
    textureNote: "2C–3C · Dry sculpt",
    image: MEDIA.baCurlsAfter,
    tiltDeg: -2.5,
    offsetY: 8,
    objectPosition: "object-top",
  },
  {
    id: "lb-3",
    cutLabel: "Soft Blonde Balayage",
    stylist: "Nadia Bennett",
    textureNote: "Hand-painted + Gloss",
    image: MEDIA.baBalayageAfter,
    tiltDeg: 0,
    offsetY: -8,
    objectPosition: "object-[56%_22%]",
  },
  {
    id: "lb-4",
    cutLabel: "Skin Fade & Beard",
    stylist: "Mateo Ruiz",
    textureNote: "Low fade · Hot towel",
    image: MEDIA.baFadeAfter,
    tiltDeg: 2.5,
    offsetY: 8,
    objectPosition: "object-top",
  },
  {
    id: "lb-5",
    cutLabel: "Textured Natural Coils",
    stylist: "Imani Brooks",
    textureNote: "3C–4C · Hydration set",
    image: MEDIA.look2,
    tiltDeg: 5,
    offsetY: 22,
    objectPosition: "object-top",
  },
];

export interface ClientReview {
  id: string;
  name: string;
  initials: string;
  service: string;
  stylist: string;
  rating: number;
  quote: string;
  location: string;
}

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: "rev-1",
    name: "Hannah Delacroix",
    initials: "HD",
    service: "Balayage & Gloss",
    stylist: "Nadia Bennett",
    rating: 5,
    quote:
      "Ten weeks later my copper ribbons still look intentionally lived-in. Best chair consultation I have ever sat through—zero rushed energy and no surprise add-ons at checkout.",
    location: "Williamsburg",
  },
  {
    id: "rev-2",
    name: "Devon Carter",
    initials: "DC",
    service: "Textured Crop & Skin Fade",
    stylist: "Mateo Ruiz",
    rating: 5,
    quote:
      "Mateo saved my exact crown length and taper ratio in my profile, so every four weeks feels effortless. Warm towel finish and genuinely great music.",
    location: "Austin",
  },
  {
    id: "rev-3",
    name: "Maya Okafor",
    initials: "MO",
    service: "Curly & Coily Dry Sculpt",
    stylist: "Imani Brooks",
    rating: 5,
    quote:
      "First salon in New York where my 3C curls were shaped dry before touching water. Zero triangle volume, insane shine, and I actually learned how to diffuse at home.",
    location: "Williamsburg",
  },
  {
    id: "rev-4",
    name: "Sora Takahashi",
    initials: "ST",
    service: "Warm Scalp & Bond Reset",
    stylist: "Claire Marlowe",
    rating: 5,
    quote:
      "Paired the scalp steam reset with a precision blunt bob. Walked out feeling like I took a two-day spa trip. Already locked my 6-week chair.",
    location: "Austin",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "faq-deposit",
    question: "How do booking deposits work?",
    answer:
      "In a live studio setup, chair reservations hold a refundable 25% deposit (minimum $35) applied directly to your service total at checkout. Reschedule free up to 24 hours prior via SMS.",
  },
  {
    id: "faq-colour-prep",
    question: "How should I arrive for a balayage or colour appointment?",
    answer:
      "Come with clean, dry hair styled the way you naturally wear it so your colourist can see exact fall lines. Skip heavy oils, root touch-up sprays, or tight elastics the morning of your visit.",
  },
  {
    id: "faq-texture",
    question: "Do you specialize in curly, coily, and fine hair?",
    answer:
      "Yes—every Marlowe stylist is trained in texture-aware shaping, and Imani leads dedicated 2C–4C dry sculpting blocks. All pricing is gender-neutral and based purely on chair time and craft.",
  },
  {
    id: "faq-formula",
    question: "What is a Formula Card saved for life?",
    answer:
      "After every cut or colour service, we log your exact pigment ratios, developer volume, processing time, clipper guards, and styling products so future touch-ups stay effortlessly consistent.",
  },
  {
    id: "faq-quiet-chair",
    question: "Can I request a quiet chair appointment?",
    answer:
      "Always. Note 'Quiet Chair' in your booking intake and we will run a thorough initial consultation, then let you relax completely with herbal tea or espresso in peaceful silence.",
  },
  {
    id: "faq-demo",
    question: "Is Marlowe Studio a real salon?",
    answer:
      "No—Marlowe Studio is a fictional concept showcase demonstrating a full-stack salon site, interactive chair estimator, consultation funnel, and GoHighLevel-style CRM pipeline. No real cards are charged and no real SMS messages are sent.",
  },
];

/* -------------------------------------------------------------------------- */
/*                     FUNNEL QUALIFIER & SCORING ENGINE                      */
/* -------------------------------------------------------------------------- */

export interface FunnelOption {
  value: string;
  label: string;
  sublabel: string;
  scoreBonus: number;
  basePriceUsd?: number;
  baseMinutes?: number;
}

export const FUNNEL_SERVICE_OPTIONS: FunnelOption[] = [
  {
    value: "cuts",
    label: "Tailored Cut / Dry Sculpt",
    sublabel: "Wet & dry shaping for any texture · 60–75 min",
    scoreBonus: 18,
    basePriceUsd: 115,
    baseMinutes: 60,
  },
  {
    value: "colour",
    label: "Balayage & Dimensional Colour",
    sublabel: "Hand-painted gloss, copper, or custom tone · 120–150 min",
    scoreBonus: 28,
    basePriceUsd: 240,
    baseMinutes: 120,
  },
  {
    value: "grooming",
    label: "Crop, Skin Fade & Beard",
    sublabel: "Scissor blend, razor finish & hot towel · 45–60 min",
    scoreBonus: 14,
    basePriceUsd: 78,
    baseMinutes: 45,
  },
  {
    value: "treatments",
    label: "Keratin or Head-Spa Reset",
    sublabel: "Smoothing, bond repair & scalp steam · 60–120 min",
    scoreBonus: 24,
    basePriceUsd: 135,
    baseMinutes: 60,
  },
];

export const FUNNEL_TEXTURE_OPTIONS: FunnelOption[] = [
  {
    value: "virgin-hair",
    label: "Fine / Medium · Uncoloured",
    sublabel: "Fresh canvas — fastest lifting & glossing",
    scoreBonus: 14,
  },
  {
    value: "colour-treated",
    label: "Previously Coloured / Lightened",
    sublabel: "We recommend adding a Bond Repair boost",
    scoreBonus: 22,
  },
  {
    value: "curly-coily",
    label: "Wavy, Curly or Coily (2C–4C)",
    sublabel: "Matched with dedicated dry-sculpting time",
    scoreBonus: 20,
  },
  {
    value: "box-dye-correction",
    label: "Colour Correction / Box Dye",
    sublabel: "Priority 15-min strand consult scheduled first",
    scoreBonus: 24,
  },
];

export const FUNNEL_STYLIST_OPTIONS: FunnelOption[] = [
  {
    value: "first-available",
    label: "Match Me with Best Fit",
    sublabel: "Fastest chair opening based on your texture",
    scoreBonus: 12,
  },
  {
    value: "claire-marlowe",
    label: "Claire Marlowe · Director",
    sublabel: "Dry cuts, architectural bobs (+15%)",
    scoreBonus: 16,
  },
  {
    value: "nadia-bennett",
    label: "Nadia Bennett · Master Colourist",
    sublabel: "Balayage, copper & gloss (+10%)",
    scoreBonus: 18,
  },
  {
    value: "imani-brooks",
    label: "Imani Brooks · Texture Specialist",
    sublabel: "Curly shags, coils & head spa (+10%)",
    scoreBonus: 16,
  },
  {
    value: "mateo-ruiz",
    label: "Mateo Ruiz · Lead Barber",
    sublabel: "Textured crops, fades & beards",
    scoreBonus: 12,
  },
];

export const FUNNEL_TIMELINE_OPTIONS: FunnelOption[] = [
  {
    value: "this-week",
    label: "This week (ASAP)",
    sublabel: "Hold next open weekday or Saturday block",
    scoreBonus: 20,
  },
  {
    value: "next-two-weeks",
    label: "Within 2 weeks",
    sublabel: "Prime afternoon & evening chairs open",
    scoreBonus: 14,
  },
  {
    value: "event-prep",
    label: "Upcoming wedding / event",
    sublabel: "Includes timing check + gloss buffer",
    scoreBonus: 22,
  },
];

export const CHAIR_SLOTS = [
  { id: "slot-1", day: "Thu", time: "2:30 PM", location: "Williamsburg" },
  { id: "slot-2", day: "Fri", time: "10:00 AM", location: "Williamsburg" },
  { id: "slot-3", day: "Sat", time: "11:00 AM", location: "Austin" },
  { id: "slot-4", day: "Sun", time: "1:15 PM", location: "Austin" },
] as const;

export interface SalonScoreInput {
  serviceValue: string;
  textureValue: string;
  stylistValue: string;
  timelineValue: string;
  addGlossToner?: boolean;
}

export interface SalonScoreResult {
  score: number;
  tier: "Priority Chair" | "Warm Match" | "Standard Queue";
  estimatedValueUsd: number;
  estimatedMinutes: number;
  durationLabel: string;
  depositUsd: number;
  recommendedStylistName: string;
  recommendedAddOn: string;
}

export function scoreSalonLead(input: SalonScoreInput): SalonScoreResult {
  const svc =
    FUNNEL_SERVICE_OPTIONS.find((o) => o.value === input.serviceValue) ??
    FUNNEL_SERVICE_OPTIONS[0];
  const tex =
    FUNNEL_TEXTURE_OPTIONS.find((o) => o.value === input.textureValue) ??
    FUNNEL_TEXTURE_OPTIONS[0];
  const sty =
    FUNNEL_STYLIST_OPTIONS.find((o) => o.value === input.stylistValue) ??
    FUNNEL_STYLIST_OPTIONS[0];
  const tim =
    FUNNEL_TIMELINE_OPTIONS.find((o) => o.value === input.timelineValue) ??
    FUNNEL_TIMELINE_OPTIONS[0];

  const rawScore =
    20 +
    svc.scoreBonus +
    tex.scoreBonus +
    sty.scoreBonus +
    tim.scoreBonus +
    (input.addGlossToner ? 6 : 0);
  const score = Math.max(55, Math.min(99, rawScore));

  const tier: SalonScoreResult["tier"] =
    score >= 82
      ? "Priority Chair"
      : score >= 68
        ? "Warm Match"
        : "Standard Queue";

  let matchedStylist: Stylist = STYLISTS[0];
  if (input.stylistValue !== "first-available") {
    matchedStylist =
      STYLISTS.find((s) => s.id === input.stylistValue) ?? STYLISTS[0];
  } else if (input.serviceValue === "colour") {
    matchedStylist = STYLISTS[1];
  } else if (
    input.textureValue === "curly-coily" ||
    input.serviceValue === "treatments"
  ) {
    matchedStylist = STYLISTS[2];
  } else if (input.serviceValue === "grooming") {
    matchedStylist = STYLISTS[3];
  }

  const addonPrice =
    (input.addGlossToner ? 55 : 0) +
    (input.textureValue === "colour-treated" ? 45 : 0);
  const addonMin =
    (input.addGlossToner ? 20 : 0) +
    (input.textureValue === "colour-treated" ? 15 : 0);

  const basePrice = svc.basePriceUsd ?? 115;
  const estimatedValueUsd =
    Math.round(basePrice * matchedStylist.multiplier) + addonPrice;
  const estimatedMinutes = (svc.baseMinutes ?? 60) + addonMin;
  const depositUsd = Math.max(
    35,
    Math.round((estimatedValueUsd * 0.25) / 5) * 5
  );

  const recommendedAddOn =
    input.textureValue === "colour-treated" ||
    input.textureValue === "box-dye-correction"
      ? "Bond Repair Treatment (+$45)"
      : input.serviceValue === "colour"
        ? "High-Shine Gloss Toner (+$55)"
        : "Botanical Scalp Steam (+$35)";

  return {
    score,
    tier,
    estimatedValueUsd,
    estimatedMinutes,
    durationLabel: formatMinutes(estimatedMinutes),
    depositUsd,
    recommendedStylistName: matchedStylist.name,
    recommendedAddOn,
  };
}

export function buildSmsPreview(
  firstName: string,
  stylistFirstName: string,
  score: number,
  slotLabel?: string
): string {
  const cleanName = firstName.trim() || "there";
  const slotText = slotLabel
    ? `We held ${slotLabel} with ${stylistFirstName}`
    : `${stylistFirstName} has chair openings this week`;
  return `Hi ${cleanName} — Marlowe Studio here ✂️ ${slotText} (Match score ${score}/100). Reply YES to confirm & we'll text your colour-prep card + deposit link. Demo only, no real SMS sent.`;
}

export function buildWebhookPayload(params: {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  service: string;
  texture: string;
  stylist: string;
  timeline: string;
  slot?: string;
  score: SalonScoreResult;
}) {
  return {
    event: "marlowe.chair_inquiry.created",
    timestamp: new Date().toISOString(),
    source: "web_chair_matcher",
    location: params.slot?.includes("Austin") ? "austin_tx" : "williamsburg_ny",
    client: {
      name: `${params.firstName} ${params.lastName}`.trim(),
      phone: params.phone,
      email: params.email,
    },
    booking: {
      serviceCategory: params.service,
      textureProfile: params.texture,
      preferredStylist: params.score.recommendedStylistName,
      requestedTimeline: params.timeline,
      heldSlot: params.slot ?? "pending_selection",
      estimatedDurationMin: params.score.estimatedMinutes,
      estimatedTotalUsd: params.score.estimatedValueUsd,
      depositHoldUsd: params.score.depositUsd,
      suggestedAddOn: params.score.recommendedAddOn,
    },
    routing: {
      score: params.score.score,
      tier: params.score.tier,
      ghlPipeline: "marlowe_chair_pipeline",
      initialStage: "style-matched",
      rebookDripDays: 42,
      demoMode: true,
    },
  };
}

/* -------------------------------------------------------------------------- */
/*                            SALON GHL CRM DATA                              */
/* -------------------------------------------------------------------------- */

export type CrmStageId =
  | "new-inquiry"
  | "style-matched"
  | "chair-booked"
  | "rebook-drip";

export interface CrmStage {
  id: CrmStageId;
  label: string;
  shortLabel: string;
  accentHex: string;
}

export const CRM_STAGES: CrmStage[] = [
  {
    id: "new-inquiry",
    label: "New Inquiry",
    shortLabel: "New",
    accentHex: "#B89D84",
  },
  {
    id: "style-matched",
    label: "Style Matched",
    shortLabel: "Matched",
    accentHex: "#9F836A",
  },
  {
    id: "chair-booked",
    label: "Chair Booked",
    shortLabel: "Booked",
    accentHex: "#F7F5F0",
  },
  {
    id: "rebook-drip",
    label: "6-Wk Rebook Drip",
    shortLabel: "Rebook",
    accentHex: "#C7A98E",
  },
];

export interface CrmMessage {
  id: string;
  sender: "client" | "ai" | "studio";
  text: string;
  time: string;
}

export interface CrmLead {
  id: string;
  name: string;
  phone: string;
  email: string;
  channel: "IG DM" | "Web Funnel" | "Referral" | "SMS";
  service: string;
  stylist: string;
  textureNote: string;
  estimatedValueUsd: number;
  durationLabel: string;
  depositPaid: boolean;
  score: number;
  stage: CrmStageId;
  slotLabel: string;
  lastActivity: string;
  isLiveSubmission?: boolean;
  messages: CrmMessage[];
}

export const CRM_INITIAL_LEADS: CrmLead[] = [
  {
    id: "lead-elena",
    name: "Elena Vance",
    phone: "(718) 555-0193",
    email: "elena.v@example.com",
    channel: "IG DM",
    service: "Balayage & Gloss",
    stylist: "Nadia Bennett",
    textureNote: "2A wavy · warm copper goal",
    estimatedValueUsd: 425,
    durationLabel: "2 hr 20 min",
    depositPaid: true,
    score: 94,
    stage: "chair-booked",
    slotLabel: "Sat · 11:00 AM · Brooklyn",
    lastActivity: "4m ago",
    messages: [
      {
        id: "m-1",
        sender: "client",
        text: "Saw Nadia's copper balayage reel — do you have anything Saturday morning?",
        time: "10:12 AM",
      },
      {
        id: "m-2",
        sender: "ai",
        text: "Hi Elena! Nadia has Sat 11:00 AM open (2 hr 20 min w/ Gloss Toner, est. $425). Should I hold it with a $105 deposit link?",
        time: "10:12 AM",
      },
      {
        id: "m-3",
        sender: "client",
        text: "Deposit paid! Please send prep notes.",
        time: "10:16 AM",
      },
    ],
  },
  {
    id: "lead-marcus",
    name: "Marcus Hale",
    phone: "(512) 555-0148",
    email: "marcus.hale@example.com",
    channel: "Web Funnel",
    service: "Textured Crop & Skin Fade",
    stylist: "Mateo Ruiz",
    textureNote: "Short straight · low skin taper",
    estimatedValueUsd: 215,
    durationLabel: "60 min",
    depositPaid: true,
    score: 86,
    stage: "chair-booked",
    slotLabel: "Fri · 4:30 PM · Austin",
    lastActivity: "28m ago",
    messages: [
      {
        id: "m-4",
        sender: "studio",
        text: "Confirmed for Fri 4:30 PM w/ Mateo (Executive Cut & Beard Sculpt). Reply R to reschedule.",
        time: "9:48 AM",
      },
    ],
  },
  {
    id: "lead-priya",
    name: "Priya Nair",
    phone: "(718) 555-0117",
    email: "priya.nair@example.com",
    channel: "Web Funnel",
    service: "Botanical Keratin Smoothing",
    stylist: "Imani Brooks",
    textureNote: "2C–3A thick · humidity frizz",
    estimatedValueUsd: 395,
    durationLabel: "2 hr 15 min",
    depositPaid: false,
    score: 91,
    stage: "style-matched",
    slotLabel: "Hold pending · Thu 1:00 PM",
    lastActivity: "12m ago",
    messages: [
      {
        id: "m-5",
        sender: "client",
        text: "Looking for formaldehyde-free keratin before a trip next month.",
        time: "9:55 AM",
      },
      {
        id: "m-6",
        sender: "ai",
        text: "Marlowe uses amino-botanical smoothing (14-wk hold, zero harsh fumes). Matched you with Imani Thu 1:00 PM — want us to send the $90 deposit hold?",
        time: "9:55 AM",
      },
    ],
  },
  {
    id: "lead-sofia",
    name: "Sofia Laurent",
    phone: "(718) 555-0182",
    email: "sofia.l@example.com",
    channel: "Referral",
    service: "Bridal Styling & Trial",
    stylist: "Claire Marlowe",
    textureNote: "Fine long · textured chignon + veil",
    estimatedValueUsd: 720,
    durationLabel: "2 hr 30 min",
    depositPaid: true,
    score: 96,
    stage: "style-matched",
    slotLabel: "Trial hold · Sun 10:30 AM",
    lastActivity: "1h ago",
    messages: [
      {
        id: "m-7",
        sender: "client",
        text: "Claire came recommended for October wedding hair + trial. Available?",
        time: "8:40 AM",
      },
      {
        id: "m-8",
        sender: "ai",
        text: "We'd love to host you, Sofia! Holding Sun 10:30 AM with Claire for your bridal trial. Feel free to drop 2 inspo pics right here.",
        time: "8:41 AM",
      },
    ],
  },
  {
    id: "lead-jules",
    name: "Jules Park",
    phone: "(512) 555-0169",
    email: "jules.park@example.com",
    channel: "IG DM",
    service: "Full Custom Colour",
    stylist: "Nadia Bennett",
    textureNote: "1B virgin · espresso gloss",
    estimatedValueUsd: 360,
    durationLabel: "2 hr 30 min",
    depositPaid: false,
    score: 79,
    stage: "new-inquiry",
    slotLabel: "Unscheduled",
    lastActivity: "3m ago",
    messages: [
      {
        id: "m-9",
        sender: "client",
        text: "Hi! How long does a full rich espresso gloss + trim take?",
        time: "10:18 AM",
      },
    ],
  },
  {
    id: "lead-naomi",
    name: "Naomi Reyes",
    phone: "(718) 555-0124",
    email: "naomi.r@example.com",
    channel: "SMS",
    service: "Curly & Coily Dry Sculpt",
    stylist: "Imani Brooks",
    textureNote: "3C curls · saved Formula #418",
    estimatedValueUsd: 295,
    durationLabel: "1 hr 30 min",
    depositPaid: true,
    score: 88,
    stage: "rebook-drip",
    slotLabel: "Due in 9 days (6-wk cycle)",
    lastActivity: "2h ago",
    messages: [
      {
        id: "m-10",
        sender: "ai",
        text: "Hey Naomi! You're coming up on week 6 since your dry sculpt w/ Imani. Want early access to next Saturday's 11 AM chair?",
        time: "8:00 AM",
      },
    ],
  },
];

export const CRM_SIMULATED_LEADS: Omit<
  CrmLead,
  "id" | "lastActivity" | "isLiveSubmission"
>[] = [
  {
    name: "Camille Ortiz",
    phone: "(718) 555-0241",
    email: "camille.o@example.com",
    channel: "IG DM",
    service: "Balayage & Gloss",
    stylist: "Nadia Bennett",
    textureNote: "2B brunette · caramel face frame",
    estimatedValueUsd: 355,
    durationLabel: "2 hr 20 min",
    depositPaid: false,
    score: 92,
    stage: "new-inquiry",
    slotLabel: "Checking Sat 11 AM",
    messages: [
      {
        id: "sim-1",
        sender: "client",
        text: "DM from Reel: Do you have a balayage spot open this weekend?",
        time: "Just now",
      },
    ],
  },
  {
    name: "Theo Lindholm",
    phone: "(512) 555-0278",
    email: "theo.l@example.com",
    channel: "Web Funnel",
    service: "Executive Cut & Beard Sculpt",
    stylist: "Mateo Ruiz",
    textureNote: "Wavy crown · medium taper",
    estimatedValueUsd: 140,
    durationLabel: "60 min",
    depositPaid: false,
    score: 83,
    stage: "new-inquiry",
    slotLabel: "Checking Fri 2 PM",
    messages: [
      {
        id: "sim-2",
        sender: "client",
        text: "Looking for a clean scissor taper and beard detail before an Austin conference.",
        time: "Just now",
      },
    ],
  },
  {
    name: "Aaliyah Grant",
    phone: "(718) 555-0299",
    email: "aaliyah.g@example.com",
    channel: "IG DM",
    service: "Curly & Coily Dry Sculpt",
    stylist: "Imani Brooks",
    textureNote: "3C/4A · hydration reset + trim",
    estimatedValueUsd: 245,
    durationLabel: "1 hr 45 min",
    depositPaid: false,
    score: 95,
    stage: "new-inquiry",
    slotLabel: "Checking Sun 1:15 PM",
    messages: [
      {
        id: "sim-3",
        sender: "client",
        text: "Hi! Do you work with 3C curls? Would love a dry cut + botanical steam.",
        time: "Just now",
      },
    ],
  },
];
