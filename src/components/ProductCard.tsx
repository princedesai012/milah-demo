import { Eye, Heart, MessageCircle } from 'lucide-react';
import { DupattaItem } from '../types';
import { DupattaArtwork } from './DupattaArtwork';

interface ProductCardProps {
  product: DupattaItem;
  isShortlisted?: boolean;
  onToggleShortlist?: (product: DupattaItem) => void;
  onSelect: (product: DupattaItem) => void;
  onEnquire: (product: DupattaItem) => void;
}

export function ProductCard({
  product,
  isShortlisted = false,
  onToggleShortlist,
  onSelect,
  onEnquire,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col border border-[#E4DBD0] bg-[#FAF7F2] transition-colors hover:border-[#B6914B]">
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="relative block w-full text-left focus-visible:outline-none"
        aria-label={`View details for ${product.name}`}
      >
        <div className="overflow-hidden">
          <div className="transition-transform duration-500 group-hover:scale-[1.02]">
            <DupattaArtwork
              name={product.name}
              swatchHex={product.swatchHex}
              accentHex={product.accentHex}
              styleTag={product.styleTag}
              imageUrl={product.imageUrl}
            />
          </div>
        </div>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-[#8F6E35]">
          <span>{product.colourFamily}</span>
          <span className="text-[#7A6A63]">{product.styleTag}</span>
        </div>

        <h3 className="font-serif-display mt-2 text-xl font-medium text-[#2A211F]">
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="text-left hover:text-[#5C1A24]"
          >
            {product.name}
          </button>
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#544743]">
          {product.shortDescription}
        </p>

        <div className="mt-5 flex items-center gap-2.5 border-t border-[#EFEAE1] pt-4">
          <button
            type="button"
            onClick={() => onEnquire(product)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 bg-[#5C1A24] px-3.5 py-2.5 text-xs font-medium uppercase tracking-wider text-[#FAF7F2] transition-colors hover:bg-[#431119]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Enquire on WhatsApp
          </button>
          {onToggleShortlist && (
            <button
              type="button"
              onClick={() => onToggleShortlist(product)}
              aria-label={
                isShortlisted
                  ? `Remove ${product.name} from shortlist`
                  : `Add ${product.name} to shortlist`
              }
              aria-pressed={isShortlisted}
              className={`inline-flex items-center justify-center border p-2.5 transition-colors ${
                isShortlisted
                  ? 'border-[#5C1A24] bg-[#5C1A24]/10 text-[#5C1A24]'
                  : 'border-[#D4C7B8] text-[#544743] hover:border-[#5C1A24] hover:text-[#5C1A24]'
              }`}
            >
              <Heart className={`h-4 w-4 ${isShortlisted ? 'fill-[#5C1A24]' : ''}`} />
            </button>
          )}
          <button
            type="button"
            onClick={() => onSelect(product)}
            aria-label={`Quick view ${product.name}`}
            className="inline-flex items-center justify-center border border-[#D4C7B8] p-2.5 text-[#544743] transition-colors hover:border-[#5C1A24] hover:text-[#5C1A24]"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
