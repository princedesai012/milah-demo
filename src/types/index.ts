export interface DupattaItem {
  id: string;
  name: string;
  shortDescription: string;
  colourFamily: 'Ivory & Neutrals' | 'Burgundy & Reds' | 'Gold & Ochre' | 'Jewel Tones' | 'Pastels';
  styleTag: string;
  swatchHex: string;
  accentHex: string;
  imageUrl: string;
  isDemo: true;
}

export interface UploadedImage {
  file: File;
  previewUrl: string;
  name: string;
  sizeLabel: string;
}

export interface OutfitMatchPayload {
  preferredColour: string;
  outfitDescription: string;
  customerName: string;
  contactInfo: string;
  hasImage: boolean;
  imageName?: string;
}

export interface CustomDyePayload {
  desiredColour: string;
  dyeStyle: string;
  timeline: string;
  notes: string;
  customerName: string;
  contactInfo: string;
  hasImage: boolean;
  imageName?: string;
}
