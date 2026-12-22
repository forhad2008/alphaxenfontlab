export type LicenseKey = 'desktop' | 'webfont' | 'extended';

export type FontCategory = 'all' | 'sans' | 'display' | 'gothic' | 'serif';

export interface FontSampleInfo {
  topic: string;
  explanation: string;
  highlights: {label: string; detail: string}[];
  specs: string[];
}

export interface FontProduct {
  id: string;
  index: string;
  title: string;
  handle: string;
  buyUrl: string;
  image: string;
  minPrice: number;
  maxPrice: number;
  priceLabel: string;
  fontCount: number;
  hotNew: boolean;
  category: Exclude<FontCategory, 'all'>;
  categoryLabel: string;
  tags: string[];
  description: string;
  sampleInfo: FontSampleInfo;
}

export interface CraftPillar {
  number: string;
  title: string;
  detail: string;
}

export interface LicenseTier {
  label: string;
  coverage: string;
  format: string;
  bestFor: string;
  summary: string;
  pricingNote: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  fontUsed: string;
  category: 'sans' | 'display' | 'gothic';
  outcome: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface QuizQuestion {
  id: string;
  category: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const FOUNDRY_NAME = 'Alphaxen Font Lab';
export const FOUNDRY_DIRECTOR = 'Abdullaha Forhad';
export const FOUNDRY_TAGLINE =
  'Shaping the Future of Typography, One Extraordinary Letterform at a Time.';
export const FOUNDRY_URL =
  'https://www.myfonts.com/collections/alphaxen-font-lab-foundry';
export const FOUNDRY_EMAIL = 'forhadalpha08@gmail.com';
export const FOUNDRY_BEHANCE_URL = 'https://www.behance.net/alphaxen';
export const FOUNDRY_LOGO = `${import.meta.env.BASE_URL || '/'}assets/fonts/foundry-logo.png`;
export const FOUNDRY_BANNER = `${import.meta.env.BASE_URL || '/'}assets/fonts/foundry-banner.jpg`;
export const THEME_STORAGE_KEY = 'alphaxen-theme-v1';

// Verified studio contact details from https://forhad2008.github.io/alphaxenfontlab/
export const WHATSAPP_NUMBER_DISPLAY = '+880 1342 900364';
export const WHATSAPP_NUMBER_RAW = '8801342900364';

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string) {
  return `mailto:${FOUNDRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const fontAsset = (filename: string) =>
  `${import.meta.env.BASE_URL || '/'}assets/fonts/${filename}`;

function formatPriceLabel(min: number, max: number): string {
  const fmt = (n: number) => `$${n.toLocaleString('en-US')}`;
  if (min === max) return fmt(min);
  return `${fmt(min)} – ${fmt(max)}`;
}

export const TOP_16_FONTS: FontProduct[] = [
  {
    id: '139193',
    index: '01',
    title: 'Alphaxen Pirate',
    handle: 'alphaxen-pirate-font-alphaxen-font-lab',
    buyUrl:
      'https://www.myfonts.com/collections/alphaxen-pirate-font-alphaxen-font-lab',
    image: fontAsset('01-alphaxen-pirate.jpg'),
    minPrice: 24,
    maxPrice: 24,
    priceLabel: formatPriceLabel(24, 24),
    fontCount: 24,
    hotNew: false,
    category: 'gothic',
    categoryLabel: 'Blackletter · Gothic',
    tags: ['Blackletter', 'Pirate', 'Gothic Display', 'Medieval', 'Tattoo', 'Fantasy'],
    description:
      'A bold blackletter adventure typeface engineered with chiseled terminals for book covers, posters, apparel, and coffee packaging.',
    sampleInfo: {
      topic: 'Sharp Medieval Contrast Across 24 Styles',
      explanation:
        'Built for commanding headlines where heritage blackletter meets readable modern proportions across print and merchandise.',
      highlights: [
        {label: 'Best Use', detail: 'Magazine mastheads, festival posters, apparel & packaging.'},
        {label: 'Style Range', detail: '24 distinct cuts spanning weight and display variations.'},
        {label: 'License', detail: 'Individual styles starting at $24 USD on MyFonts.'},
      ],
      specs: [
        '24 Font Styles in the Family',
        'Blackletter & Gothic Display Architecture',
        'Optimized for High-Impact Merch & Editorial Covers',
        'Direct Instant Download via MyFonts',
      ],
    },
  },
  {
    id: '141196',
    index: '02',
    title: 'Supremetica',
    handle: 'supremetica-font-alphaxen-font-lab',
    buyUrl:
      'https://www.myfonts.com/collections/supremetica-font-alphaxen-font-lab',
    image: fontAsset('02-supremetica.jpg'),
    minPrice: 29,
    maxPrice: 29,
    priceLabel: formatPriceLabel(29, 29),
    fontCount: 36,
    hotNew: true,
    category: 'sans',
    categoryLabel: 'Geometric Sans',
    tags: ['Geometric Sans', 'Neo-Grotesque', 'Modern', 'Minimalist', 'Variable Font'],
    description:
      'A crisp neo-grotesque geometric sans family crafted for technology brands, mobile interfaces, hardware packaging, and bold headlines.',
    sampleInfo: {
      topic: 'Contemporary Neo-Grotesque Precision',
      explanation:
        'Supremetica balances razor-clean readability at UI sizes with confident geometric authority for product launches and identity systems.',
      highlights: [
        {label: 'Recognition', detail: 'Featured Hot New Font on MyFonts.'},
        {label: 'Style Range', detail: '36 styles covering light editorial to heavy display.'},
        {label: 'License', detail: 'Individual styles starting at $29 USD on MyFonts.'},
      ],
      specs: [
        '36 Comprehensive Weights & Italics',
        'Built for Digital Products, Apps & Wearables',
        'High x-Height for Crisp Micro-Legibility',
        'Companion Variable Font Available',
      ],
    },
  },
  {
    id: '140783',
    index: '03',
    title: 'Phill Formax',
    handle: 'phill-formax-font-alphaxen-font-lab',
    buyUrl:
      'https://www.myfonts.com/collections/phill-formax-font-alphaxen-font-lab',
    image: fontAsset('03-phill-formax.jpg'),
    minPrice: 24,
    maxPrice: 24,
    priceLabel: formatPriceLabel(24, 24),
    fontCount: 144,
    hotNew: true,
    category: 'sans',
    categoryLabel: 'Superfamily Sans',
    tags: ['Creative Modern', 'Superfamily', '144 Styles', 'Display', 'Branding'],
    description:
      'Our flagship 144-style typographic superfamily built to carry complete enterprise brand systems, editorial grids, and campaign identities.',
    sampleInfo: {
      topic: '144 Styles for Total Brand Consistency',
      explanation:
        'Phill Formax gives art directors a massive spectrum of weights and proportions inside one cohesive design language.',
      highlights: [
        {label: 'Recognition', detail: 'Featured Hot New Font on MyFonts.'},
        {label: 'Style Range', detail: '144 coordinated styles for multi-platform publishing.'},
        {label: 'License', detail: 'Individual styles starting at $24 USD on MyFonts.'},
      ],
      specs: [
        '144 Styles — Largest Family in Alphaxen Catalog',
        'Modern Creative & Geometric Construction',
        'Seamless Hierarchy from Display to Caption',
        'Full Commercial Licensing via MyFonts',
      ],
    },
  },
  {
    id: '139833',
    index: '04',
    title: 'Philler Next',
    handle: 'philler-next-font-alphaxen-font-lab',
    buyUrl:
      'https://www.myfonts.com/collections/philler-next-font-alphaxen-font-lab',
    image: fontAsset('04-philler-next.jpg'),
    minPrice: 42,
    maxPrice: 2899,
    priceLabel: formatPriceLabel(42, 2899),
    fontCount: 33,
    hotNew: true,
    category: 'sans',
    categoryLabel: 'Modern Geometric',
    tags: ['Bold', 'Modern', 'Geometric', 'Display', 'Variable', 'Condensed'],
    description:
      'Next-generation geometric display sans with condensed and wide axes, designed for high-velocity tech, motorsport, and global branding.',
    sampleInfo: {
      topic: 'Multi-Width Geometric Powerhouse',
      explanation:
        'From tight condensed poster headlines to monumental variable setups, Philler Next adapts effortlessly to architectural layouts.',
      highlights: [
        {label: 'Recognition', detail: 'Featured Hot New Font on MyFonts.'},
        {label: 'Style Range', detail: '33 styles including Variable options up to complete family.'},
        {label: 'License', detail: 'From $42 single style up to $2,899 full family bundle.'},
      ],
      specs: [
        '33 Precision-Tuned Weights & Widths',
        'Condensed & Display Variants Included',
        'OpenType & Variable Font Engineering',
        'Instant Licensing Checkout on MyFonts',
      ],
    },
  },
  {
    id: '139415',
    index: '05',
    title: 'Alphaxen Douro Valley',
    handle: 'alphaxen-douro-valley-font-alphaxen-font-lab',
    buyUrl:
      'https://www.myfonts.com/collections/alphaxen-douro-valley-font-alphaxen-font-lab',
    image: fontAsset('05-alphaxen-douro-valley.jpg'),
    minPrice: 29,
    maxPrice: 39,
    priceLabel: formatPriceLabel(29, 39),
    fontCount: 16,
    hotNew: false,
    category: 'serif',
    categoryLabel: 'Luxury Editorial Serif',
    tags: ['Elegant Serif', 'Luxury Display', 'Editorial', 'Fashion', 'Magazine'],
    description:
      'An elegant high-contrast editorial serif inspired by timeless luxury houses, wine labels, fashion lookbooks, and refined magazines.',
    sampleInfo: {
      topic: 'Sculpted Serif Elegance for Luxury Branding',
      explanation:
        'Delicate hairlines meet balanced vertical stress, elevating packaging, hospitality identity, and high-fashion spreads.',
      highlights: [
        {label: 'Best Use', detail: 'Wine & perfume labels, fashion editorials, luxury wordmarks.'},
        {label: 'Style Range', detail: '16 refined serif weights and matching italics.'},
        {label: 'License', detail: 'Styles priced $29 – $39 USD on MyFonts.'},
      ],
      specs: [
        '16 Luxury Serif Styles',
        'High-Contrast Editorial Letterforms',
        'Refined Ligatures & Display Proportions',
        'Official MyFonts Commercial EULA',
      ],
    },
  },
  {
    id: '139404',
    index: '06',
    title: 'Alphaxen Bear Plus',
    handle: 'alphaxen-bear-plus-font-alphaxen-font-lab',
    buyUrl:
      'https://www.myfonts.com/collections/alphaxen-bear-plus-font-alphaxen-font-lab',
    image: fontAsset('06-alphaxen-bear-plus.jpg'),
    minPrice: 28,
    maxPrice: 28,
    priceLabel: formatPriceLabel(28, 28),
    fontCount: 1,
    hotNew: false,
    category: 'display',
    categoryLabel: '3D Tactile Display',
    tags: ['Bear Font', 'Furry', 'Animal', '3D Font', 'Textured Display'],
    description:
      'A tactile, playful 3D furry display typeface built to grab instant attention on kids campaigns, toy packaging, and social graphics.',
    sampleInfo: {
      topic: 'Dimensional Furry Character Lettering',
      explanation:
        'Crafted with rich organic texture and playful silhouettes so headlines immediately feel memorable and handcrafted.',
      highlights: [
        {label: 'Best Use', detail: 'Children’s branding, posters, YouTube thumbnails & merch.'},
        {label: 'Style Range', detail: 'Signature textured display master cut.'},
        {label: 'License', detail: '$28 USD on MyFonts.'},
      ],
      specs: [
        'Tactile 3D Textured Display Font',
        'High-Resolution Character Silhouettes',
        'Standout Poster & Packaging Appeal',
        'Direct Purchase on MyFonts',
      ],
    },
  },
  {
    id: '140750',
    index: '07',
    title: 'Popmate',
    handle: 'popmate-font-alphaxen-font-lab',
    buyUrl:
      'https://www.myfonts.com/collections/popmate-font-alphaxen-font-lab',
    image: fontAsset('07-popmate.jpg'),
    minPrice: 24,
    maxPrice: 29,
    priceLabel: formatPriceLabel(24, 29),
    fontCount: 9,
    hotNew: false,
    category: 'display',
    categoryLabel: '3D Bubble Display',
    tags: ['3D Display', 'Bubble Font', 'Multicolor', 'Playful', 'Packaging'],
    description:
      'Inflated 3D bubble lettering with vibrant multicolor personality—made for beverage packaging, playful campaigns, and pop-culture posters.',
    sampleInfo: {
      topic: 'Playful 3D Volume & Color Versatility',
      explanation:
        'Nine dimensional styles let you layer solid, bubble, and multicolor treatments effortlessly in modern graphic workflows.',
      highlights: [
        {label: 'Best Use', detail: 'Snack & drink packaging, stickers, festival graphics.'},
        {label: 'Style Range', detail: '9 energetic styles from clean bubble to 3D color.'},
        {label: 'License', detail: '$24 – $29 USD on MyFonts.'},
      ],
      specs: [
        '9 Bold & Multicolor Bubble Styles',
        'Expressive Rounded Dimensional Forms',
        'Built for Packaging & Campaign Posters',
        'Secure Checkout on MyFonts',
      ],
    },
  },
  {
    id: '140767',
    index: '08',
    title: 'Alovora Modern',
    handle: 'alovora-modern-font-alphaxen-font-lab',
    buyUrl:
      'https://www.myfonts.com/collections/alovora-modern-font-alphaxen-font-lab',
    image: fontAsset('08-alovora-modern.jpg'),
    minPrice: 40,
    maxPrice: 40,
    priceLabel: formatPriceLabel(40, 40),
    fontCount: 48,
    hotNew: false,
    category: 'sans',
    categoryLabel: 'Futuristic Sans',
    tags: ['Modern Sans', 'Geometric', 'Futuristic', 'Tech Font', 'Rounded'],
    description:
      'A sleek 48-style futuristic geometric sans family engineered for SaaS dashboards, AI products, condensed headlines, and global design teams.',
    sampleInfo: {
      topic: '48 Styles Spanning Condensed to Extended',
      explanation:
        'Alovora Modern fuses rounded approachable warmth with crisp futuristic precision across every digital and print touchpoint.',
      highlights: [
        {label: 'Best Use', detail: 'Startups, software UI, hardware identity & pitch decks.'},
        {label: 'Style Range', detail: '48 weights and widths with matching italics.'},
        {label: 'License', detail: '$40 USD per individual style on MyFonts.'},
      ],
      specs: [
        '48 Complete Family Styles',
        'Condensed, Standard & Display Widths',
        'Futuristic Tech & Rounded Geometry',
        'Official MyFonts Download',
      ],
    },
  },
  {
    id: '138632',
    index: '09',
    title: 'Alphaxen Eye',
    handle: 'alphaxen-eye-font-alphaxen-font-lab',
    buyUrl:
      'https://www.myfonts.com/collections/alphaxen-eye-font-alphaxen-font-lab',
    image: fontAsset('09-alphaxen-eye.jpg'),
    minPrice: 21,
    maxPrice: 21,
    priceLabel: formatPriceLabel(21, 21),
    fontCount: 1,
    hotNew: false,
    category: 'display',
    categoryLabel: 'Artistic SVG Display',
    tags: ['Creative', 'Artistic', 'SVG', 'Modern', 'Experimental'],
    description:
      'An experimental SVG artistic display font where surreal organic geometry turns single words into arresting visual statements.',
    sampleInfo: {
      topic: 'Experimental Surrealist Display Art',
      explanation:
        'Designed for album covers, avant-garde exhibition posters, and experimental digital branding that refuses to blend in.',
      highlights: [
        {label: 'Best Use', detail: 'Album art, gallery posters, streetwear drops.'},
        {label: 'Format', detail: 'Creative SVG / experimental display character set.'},
        {label: 'License', detail: '$21 USD on MyFonts.'},
      ],
      specs: [
        '1 Experimental Signature Cut',
        'Artistic SVG Visual Detailing',
        'Distinctive Focal Headline Presence',
        'Available Instantly on MyFonts',
      ],
    },
  },
  {
    id: '141555',
    index: '10',
    title: 'Horrotica',
    handle: 'horrotica-font-alphaxen-font-lab',
    buyUrl:
      'https://www.myfonts.com/collections/horrotica-font-alphaxen-font-lab',
    image: fontAsset('10-horrotica.jpg'),
    minPrice: 30,
    maxPrice: 30,
    priceLabel: formatPriceLabel(30, 30),
    fontCount: 1,
    hotNew: false,
    category: 'gothic',
    categoryLabel: 'Gothic · Dark Display',
    tags: ['Gothic', 'Horror', 'Dark Fantasy', 'Blackletter', 'Brush Display'],
    description:
      'A razor-sharp dark fantasy and horror brush-gothic display font tailored for cinema titles, gaming logos, metal bands, and book jackets.',
    sampleInfo: {
      topic: 'Raw Gothic Tension & Brush Energy',
      explanation:
        'Combines visceral dry-brush edges with menacing blackletter structure for instant atmospheric storytelling.',
      highlights: [
        {label: 'Best Use', detail: 'Film posters, dark fantasy games, band merchandise.'},
        {label: 'Character', detail: 'Dramatic spiked terminals & heavy display weight.'},
        {label: 'License', detail: '$30 USD on MyFonts.'},
      ],
      specs: [
        '1 High-Impact Gothic Horror Cut',
        'Organic Brush & Blackletter Hybrid',
        'Ideal for Posters, Merch & Title Cards',
        'Direct Purchase on MyFonts',
      ],
    },
  },
  {
    id: '138457',
    index: '11',
    title: 'Alphaxen Psychotic Fraktur',
    handle: 'alphaxen-psychotic-fraktur-font-alphaxen-font-lab',
    buyUrl:
      'https://www.myfonts.com/collections/alphaxen-psychotic-fraktur-font-alphaxen-font-lab',
    image: fontAsset('11-alphaxen-psychotic-fraktur.jpg'),
    minPrice: 16,
    maxPrice: 16,
    priceLabel: formatPriceLabel(16, 16),
    fontCount: 4,
    hotNew: false,
    category: 'gothic',
    categoryLabel: 'Fraktur Blackletter',
    tags: ['Blackletter', 'Fraktur', 'Gothic', 'Calligraphic', 'Historical'],
    description:
      'A jagged, calligraphic reimagining of historical Fraktur built across 4 bold cuts for streetwear, tattoo studios, and poster design.',
    sampleInfo: {
      topic: 'Historical Fraktur Rebuilt for Modern Edge',
      explanation:
        'Four sharp calligraphic styles preserve classic rhythm while introducing unapologetic contemporary attitude.',
      highlights: [
        {label: 'Best Use', detail: 'Tattoo lettering, gothic apparel, zines & vinyl sleeves.'},
        {label: 'Style Range', detail: '4 expressive Fraktur display styles.'},
        {label: 'License', detail: 'Accessible pricing at $16 USD on MyFonts.'},
      ],
      specs: [
        '4 Calligraphic Fraktur Styles',
        'Traditional Roots with Modern Sharpness',
        'Great for Logos, Ink & Apparel Graphics',
        'Instant Licensing via MyFonts',
      ],
    },
  },
  {
    id: '138375',
    index: '12',
    title: 'Alphaxen Wolfy',
    handle: 'alphaxen-wolfy-font-alphaxen-font-lab',
    buyUrl:
      'https://www.myfonts.com/collections/alphaxen-wolfy-font-alphaxen-font-lab',
    image: fontAsset('12-alphaxen-wolfy.jpg'),
    minPrice: 10,
    maxPrice: 16,
    priceLabel: formatPriceLabel(10, 16),
    fontCount: 2,
    hotNew: false,
    category: 'gothic',
    categoryLabel: 'Decorative · Tattoo',
    tags: ['Decorative', 'Tattoo', 'Fierce', 'Display', 'Esports'],
    description:
      'Fierce decorative display lettering with sharp angular claws—compact 2-style release ideal for tattoo art, esports emblems, and apparel.',
    sampleInfo: {
      topic: 'Entry-Level Powerhouse for Bold Emblems',
      explanation:
        'Starting at just $10 USD, Alphaxen Wolfy brings unmistakable angular drama to badges, merch, and social branding.',
      highlights: [
        {label: 'Best Use', detail: 'Gaming badges, streetwear graphics, tattoo flashes.'},
        {label: 'Style Range', detail: '2 distinct angular display styles.'},
        {label: 'License', detail: '$10 – $16 USD on MyFonts.'},
      ],
      specs: [
        '2 Fierce Decorative Styles',
        'Most Accessible Entry Price ($10)',
        'Crisp Angular Silhouette at Poster Scale',
        'Official MyFonts Download',
      ],
    },
  },
  {
    id: '139814',
    index: '13',
    title: 'Alovora Next Variable',
    handle: 'alovora-next-font-alphaxen-font-lab',
    buyUrl:
      'https://www.myfonts.com/collections/alovora-next-font-alphaxen-font-lab',
    image: fontAsset('13-alovora-next.jpg'),
    minPrice: 1444,
    maxPrice: 1444,
    priceLabel: formatPriceLabel(1444, 1444),
    fontCount: 1,
    hotNew: false,
    category: 'sans',
    categoryLabel: 'Variable Flagship',
    tags: ['Geometric Sans', 'Variable Font', 'Minimalist', 'Corporate', 'Modern'],
    description:
      'Our enterprise variable font flagship—continuous weight and width interpolation engineered for modern corporate ecosystems and web performance.',
    sampleInfo: {
      topic: 'Fluid Variable Axes for Enterprise Teams',
      explanation:
        'Replace dozens of static font files with a single finely mastered variable font delivering seamless responsive typography.',
      highlights: [
        {label: 'Best Use', detail: 'Design systems, responsive web apps, enterprise branding.'},
        {label: 'Architecture', detail: 'Single variable master replacing a full static matrix.'},
        {label: 'License', detail: '$1,444 USD full variable release on MyFonts.'},
      ],
      specs: [
        'Master Variable Font Technology',
        'Continuous Weight & Proportion Control',
        'Engineered for Corporate & Digital Performance',
        'Direct Licensing on MyFonts',
      ],
    },
  },
  {
    id: '141404',
    index: '14',
    title: 'Supremetica Variable',
    handle: 'supremetica-variable-font-alphaxen-font-lab',
    buyUrl:
      'https://www.myfonts.com/collections/supremetica-variable-font-alphaxen-font-lab',
    image: fontAsset('14-supremetica-variable.jpg'),
    minPrice: 499,
    maxPrice: 499,
    priceLabel: formatPriceLabel(499, 499),
    fontCount: 1,
    hotNew: false,
    category: 'sans',
    categoryLabel: 'Variable Neo-Grotesque',
    tags: ['Geometric Sans', 'Neo-Grotesque', 'Variable Font', 'Minimalist'],
    description:
      'The complete Supremetica neo-grotesque spectrum packed into one responsive variable font file for fluid digital motion and clean editorial grids.',
    sampleInfo: {
      topic: 'Smooth Neo-Grotesque Interpolation',
      explanation:
        'Ideal for creative studios animating weight transitions across hero typography, UI states, and multi-device design systems.',
      highlights: [
        {label: 'Best Use', detail: 'Motion graphics, digital product systems, agencies.'},
        {label: 'Architecture', detail: 'Precision variable master synced to Supremetica.'},
        {label: 'License', detail: '$499 USD variable edition on MyFonts.'},
      ],
      specs: [
        'Full Variable Master Edition',
        'Zero-Jump Responsive Weight Scaling',
        'Minimalist Neo-Grotesque Geometry',
        'Official MyFonts Commercial License',
      ],
    },
  },
  {
    id: '141713',
    index: '15',
    title: 'Philler Modern',
    handle: 'philler-modern-font-alphaxen-font-lab',
    buyUrl:
      'https://www.myfonts.com/collections/philler-modern-font-alphaxen-font-lab',
    image: fontAsset('15-philler-modern.jpg'),
    minPrice: 40,
    maxPrice: 40,
    priceLabel: formatPriceLabel(40, 40),
    fontCount: 36,
    hotNew: false,
    category: 'sans',
    categoryLabel: 'Tech Geometric Sans',
    tags: ['Geometric', 'Sans Serif', 'Display', 'Modern', 'Bold', 'Technology'],
    description:
      'Precision-balanced 36-style geometric sans blending sharp engineering curves with effortless display confidence across tech and editorial design.',
    sampleInfo: {
      topic: '36 Balanced Geometric Styles',
      explanation:
        'Built for bold landing pages, annual reports, architectural wayfinding, and modern technology identity programs.',
      highlights: [
        {label: 'Best Use', detail: 'Tech branding, web headlines, print editorial systems.'},
        {label: 'Style Range', detail: '36 consistent weights and companion italics.'},
        {label: 'License', detail: '$40 USD per style on MyFonts.'},
      ],
      specs: [
        '36 Geometric Sans Serif Styles',
        'Sharp Modern Display Aesthetics',
        'Clean Kerning & Balanced Spacing',
        'Instant Download via MyFonts',
      ],
    },
  },
  {
    id: '140789',
    index: '16',
    title: 'Alphaxen Collection 3d',
    handle: 'alphaxen-collection-3d-font-alphaxen-font-lab',
    buyUrl:
      'https://www.myfonts.com/collections/alphaxen-collection-3d-font-alphaxen-font-lab',
    image: fontAsset('16-alphaxen-collection-3d.jpg'),
    minPrice: 40,
    maxPrice: 40,
    priceLabel: formatPriceLabel(40, 40),
    fontCount: 11,
    hotNew: false,
    category: 'display',
    categoryLabel: '3D Color Collection',
    tags: ['3D Color Font', 'Display', 'Decorative', 'Textured', 'Artistic'],
    description:
      'A curated 11-style 3D color display collection giving creative directors instant sculptural lettering for headlines, posters, and campaigns.',
    sampleInfo: {
      topic: '11 Dimensional Color Styles in One Suite',
      explanation:
        'Skip hours of manual 3D rendering—Alphaxen Collection 3d drops sculptural textures straight into your type tool.',
      highlights: [
        {label: 'Best Use', detail: 'Key visuals, event titles, social campaigns, packaging.'},
        {label: 'Style Range', detail: '11 experimental 3D color display cuts.'},
        {label: 'License', detail: '$40 USD per style on MyFonts.'},
      ],
      specs: [
        '11 3D Color Display Styles',
        'Sculptural Depth & Surface Texture',
        'Ready for High-Resolution Campaigns',
        'Official MyFonts Checkout',
      ],
    },
  },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    number: '01.',
    title: 'Original Experimental Construction',
    detail:
      'Every Alphaxen typeface begins as a fresh structural study—exploring layered forms, unconventional terminals, and bold visual silhouettes that never feel generic.',
  },
  {
    number: '02.',
    title: 'Comprehensive Weight & Width Systems',
    detail:
      'From single-cut experimental SVG art fonts to massive 144-style superfamilies like Phill Formax, each release is engineered to scale across complete brand systems.',
  },
  {
    number: '03.',
    title: 'Variable Font Mastery',
    detail:
      'Flagship releases such as Alovora Next Variable and Supremetica Variable deliver silky weight and width interpolation for responsive digital products.',
  },
  {
    number: '04.',
    title: 'Transparent Commercial Licensing on MyFonts',
    detail:
      'Every font links directly to its official MyFonts buying page with instant downloads, clear Desktop/Webfont/App EULA tiers, and lifetime file access.',
  },
];

export const LICENSE_TIERS: Record<LicenseKey, LicenseTier> = {
  desktop: {
    label: 'Desktop License',
    coverage: 'Print, Logos, Packaging & Static Graphics',
    format: 'OTF / TTF Instant Download',
    bestFor: 'Designers, Brand Studios & Print Teams',
    summary:
      'Install fonts locally in Photoshop, Illustrator, InDesign, and Figma for brand identities, books, posters, apparel, and commercial packaging.',
    pricingNote: 'Starts from $10 – $42 USD per style on MyFonts',
  },
  webfont: {
    label: 'Webfont License',
    coverage: 'Live Websites, Landing Pages & Web Apps',
    format: 'WOFF2 / WOFF Self-Hosted Kit',
    bestFor: 'Product Teams, Agencies & E-Commerce Stores',
    summary:
      'Embed Alphaxen typography directly via @font-face with crisp screen hinting, scalable pageview tiers, and fast load performance.',
    pricingNote: 'Calculated by monthly pageviews directly at MyFonts checkout',
  },
  extended: {
    label: 'App, Broadcast & Custom',
    coverage: 'Mobile Apps, Games, Film & Bespoke Type',
    format: 'Custom EULA + Variable Masters',
    bestFor: 'Global Brands, Game Studios & Publishers',
    summary:
      'License fonts for embedding inside native apps, cinema title sequences, or commission custom character extensions directly from Abdullaha Forhad.',
    pricingNote: 'Direct quote or MyFonts Enterprise licensing available',
  },
};

export const SHOWCASE_REVIEWS: TestimonialItem[] = [
  {
    id: 'r1',
    name: 'Elena Rostova',
    role: 'Creative Director · Nordik Digital',
    fontUsed: 'Supremetica',
    category: 'sans',
    outcome: 'Shipped across 4 global product launches',
    quote:
      'Supremetica gave our hardware and mobile app ecosystem an unmistakable geometric voice. It stays razor-sharp in tiny navigation bars and hits hard at hero scale.',
  },
  {
    id: 'r2',
    name: 'Marcus Vance',
    role: 'Packaging Designer · Blackbeard Roasters',
    fontUsed: 'Alphaxen Pirate',
    category: 'gothic',
    outcome: '3× higher retail shelf visibility',
    quote:
      'Finding a blackletter display font that stays super legible on matte coffee bags and apparel is rare. Alphaxen Pirate nailed the vintage adventure tone immediately.',
  },
  {
    id: 'r3',
    name: 'Sofia Mendes',
    role: 'Brand Strategist · Casa Atelier',
    fontUsed: 'Alphaxen Douro Valley',
    category: 'display',
    outcome: 'Featured in editorial & packaging lookbooks',
    quote:
      'We paired Douro Valley for luxury wordmarks with Popmate for a seasonal drop. Having both refined editorial restraint and bold 3D experimentation in one foundry is rare.',
  },
];

export const FOUNDRY_FAQS: FaqItem[] = [
  {
    id: 'f1',
    question: 'Where do I officially purchase and download Alphaxen Font Lab fonts?',
    answer:
      'Click any font poster image or "Buy on MyFonts" button on this site to open its official MyFonts buying page, where you can select your license tier and download immediately.',
  },
  {
    id: 'f2',
    question: 'Can I use these fonts for commercial logos, apparel, and packaging?',
    answer:
      'Yes. A standard Desktop license purchased on MyFonts covers commercial logos, brand identities, print packaging, posters, books, and apparel merchandise.',
  },
  {
    id: 'f3',
    question: 'What is the difference between a static font family and a Variable Font?',
    answer:
      'Static families like Supremetica (36 styles) ship as individual weight files, while Variable editions like Supremetica Variable and Alovora Next Variable pack smooth continuous weight and width axes into one flexible file.',
  },
  {
    id: 'f4',
    question: 'Can I request custom lettering, logotype refinements, or extended licensing?',
    answer:
      'Yes. Use the Contact page inquiry form to reach Abdullaha Forhad directly for bespoke type commissions, custom glyph sets, or enterprise license guidance.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    category: 'Letter Spacing',
    prompt: 'Adjusting the space specifically between two individual characters (like "A" and "V") is called:',
    options: ['Tracking', 'Kerning', 'Leading', 'Baseline shift'],
    correctIndex: 1,
    explanation:
      'Kerning tunes the visual distance between a specific pair of letters, whereas tracking adjusts spacing uniformly across a whole word or line.',
  },
  {
    id: 'q2',
    category: 'Variable Fonts',
    prompt: 'What is the primary advantage of a Variable Font such as Alovora Next Variable?',
    options: [
      'It only works in print PDFs',
      'Continuous weight/width interpolation in one file',
      'It removes all punctuation glyphs',
      'It converts raster images into vectors',
    ],
    correctIndex: 1,
    explanation:
      'Variable fonts store multiple design axes inside one compact file, allowing smooth animation and precise responsive weight tuning.',
  },
  {
    id: 'q3',
    category: 'Font Classification',
    prompt: 'Alphaxen Pirate and Psychotic Fraktur belong to which historic display category?',
    options: ['Humanist Sans', 'Blackletter / Gothic', 'Monospace', 'Slab Serif'],
    correctIndex: 1,
    explanation:
      'Blackletter (including Fraktur and Gothic display styles) traces back to calligraphic medieval manuscripts with dramatic angular strokes.',
  },
  {
    id: 'q4',
    category: 'Licensing Basics',
    prompt: 'Which MyFonts license covers embedding a font via CSS @font-face on a live website?',
    options: ['Desktop License', 'Webfont License', 'PDF Print Only', 'Trial Preview'],
    correctIndex: 1,
    explanation:
      'A Webfont license provides optimized WOFF2/WOFF files and legal authorization to serve the typeface on live web domains.',
  },
  {
    id: 'q5',
    category: 'Typography Pairing',
    prompt: 'Which pairing creates the strongest editorial contrast for a luxury magazine?',
    options: [
      'Two nearly identical sans serifs',
      'High-contrast serif display + clean geometric sans body',
      'Two heavy 3D bubble fonts together',
      'All-caps gothic for long body paragraphs',
    ],
    correctIndex: 1,
    explanation:
      'Pairing an expressive serif like Alphaxen Douro Valley with a crisp geometric sans like Supremetica creates immediate visual hierarchy.',
  },
  {
    id: 'q6',
    category: 'Line Height',
    prompt: 'The vertical distance between consecutive lines of text (from baseline to baseline) is known as:',
    options: ['X-height', 'Leading', 'Tracking', 'Ascender'],
    correctIndex: 1,
    explanation:
      'Leading (CSS line-height) controls vertical breathing room between lines of copy for effortless reading.',
  },
  {
    id: 'q7',
    category: 'Display Formats',
    prompt: 'What makes SVG color fonts like Alphaxen Eye and 3D collections unique?',
    options: [
      'They store rich texture/color directly inside glyphs',
      'They only support lowercase letters',
      'They cannot exceed 12px size',
      'They require a database server to render',
    ],
    correctIndex: 0,
    explanation:
      'OpenType-SVG fonts allow embedded textures, gradients, and multi-layered color artwork inside scalable font characters.',
  },
  {
    id: 'q8',
    category: 'Micro-Typography',
    prompt: 'Why does a high x-height help a geometric sans like Supremetica on mobile screens?',
    options: [
      'It hides descenders completely',
      'It improves lowercase legibility at small sizes',
      'It narrows every capital letter',
      'It disables italics automatically',
    ],
    correctIndex: 1,
    explanation:
      'A taller x-height keeps lowercase counters open and recognizable at small interface sizes on phones and wearables.',
  },
  {
    id: 'q9',
    category: 'Typographic Numerals',
    prompt: 'Which numeral style keeps columns aligned vertically in price tables and dashboards?',
    options: ['Oldstyle proportional', 'Tabular figures', 'Superscript', 'Swash digits'],
    correctIndex: 1,
    explanation:
      'Tabular numerals give every digit an identical horizontal width so prices and metrics align cleanly in vertical columns.',
  },
  {
    id: 'q10',
    category: 'Superfamilies',
    prompt: 'Why do global brands often choose a 144-style superfamily like Phill Formax?',
    options: [
      'To force every page to use only one weight',
      'To maintain unified voice across every weight & width',
      'Because smaller fonts cannot print in CMYK',
      'To avoid owning a brand logo',
    ],
    correctIndex: 1,
    explanation:
      'A superfamily unites headlines, subheads, captions, and UI labels inside one coherent optical and geometric DNA.',
  },
  {
    id: 'q11',
    category: 'Anatomy',
    prompt: 'The enclosed or partially enclosed negative space inside letters like "o", "e", or "a" is called a:',
    options: ['Counter', 'Stem', 'Serif', 'Ligature'],
    correctIndex: 0,
    explanation:
      'Counters directly affect how open, modern, or breathable a typeface feels at both display and reading sizes.',
  },
  {
    id: 'q12',
    category: 'OpenType Features',
    prompt: 'What is a typographic ligature?',
    options: [
      'Two or more characters joined into a single designed glyph',
      'A broken font file extension',
      'The margin around a book page',
      'A watermark applied to sample PDFs',
    ],
    correctIndex: 0,
    explanation:
      'Ligatures harmonize awkward letter collisions (like "fi" or custom editorial pairs) into seamless sculpted glyphs.',
  },
  {
    id: 'q13',
    category: 'Headline Craft',
    prompt: 'What does `text-wrap: balance` help prevent in multi-line hero headlines?',
    options: [
      'Orphaned single words stranded on the final line',
      'High-DPI rendering on retina displays',
      'Color contrast checks failing',
      'Missing font downloads',
    ],
    correctIndex: 0,
    explanation:
      'Balancing headline line lengths creates even, intentional editorial silhouettes with no lonely trailing word.',
  },
  {
    id: 'q14',
    category: 'File Formats',
    prompt: 'Which webfont format offers the smallest compressed file size for modern browsers?',
    options: ['BMP', 'WOFF2', 'TIFF', 'EPS'],
    correctIndex: 1,
    explanation:
      'WOFF2 uses Brotli compression and is the gold-standard format for fast, crisp modern web typography.',
  },
  {
    id: 'q15',
    category: 'Brand Positioning',
    prompt: 'When selecting a font for packaging or posters, what matters most first?',
    options: [
      'Matching visual character and legibility to the brand tone',
      'Choosing the most obscure file extension',
      'Using as many different fonts as possible',
      'Setting all body text in ultra-thin condensed caps',
    ],
    correctIndex: 0,
    explanation:
      'Great typography balances unmistakable personality with effortless legibility at the intended viewing distance.',
  },
];
