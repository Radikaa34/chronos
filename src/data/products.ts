import {
  CaseMaterialOption,
  DialStyleOption,
  FinishOption,
  StrapStyleOption,
  WatchConfiguration,
} from '../three/types';

export type CollectionSlug = 'noir' | 'aureus' | 'meridian' | 'atelier';

export interface WatchProduct {
  id: string;
  slug: string;
  name: string;
  collection: CollectionSlug;
  collectionLabel: string;
  price: number;
  isNewArrival: boolean;
  isFeatured: boolean;
  shortTag: string;
  description: string;
  movementStory: string;
  caseMaterialLabel: string;
  dialColourLabel: string;
  movementType: 'Automatic Skeleton' | 'Hand-Wound Tourbillon' | 'Automatic Open-Heart';
  strapMaterialLabel: string;
  image: string;
  secondaryImage: string;
  configuration: WatchConfiguration;
  specs: {
    calibre: string;
    diameter: string;
    thickness: string;
    frequency: string;
    powerReserve: string;
    jewels: string;
    crystal: string;
    waterResistance: string;
  };
}

export interface CollectionInfo {
  slug: CollectionSlug;
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  accentHex: string;
  visualNote: string;
}

const BASE = import.meta.env.BASE_URL || '/';

export const IMAGES = {
  noir: `${BASE}src/assets/images/watch_noir_editorial_1797591267990.jpg`,
  aureus: `${BASE}src/assets/images/watch_aureus_editorial_1797591268347.jpg`,
  meridian: `${BASE}src/assets/images/watch_meridian_editorial_1797591268209.jpg`,
  atelier: `${BASE}src/assets/images/watch_atelier_tourbillon_1797591268165.jpg`,
  bench: `${BASE}src/assets/images/craftsmanship_watchmaker_bench_1797591269844.jpg`,
  macro: `${BASE}src/assets/images/craftsmanship_macro_movement_1797591268600.jpg`,
};

export const COLLECTIONS: CollectionInfo[] = [
  {
    slug: 'noir',
    title: 'NOIR',
    subtitle: 'Architectural Shadow & Gold',
    description:
      'Dark skeleton watches defined by matte black titanium surfaces, deep obsidian bridges, and luminous champagne gold gearing.',
    heroImage: IMAGES.noir,
    accentHex: '#C6A66B',
    visualNote: 'Black Titanium · Champagne Gold Train',
  },
  {
    slug: 'aureus',
    title: 'AUREUS',
    subtitle: 'Warmth & Classical Proportion',
    description:
      'Champagne gold cases paired with warm ivory dials, open-heart apertures, and hand-burnished brown leather straps.',
    heroImage: IMAGES.aureus,
    accentHex: '#C6A66B',
    visualNote: 'Champagne Gold · Warm Ivory Dial',
  },
  {
    slug: 'meridian',
    title: 'MERIDIAN',
    subtitle: 'Clarity in Contemporary Steel',
    description:
      'Midnight-blue sunray dials, brushed silver architectural finishes, and contemporary proportions built around legibility.',
    heroImage: IMAGES.meridian,
    accentHex: '#BFC1C3',
    visualNote: 'Brushed Silver · Midnight Blue',
  },
  {
    slug: 'atelier',
    title: 'ATELIER',
    subtitle: 'Limited Mechanical Studies',
    description:
      'Bespoke openworked tourbillon-inspired calibres and muted bronze finishes created in small illustrative study editions.',
    heroImage: IMAGES.atelier,
    accentHex: '#80694A',
    visualNote: 'Muted Bronze · Openworked Complications',
  },
];

