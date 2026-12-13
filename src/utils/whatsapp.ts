import { CustomDyePayload, DupattaItem, OutfitMatchPayload } from '../types';

export type BranchKey = 'adajan' | 'vesu';

export const BOUTIQUE_BRANCHES: Array<{ key: BranchKey; label: string }> = [
  { key: 'adajan', label: 'Milah — Adajan' },
  { key: 'vesu', label: 'Milah — Vesu' },
];

export function getConfiguredWhatsAppNumber(branch?: BranchKey): string {
  const branchRaw =
    branch === 'adajan'
      ? (import.meta.env.VITE_WHATSAPP_ADAJAN as string | undefined)
      : branch === 'vesu'
        ? (import.meta.env.VITE_WHATSAPP_VESU as string | undefined)
        : undefined;
  const raw = branchRaw || (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined);
  if (!raw) return '';
  return raw.replace(/[^\d]/g, '');
}

export function getBrandName(): string {
  return (import.meta.env.VITE_BRAND_NAME as string | undefined)?.trim() || 'Milah by Kolkata Shop';
}

export function buildWhatsAppUrl(message: string, branch?: BranchKey): string | null {
  const number = getConfiguredWhatsAppNumber(branch);
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function formatShortlistEnquiryMessage(products: DupattaItem[]): string {
  const brand = getBrandName();
  const itemsList = products
    .map((p, idx) => `${idx + 1}. ${p.name} (${p.colourFamily} • ${p.styleTag})`)
    .join('\n');
  return [
    `Hello ${brand},`,
    `I have shortlisted these sample dupattas from your demo catalogue:`,
    itemsList,
    `Could you please share available options, pricing, and suitability for my outfit?`,
  ].join('\n');
}

export function formatProductEnquiryMessage(product: DupattaItem): string {
  const brand = getBrandName();
  return [
    `Hello ${brand},`,
    `I am enquiring about this sample dupatta from your demo catalogue:`,
    `- Item: ${product.name} (${product.styleTag})`,
    `- Colour family: ${product.colourFamily}`,
    `Could you please share available options, pricing, and suitability for my outfit?`,
  ].join('\n');
}

export function formatOutfitMatchMessage(payload: OutfitMatchPayload): string {
  const brand = getBrandName();
  const lines = [
    `Hello ${brand},`,
    `I would like help finding a matching dupatta for my outfit.`,
    ``,
    `- Preferred colour: ${payload.preferredColour}`,
    `- Outfit / requirement: ${payload.outfitDescription}`,
  ];
  if (payload.customerName.trim()) {
    lines.push(`- Name: ${payload.customerName.trim()}`);
  }
  if (payload.contactInfo.trim()) {
    lines.push(`- Contact: ${payload.contactInfo.trim()}`);
  }
  if (payload.hasImage) {
    lines.push(
      `- Outfit reference image: ${payload.imageName || 'Attached'} (I will attach this photo directly in WhatsApp)`
    );
  }
  return lines.join('\n');
}

export function formatCustomDyeMessage(payload: CustomDyePayload): string {
  const brand = getBrandName();
  const lines = [
    `Hello ${brand},`,
    `I would like to enquire about a custom-dyed dupatta request (subject to shop confirmation and feasibility).`,
    ``,
    `- Desired colour / shade: ${payload.desiredColour}`,
    `- Dyeing style: ${payload.dyeStyle}`,
    `- Timeline: ${payload.timeline}`,
  ];
  if (payload.notes.trim()) {
    lines.push(`- Notes / outfit details: ${payload.notes.trim()}`);
  }
  if (payload.customerName.trim()) {
    lines.push(`- Name: ${payload.customerName.trim()}`);
  }
  if (payload.contactInfo.trim()) {
    lines.push(`- Contact: ${payload.contactInfo.trim()}`);
  }
  if (payload.hasImage) {
    lines.push(
      `- Outfit reference image: ${payload.imageName || 'Attached'} (I will attach this photo directly in WhatsApp)`
    );
  }
  return lines.join('\n');
}
