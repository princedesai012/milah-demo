import { MessageCircle } from 'lucide-react';

interface OutfitItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
}

const MILAH_OUTFITS: OutfitItem[] = [
  {
    id: 'outfit-1',
    title: 'Embroidered Neckline Kurta',
    subtitle: 'Subtle metallic & floral handwork',
    imageUrl: '/outfits/outfit-1.jpg',
  },
  {
    id: 'outfit-2',
    title: 'Soft Lemon Chikankari Set',
    subtitle: 'Delicate white threadwork kurta & bottoms',
    imageUrl: '/outfits/outfit-2.jpg',
  },
  {
    id: 'outfit-3',
    title: 'Ivory Collared Chikankari Kurta',
    subtitle: 'Classic everyday & festive ivory',
    imageUrl: '/outfits/outfit-3.jpg',
  },
  {
    id: 'outfit-4',
    title: 'Ivory Embroidered Tunic',
    subtitle: 'Pairs with contrast or tonal dupattas',
    imageUrl: '/outfits/outfit-4.jpg',
  },
  {
    id: 'outfit-5',
    title: 'Rose Pink Chikankari Ensemble',
    subtitle: 'Featured with matching dupatta drape',
    imageUrl: '/outfits/outfit-5.jpg',
  },
];

interface OutfitsShowcaseProps {
  onEnquireOutfit: (outfitTitle: string) => void;
}

export function OutfitsShowcase({ onEnquireOutfit }: OutfitsShowcaseProps) {
  return (
    <section id="outfits" className="border-b border-[#E4DBD0] bg-[#EFEAE1]/40 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8F6E35]">
            Milah Boutique Ensembles
          </p>
          <h2 className="font-serif-display mt-2 text-3xl font-medium text-[#2A211F] sm:text-4xl">
            Outfits &amp; Dupatta Pairing
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#544743]">
            Explore kurtas and ensembles from Milah. Select any outfit to enquire about
            matching dupattas or custom-dyed shades on WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {MILAH_OUTFITS.map((outfit) => (
            <article
              key={outfit.id}
              className="group flex flex-col border border-[#D9CEBF] bg-[#FAF7F2] transition-colors hover:border-[#B6914B]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#EFEAE1]">
                <img
                  src={outfit.imageUrl}
                  alt={outfit.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-serif-display text-lg font-medium text-[#2A211F]">
                  {outfit.title}
                </h3>
                <p className="mt-1 flex-1 text-xs leading-relaxed text-[#544743]">
                  {outfit.subtitle}
                </p>
                <button
                  type="button"
                  onClick={() => onEnquireOutfit(outfit.title)}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 border border-[#5C1A24] px-3 py-2 text-[11px] font-medium uppercase tracking-wider text-[#5C1A24] transition-colors hover:bg-[#5C1A24] hover:text-[#FAF7F2]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Pair a Dupatta
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