export const WATCH_PRODUCTS: WatchProduct[] = [
  {
    id: 'chronos-noir',
    slug: 'chronos-noir',
    name: 'CHRONOS NOIR',
    collection: 'noir',
    collectionLabel: 'NOIR',
    price: 8900,
    isNewArrival: false,
    isFeatured: true,
    shortTag: 'Signature Skeleton',
    description:
      'An expression of precision in its purest form. NOIR reveals the intricate beauty of mechanical engineering through a dark skeleton architecture.',
    movementStory:
      'Built around the illustrative openworked Calibre CH-01, every bridge is pared away to frame the golden going train and oscillating balance wheel against obsidian PVD-toned surfaces.',
    caseMaterialLabel: 'Black Titanium',
    dialColourLabel: 'Skeleton',
    movementType: 'Automatic Skeleton',
    strapMaterialLabel: 'Black Leather',
    image: IMAGES.noir,
    secondaryImage: IMAGES.macro,
    configuration: {
      caseMaterial: 'black-titanium',
      dialStyle: 'skeleton',
      strapStyle: 'black-leather',
      finish: 'brushed',
    },
    specs: {
      calibre: 'Calibre CH-01S (Illustrative)',
      diameter: '41.0 mm',
      thickness: '10.6 mm',
      frequency: '28,800 vph (4 Hz)',
      powerReserve: '72 Hours (Illustrative)',
      jewels: '29 Synthetic Rubies',
      crystal: 'Domed Sapphire · Exhibition Back',
      waterResistance: '50 m (Illustrative)',
    },
  },
  {
    id: 'chronos-aureus',
    slug: 'chronos-aureus',
    name: 'CHRONOS AUREUS',
    collection: 'aureus',
    collectionLabel: 'AUREUS',
    price: 9800,
    isNewArrival: false,
    isFeatured: true,
    shortTag: 'Warm Ivory Open-Heart',
    description:
      'A study in warmth and proportion. AUREUS combines refined metallic finishing with understated elegance.',
    movementStory:
      'AUREUS pairs a warm sunray ivory dial with an asymmetric balance aperture at two o’clock, allowing the wearer to observe the regulating organ in uninterrupted motion.',
    caseMaterialLabel: 'Champagne Gold',
    dialColourLabel: 'Ivory',
    movementType: 'Automatic Open-Heart',
    strapMaterialLabel: 'Brown Leather',
    image: IMAGES.aureus,
    secondaryImage: IMAGES.bench,
    configuration: {
      caseMaterial: 'champagne-gold',
      dialStyle: 'ivory',
      strapStyle: 'brown-leather',
      finish: 'polished',
    },
    specs: {
      calibre: 'Calibre CH-02A (Illustrative)',
      diameter: '40.0 mm',
      thickness: '10.2 mm',
      frequency: '28,800 vph (4 Hz)',
      powerReserve: '68 Hours (Illustrative)',
      jewels: '27 Synthetic Rubies',
      crystal: 'Double-Domed Sapphire',
      waterResistance: '50 m (Illustrative)',
    },
  },
  {
    id: 'chronos-meridian',
    slug: 'chronos-meridian',
    name: 'CHRONOS MERIDIAN',
    collection: 'meridian',
    collectionLabel: 'MERIDIAN',
    price: 8500,
    isNewArrival: true,
    isFeatured: true,
    shortTag: 'Midnight Blue Skeleton',
    description:
      'Designed around clarity and movement. MERIDIAN pairs contemporary styling with mechanical artistry.',
    movementStory:
      'Engineered with satin-brushed steel geometry and a deep midnight-blue chapter dial, MERIDIAN balances architectural restraint with an unobstructed view of the escapement.',
    caseMaterialLabel: 'Brushed Silver',
    dialColourLabel: 'Midnight Blue',
    movementType: 'Automatic Skeleton',
    strapMaterialLabel: 'Blue Leather',
    image: IMAGES.meridian,
    secondaryImage: IMAGES.macro,
    configuration: {
      caseMaterial: 'brushed-silver',
      dialStyle: 'midnight-blue',
      strapStyle: 'blue-leather',
      finish: 'brushed',
    },
    specs: {
      calibre: 'Calibre CH-01M (Illustrative)',
      diameter: '41.0 mm',
      thickness: '10.4 mm',
      frequency: '28,800 vph (4 Hz)',
      powerReserve: '72 Hours (Illustrative)',
      jewels: '29 Synthetic Rubies',
      crystal: 'Domed Sapphire · AR Coated',
      waterResistance: '100 m (Illustrative)',
    },
  },
  {
    id: 'chronos-noir-tour',
    slug: 'chronos-noir-tour',
    name: 'CHRONOS NOIR TOUR',
    collection: 'atelier',
    collectionLabel: 'ATELIER',
    price: 12500,
    isNewArrival: true,
    isFeatured: true,
    shortTag: 'Atelier Study Edition',
    description:
      'A black and champagne gold tourbillon-inspired openworked study pushing mechanical depth and architectural contrast.',
    movementStory:
      'Featuring hand-chamfered dark skeleton bridges and an elevated balance bridge, NOIR TOUR celebrates the interplay between shadow, bronze reflections, and kinetic precision.',
    caseMaterialLabel: 'Black Titanium',
    dialColourLabel: 'Obsidian Black',
    movementType: 'Hand-Wound Tourbillon',
    strapMaterialLabel: 'Black Leather',
    image: IMAGES.atelier,
    secondaryImage: IMAGES.noir,
    configuration: {
      caseMaterial: 'black-titanium',
      dialStyle: 'obsidian-black',
      strapStyle: 'black-leather',
      finish: 'satin',
    },
    specs: {
      calibre: 'Calibre CH-09T (Illustrative)',
      diameter: '42.0 mm',
      thickness: '11.1 mm',
      frequency: '21,600 vph (3 Hz)',
      powerReserve: '80 Hours (Illustrative)',
      jewels: '33 Synthetic Rubies',
      crystal: 'Box-Domed Sapphire',
      waterResistance: '30 m (Illustrative)',
    },
  },
  {
    id: 'chronos-solstice',
    slug: 'chronos-solstice',
    name: 'CHRONOS SOLSTICE',
    collection: 'aureus',
    collectionLabel: 'AUREUS',
    price: 10400,
    isNewArrival: true,
    isFeatured: false,
    shortTag: 'Muted Bronze Edition',
    description:
      'Warm muted bronze casing paired with a textured ivory open-heart dial and hand-finished cognac leather.',
    movementStory:
      'SOLSTICE explores patinated warmth across satin-brushed bronze surfaces, framing the gold balance wheel and Geneva-striped rear bridges.',
    caseMaterialLabel: 'Muted Bronze',
    dialColourLabel: 'Ivory',
    movementType: 'Automatic Open-Heart',
    strapMaterialLabel: 'Brown Leather',
    image: IMAGES.aureus,
    secondaryImage: IMAGES.atelier,
    configuration: {
      caseMaterial: 'muted-bronze',
      dialStyle: 'ivory',
      strapStyle: 'brown-leather',
      finish: 'satin',
    },
    specs: {
      calibre: 'Calibre CH-03B (Illustrative)',
      diameter: '40.5 mm',
      thickness: '10.8 mm',
      frequency: '28,800 vph (4 Hz)',
      powerReserve: '70 Hours (Illustrative)',
      jewels: '28 Synthetic Rubies',
      crystal: 'Domed Sapphire',
      waterResistance: '50 m (Illustrative)',
    },
  },
  {
    id: 'chronos-astral',
    slug: 'chronos-astral',
    name: 'CHRONOS ASTRAL',
    collection: 'meridian',
    collectionLabel: 'MERIDIAN',
    price: 11200,
    isNewArrival: false,
    isFeatured: false,
    shortTag: 'Integrated Steel Bracelet',
    description:
      'Midnight-blue skeleton dial framed by brushed silver finishing and an articulated three-link metallic bracelet.',
    movementStory:
      'ASTRAL pairs full skeleton architecture with an integrated metallic bracelet, delivering continuous light play across alternating brushed and mirror-beveled links.',
    caseMaterialLabel: 'Brushed Silver',
    dialColourLabel: 'Skeleton',
    movementType: 'Automatic Skeleton',
    strapMaterialLabel: 'Metal Bracelet',
    image: IMAGES.meridian,
    secondaryImage: IMAGES.macro,
    configuration: {
      caseMaterial: 'brushed-silver',
      dialStyle: 'skeleton',
      strapStyle: 'metal-bracelet',
      finish: 'polished',
    },
    specs: {
      calibre: 'Calibre CH-04S (Illustrative)',
      diameter: '41.0 mm',
      thickness: '10.5 mm',
      frequency: '28,800 vph (4 Hz)',
      powerReserve: '72 Hours (Illustrative)',
      jewels: '29 Synthetic Rubies',
      crystal: 'Domed Sapphire · Exhibition Back',
      waterResistance: '100 m (Illustrative)',
    },
  },
];

