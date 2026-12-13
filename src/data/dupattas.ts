import { DupattaItem } from '../types';

/**
 * Sample/demo dupatta catalogue for owner review.
 * Note: These are placeholder items — not live inventory, pricing, or fabric specifications.
 */
export const DEMO_DUPATTAS: DupattaItem[] = [
  {
    id: 'demo-1',
    name: 'Ivory Zari-Border Drape',
    shortDescription: 'Warm ivory base with subtle antique-gold border detailing for understated festive pairing.',
    colourFamily: 'Ivory & Neutrals',
    styleTag: 'Classic Festive',
    swatchHex: '#F3ECE0',
    accentHex: '#B6914B',
    imageUrl: '/dupattas/demo-1.jpg',
    isDemo: true,
  },
  {
    id: 'demo-2',
    name: 'Deep Burgundy Heritage Drape',
    shortDescription: 'Rich wine-burgundy tone designed to complement ivory, beige, and muted gold ensembles.',
    colourFamily: 'Burgundy & Reds',
    styleTag: 'Bridal & Occasion',
    swatchHex: '#5C1A24',
    accentHex: '#C8A464',
    imageUrl: '/dupattas/demo-2.jpg',
    isDemo: true,
  },
  {
    id: 'demo-3',
    name: 'Antique Gold Tissue Accent',
    shortDescription: 'Soft champagne-gold sheen suitable for eveningwear and tonal ethnic layering.',
    colourFamily: 'Gold & Ochre',
    styleTag: 'Evening Wear',
    swatchHex: '#C7A96B',
    accentHex: '#7A5B2B',
    imageUrl: '/dupattas/demo-3.jpg',
    isDemo: true,
  },
  {
    id: 'demo-4',
    name: 'Muted Rose & Sand Ombre',
    shortDescription: 'Delicate dusty-rose transition into warm sand for daytime celebrations.',
    colourFamily: 'Pastels',
    styleTag: 'Daytime & Mehendi',
    swatchHex: '#D8B4B0',
    accentHex: '#8C5E58',
    imageUrl: '/dupattas/demo-4.jpg',
    isDemo: true,
  },
  {
    id: 'demo-5',
    name: 'Emerald & Antique Border',
    shortDescription: 'Deep jewel-toned green paired with a traditional woven-look border motif.',
    colourFamily: 'Jewel Tones',
    styleTag: 'Traditional',
    swatchHex: '#1F4A3C',
    accentHex: '#B6914B',
    imageUrl: '/dupattas/demo-5.jpg',
    isDemo: true,
  },
  {
    id: 'demo-6',
    name: 'Warm Beige Minimalist Drape',
    shortDescription: 'Clean, versatile neutral drape that pairs effortlessly with bold or embroidered kurtas.',
    colourFamily: 'Ivory & Neutrals',
    styleTag: 'Everyday & Work',
    swatchHex: '#DFD3C3',
    accentHex: '#6E5A4F',
    imageUrl: '/dupattas/demo-6.jpg',
    isDemo: true,
  },
];

export const COLOUR_FILTERS = [
  'All',
  'Ivory & Neutrals',
  'Burgundy & Reds',
  'Gold & Ochre',
  'Jewel Tones',
  'Pastels',
] as const;
