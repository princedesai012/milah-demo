import { useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { DupattaItem } from '../types';
import { DupattaArtwork } from './DupattaArtwork';

interface ProductDetailModalProps {
  product: DupattaItem | null;
  onClose: () => void;
  onEnquire: (product: DupattaItem) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onEnquire,
}: ProductDetailModalProps) {
  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A211F]/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#D4C7B8] bg-[#FAF7F2] shadow-xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-3 top-3 z-10 border border-[#D4C7B8] bg-[#FAF7F2]/90 p-2 text-[#2A211F] transition-colors hover:border-[#5C1A24] hover:text-[#5C1A24]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="bg-[#EFEAE1] p-6">
          <DupattaArtwork
            name={product.name}
            swatchHex={product.swatchHex}
            accentHex={product.accentHex}
            styleTag={product.styleTag}
            imageUrl={product.imageUrl}
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#8F6E35]">
              Sample Catalogue Item
            </p>
            <h2
              id="product-modal-title"
              className="font-serif-display mt-2 text-3xl font-medium text-[#2A211F]"
            >
              {product.name}
            </h2>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="border border-[#D4C7B8] bg-[#EFEAE1] px-2.5 py-1 text-xs text-[#544743]">
                {product.colourFamily}
              </span>
              <span className="border border-[#D4C7B8] bg-[#EFEAE1] px-2.5 py-1 text-xs text-[#544743]">
                {product.styleTag}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#544743]">
              {product.shortDescription}
            </p>

            <div className="mt-6 border-t border-[#E4DBD0] pt-4 text-xs leading-relaxed text-[#6A5C57]">
              <p>
                <strong>Demo Note:</strong> This item is a placeholder example. Final
                availability, fabric options, and pricing are confirmed directly with
                the boutique on WhatsApp.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                onEnquire(product);
                onClose();
              }}
              className="inline-flex w-full items-center justify-center gap-2 bg-[#5C1A24] px-5 py-3 text-xs font-medium uppercase tracking-widest text-[#FAF7F2] transition-colors hover:bg-[#431119]"
            >
              <MessageCircle className="h-4 w-4" />
              Enquire on WhatsApp
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-full border border-[#D4C7B8] px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-[#544743] transition-colors hover:bg-[#EFEAE1]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