export const CASE_MATERIAL_OPTIONS: {
  id: CaseMaterialOption;
  label: string;
  swatch: string;
  priceDelta: number;
}[] = [
  { id: 'champagne-gold', label: 'Champagne Gold', swatch: '#C6A66B', priceDelta: 900 },
  { id: 'brushed-silver', label: 'Brushed Silver', swatch: '#BFC1C3', priceDelta: 0 },
  { id: 'black-titanium', label: 'Black Titanium', swatch: '#23252B', priceDelta: 450 },
];

export const DIAL_OPTIONS: {
  id: DialStyleOption;
  label: string;
  swatch: string;
  priceDelta: number;
}[] = [
  { id: 'skeleton', label: 'Skeleton', swatch: '#141518', priceDelta: 600 },
  { id: 'midnight-blue', label: 'Midnight Blue', swatch: '#132442', priceDelta: 200 },
  { id: 'ivory', label: 'Ivory', swatch: '#F0EBDD', priceDelta: 0 },
  { id: 'obsidian-black', label: 'Obsidian Black', swatch: '#08090B', priceDelta: 150 },
];

export const STRAP_OPTIONS: {
  id: StrapStyleOption;
  label: string;
  swatch: string;
  priceDelta: number;
}[] = [
  { id: 'black-leather', label: 'Black Leather', swatch: '#17181C', priceDelta: 0 },
  { id: 'brown-leather', label: 'Brown Leather', swatch: '#6A3F23', priceDelta: 0 },
  { id: 'blue-leather', label: 'Blue Leather', swatch: '#162A4C', priceDelta: 100 },
  { id: 'metal-bracelet', label: 'Metal Bracelet', swatch: '#9EA2A8', priceDelta: 650 },
];

