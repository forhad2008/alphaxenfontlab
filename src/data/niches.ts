export type VesselShape = 'fluted' | 'orb' | 'pebble' | 'ribbed' | 'faceted';

export type AccordIconKey =
  | 'flame'
  | 'droplets'
  | 'wind'
  | 'mountain'
  | 'leaf'
  | 'sun'
  | 'moon'
  | 'gem'
  | 'waves'
  | 'feather'
  | 'sparkles'
  | 'compass';

export interface NicheVessel {
  id: number;
  index: number;
  name: string;
  subtitle: string;
  shape: VesselShape;
  detailImage: string;
  thumbImage: string;
  accentHex: string;
  chordHz: number[];
  /**
   * Desktop [x, y, w, h] coordinates matching public/assets/basalt-wall-clean.webp (2546x1310).
   */
  nicheRect: [number, number, number, number];
  /**
   * Mobile portrait [x, y, w, h] coordinates matching public/assets/basalt-wall-mobile.webp (1200x2150).
   */
  mobileNicheRect: [number, number, number, number];
  /**
   * Desktop crop rect [c0, c1, c2, c3] mapping each wall niche onto detail-1..5.webp.
   */
  detailCrop: [number, number, number, number];
  accords: {
    top: AccordIconKey[];
    heart: AccordIconKey[];
    base: AccordIconKey[];
  };
  intensityBars: number[];
}

const BASE = import.meta.env.BASE_URL || '/';
const assetUrl = (filename: string) => `${BASE}assets/${filename}`;

export const PANORAMIC_WALL_IMAGE = assetUrl('basalt-wall-clean.webp');
export const MOBILE_WALL_IMAGE = assetUrl('basalt-wall-mobile.webp');

export const WALL_DIMENSIONS = {
  desk: {iw: 2546, ih: 1310},
  mob: {iw: 1200, ih: 2150},
};

export const NICHE_VESSELS: NicheVessel[] = [
  {
    id: 1,
    index: 0,
    name: 'Basalte I · Ambre Doré',
    subtitle: 'Warm Resin & Smoked Citrus',
    shape: 'fluted',
    detailImage: assetUrl('detail-1.webp'),
    thumbImage: assetUrl('thumb-1.webp'),
    accentHex: '#d9a45e',
    chordHz: [220, 277.18, 329.63, 440],
    nicheRect: [0.075, 0.088, 0.121, 0.6],
    mobileNicheRect: [0.194, 0.105, 0.254, 0.326],
    detailCrop: [-0.3982, 0.0725, 0.7022, 0.7022],
    accords: {
      top: ['sun', 'wind'],
      heart: ['droplets', 'flame'],
      base: ['mountain', 'gem'],
    },
    intensityBars: [0.58, 0.82, 0.96, 0.74, 0.9, 0.65],
  },
  {
    id: 2,
    index: 1,
    name: 'Basalte II · Rose Minérale',
    subtitle: 'Velvet Petal & Pink Stone',
    shape: 'orb',
    detailImage: assetUrl('detail-2.webp'),
    thumbImage: assetUrl('thumb-2.webp'),
    accentHex: '#e9a9b6',
    chordHz: [246.94, 311.13, 369.99, 493.88],
    nicheRect: [0.258, 0.088, 0.12, 0.6],
    mobileNicheRect: [0.552, 0.105, 0.254, 0.326],
    detailCrop: [-0.2156, 0.0725, 0.7022, 0.7022],
    accords: {
      top: ['sparkles', 'feather'],
      heart: ['droplets', 'moon'],
      base: ['wind', 'gem'],
    },
    intensityBars: [0.72, 0.88, 0.76, 0.94, 0.68, 0.56],
  },
  {
    id: 3,
    index: 2,
    name: 'Basalte III · Mousse Verte',
    subtitle: 'Crushed Moss & Cedar Leaf',
    shape: 'pebble',
    detailImage: assetUrl('detail-3.webp'),
    thumbImage: assetUrl('thumb-3.webp'),
    accentHex: '#b8caa6',
    chordHz: [196, 246.94, 293.66, 392],
    nicheRect: [0.44, 0.088, 0.12, 0.6],
    mobileNicheRect: [0.056, 0.463, 0.254, 0.326],
    detailCrop: [-0.0333, 0.0725, 0.7022, 0.7022],
    accords: {
      top: ['leaf', 'wind'],
      heart: ['mountain', 'droplets'],
      base: ['leaf', 'compass'],
    },
    intensityBars: [0.84, 0.7, 0.92, 0.66, 0.95, 0.74],
  },
  {
    id: 4,
    index: 3,
    name: 'Basalte IV · Brume Marine',
    subtitle: 'Slate Mist & Driftwood',
    shape: 'ribbed',
    detailImage: assetUrl('detail-4.webp'),
    thumbImage: assetUrl('thumb-4.webp'),
    accentHex: '#86a2e6',
    chordHz: [261.63, 329.63, 392, 523.25],
    nicheRect: [0.622, 0.088, 0.12, 0.6],
    mobileNicheRect: [0.373, 0.463, 0.254, 0.326],
    detailCrop: [0.1485, 0.0725, 0.7022, 0.7022],
    accords: {
      top: ['waves', 'wind'],
      heart: ['moon', 'droplets'],
      base: ['mountain', 'feather'],
    },
    intensityBars: [0.5, 0.68, 0.84, 0.9, 0.62, 0.48],
  },
  {
    id: 5,
    index: 4,
    name: 'Basalte V · Braise Rouge',
    subtitle: 'Spiced Ember & Crimson Oud',
    shape: 'faceted',
    detailImage: assetUrl('detail-5.webp'),
    thumbImage: assetUrl('thumb-5.webp'),
    accentHex: '#d0596a',
    chordHz: [174.61, 220, 261.63, 349.23],
    nicheRect: [0.804, 0.088, 0.12, 0.6],
    mobileNicheRect: [0.69, 0.463, 0.254, 0.326],
    detailCrop: [0.3304, 0.0725, 0.7022, 0.7022],
    accords: {
      top: ['flame', 'sparkles'],
      heart: ['droplets', 'sun'],
      base: ['flame', 'gem'],
    },
    intensityBars: [0.74, 0.9, 0.98, 0.86, 0.82, 0.68],
  },
];
