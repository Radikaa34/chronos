export type CaseMaterialOption =
  | 'champagne-gold'
  | 'brushed-silver'
  | 'black-titanium'
  | 'muted-bronze';

export type DialStyleOption =
  | 'skeleton'
  | 'midnight-blue'
  | 'ivory'
  | 'obsidian-black';

export type StrapStyleOption =
  | 'black-leather'
  | 'brown-leather'
  | 'blue-leather'
  | 'metal-bracelet';

export type FinishOption = 'polished' | 'brushed' | 'satin';

export interface WatchConfiguration {
  caseMaterial: CaseMaterialOption;
  dialStyle: DialStyleOption;
  strapStyle: StrapStyleOption;
  finish: FinishOption;
}

export type WatchComponentId =
  | 'crystal'
  | 'bezel'
  | 'hands'
  | 'dial'
  | 'gear-train'
  | 'balance-wheel'
  | 'escapement'
  | 'mainspring'
  | 'case'
  | 'crown'
  | 'case-back'
  | 'strap';

export type CameraPreset = 'hero' | 'front' | 'side' | 'back' | 'movement' | 'exploded';

export interface ComponentInfo {
  id: WatchComponentId;
  name: string;
  subtitle: string;
  description: string;
  specs: string;
}

export const WATCH_COMPONENTS_INFO: Record<WatchComponentId, ComponentInfo> = {
  crystal: {
    id: 'crystal',
    name: 'Sapphire Crystal',
    subtitle: 'Domed Optical Shield',
    description:
      'Double-domed synthetic sapphire crystal treated with multi-layer anti-reflective coating for distortion-free clarity.',
    specs: '9 Mohs hardness · 1.8 mm dome profile',
  },
  bezel: {
    id: 'bezel',
    name: 'Stepped Bezel',
    subtitle: 'Architectural Frame',
    description:
      'Precision-turned outer bezel featuring alternating mirror chamfers and radial satin brushing to catch directional studio light.',
    specs: '41.0 mm diameter · Hand-beveled edge',
  },
  hands: {
    id: 'hands',
    name: 'Dauphine Hands',
    subtitle: 'Sculpted Time Indicators',
    description:
      'Faceted hour, minute, and sweep second hands balanced to tolerances within fractions of a milligram.',
    specs: '28,800 vph sweep · Warm ivory inlay',
  },
  dial: {
    id: 'dial',
    name: 'Openworked Dial',
    subtitle: 'Chapter Ring & Applied Indices',
    description:
      'Architectural chapter ring with 12 applied faceted hour markers framing the exposed mechanical heart.',
    specs: '60-minute precision track · Applied indices',
  },
  'gear-train': {
    id: 'gear-train',
    name: 'Going Gear Train',
    subtitle: 'Center, Third & Fourth Wheels',
    description:
      'Coordinated toothed wheels transmitting torque from the mainspring barrel to the escapement with minimal friction.',
    specs: 'Involute tooth geometry · Gold-plated brass',
  },
  'balance-wheel': {
    id: 'balance-wheel',
    name: 'Balance Wheel & Hairspring',
    subtitle: 'The Regulating Heart',
    description:
      'Free-sprung weighted balance wheel oscillating at 4 Hz (28,800 vibrations per hour), dividing time into equal beats.',
    specs: '4 Hz oscillation · Concentric spiral hairspring',
  },
  escapement: {
    id: 'escapement',
    name: 'Swiss Lever Escapement',
    subtitle: 'Impulse & Locking Mechanism',
    description:
      'The pallet fork locks and releases the 15-tooth escape wheel eight times per second, creating the signature mechanical beat.',
    specs: '15-tooth escape wheel · Synthetic ruby pallets',
  },
  mainspring: {
    id: 'mainspring',
    name: 'Mainspring Barrel',
    subtitle: 'Mechanical Power Reserve',
    description:
      'Openworked ratchet barrel housing a high-torque alloy mainspring engineered for up to 72 hours of steady energy release.',
    specs: '72-hour reserve · Openworked ratchet wheel',
  },
  case: {
    id: 'case',
    name: 'Sculpted Middle Case',
    subtitle: 'Ergonomic Lug Architecture',
    description:
      'Multi-faceted middle case with integrated downward-curving lugs designed to sit naturally along the wrist contour.',
    specs: '10.6 mm profile · Integrated lug geometry',
  },
  crown: {
    id: 'crown',
    name: 'Fluted Crown & Pushers',
    subtitle: 'Tactile Control Interface',
    description:
      '24-flute knurled winding crown flanked by twin integrated pushers and protective shoulder guards.',
    specs: 'Twin-gasket seal · Engraved emblem',
  },
  'case-back': {
    id: 'case-back',
    name: 'Exhibition Case Back',
    subtitle: 'Rear Sapphire Window',
    description:
      'Screw-down case back fitted with a sapphire exhibition crystal revealing Côtes de Genève bridges from behind.',
    specs: 'Sapphire exhibition aperture · Engraved ring',
  },
  strap: {
    id: 'strap',
    name: 'Articulated Strap & Clasp',
    subtitle: 'Hand-Stitched Leather or Bracelet',
    description:
      'Curved-end full-grain alligator-embossed calfskin strap or brushed 3-link metallic bracelet with deployant clasp.',
    specs: '20 mm lug width · Quick-release spring bars',
  },
};