export const FINISH_OPTIONS: {
  id: FinishOption;
  label: string;
  description: string;
  priceDelta: number;
}[] = [
  { id: 'polished', label: 'Polished', description: 'Mirror-grade hand buffing', priceDelta: 250 },
  { id: 'brushed', label: 'Brushed', description: 'Directional linear grain', priceDelta: 0 },
  { id: 'satin', label: 'Satin', description: 'Low-sheen architectural matte', priceDelta: 150 },
];

export function isCombinationUnavailable(config: WatchConfiguration): string | null {
  if (config.caseMaterial === 'black-titanium' && config.finish === 'polished') {
    return 'Polished mirror finish is unavailable on Black Titanium cases to preserve the micro-blasted PVD surface.';
  }
  if (config.caseMaterial === 'champagne-gold' && config.strapStyle === 'blue-leather' && config.dialStyle === 'ivory') {
    return 'Blue leather paired with Champagne Gold & Ivory is reserved for bespoke Atelier commissions.';
  }
  return null;
}

export function calculateCustomPrice(config: WatchConfiguration): number {
  const base = 8200;
  const c = CASE_MATERIAL_OPTIONS.find((x) => x.id === config.caseMaterial)?.priceDelta ?? 0;
  const d = DIAL_OPTIONS.find((x) => x.id === config.dialStyle)?.priceDelta ?? 0;
  const s = STRAP_OPTIONS.find((x) => x.id === config.strapStyle)?.priceDelta ?? 0;
  const f = FINISH_OPTIONS.find((x) => x.id === config.finish)?.priceDelta ?? 0;
  return base + c + d + s + f;
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getProductBySlug(slug: string): WatchProduct | undefined {
  return WATCH_PRODUCTS.find((p) => p.slug === slug);
}
