import { useMemo, useState } from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import { COLOUR_FILTERS, DEMO_DUPATTAS } from '../data/dupattas';
import { DupattaItem } from '../types';
import { ProductCard } from './ProductCard';
import { ProductDetailModal } from './ProductDetailModal';

interface CollectionGridProps {
  onEnquireProduct: (product: DupattaItem) => void;
  onEnquireShortlist: (products: DupattaItem[]) => void;
}

export function CollectionGrid({
  onEnquireProduct,
  onEnquireShortlist,
}: CollectionGridProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeProduct, setActiveProduct] = useState<DupattaItem | null>(null);
  const [shortlistIds, setShortlistIds] = useState<string[]>([]);

  const toggleShortlist = (product: DupattaItem) => {
    setShortlistIds((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id]
    );
  };

  const shortlistedProducts = useMemo(
    () => DEMO_DUPATTAS.filter((item) => shortlistIds.includes(item.id)),
    [shortlistIds]
  );

  const filteredProducts = useMemo(() => {
    if (selectedFilter === 'All') return DEMO_DUPATTAS;
    return DEMO_DUPATTAS.filter((item) => item.colourFamily === selectedFilter);
  }, [selectedFilter]);

  return (
    <section id="collection" className="border-b border-[#E4DBD0] bg-[#FAF7F2] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#8F6E35]">
              Curated Preview (Demo)
            </p>
            <h2 className="font-serif-display mt-2 text-3xl font-medium text-[#2A211F] sm:text-4xl">
              Dupatta Collection
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#544743]">
              Sample styles to illustrate how customers can browse by tone and enquire
              directly. Approved boutique photography and inventory will replace these
              placeholders.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter dupattas by colour family"
          >
            {COLOUR_FILTERS.map((filter) => {
              const active = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  aria-pressed={active}
                  className={`border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'border-[#5C1A24] bg-[#5C1A24] text-[#FAF7F2]'
                      : 'border-[#D4C7B8] bg-[#FAF7F2] text-[#544743] hover:border-[#8F6E35] hover:text-[#2A211F]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {shortlistedProducts.length > 0 && (
          <div className="mt-6 flex flex-col items-start justify-between gap-3 border border-[#C8A464] bg-[#EFEAE1] p-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5 text-sm text-[#2A211F]">
              <Heart className="h-4 w-4 fill-[#5C1A24] text-[#5C1A24]" />
              <span>
                <strong>{shortlistedProducts.length}</strong>{' '}
                {shortlistedProducts.length === 1 ? 'dupatta' : 'dupattas'} shortlisted
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShortlistIds([])}
                className="border border-[#D4C7B8] bg-[#FAF7F2] px-3 py-2 text-xs font-medium text-[#544743] hover:border-[#5C1A24]"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => onEnquireShortlist(shortlistedProducts)}
                className="inline-flex items-center gap-1.5 bg-[#5C1A24] px-4 py-2 text-xs font-medium uppercase tracking-wider text-[#FAF7F2] hover:bg-[#431119]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Enquire About Shortlist
              </button>
            </div>
          </div>
        )}

        {filteredProducts.length === 0 ? (
          <div className="mt-10 border border-[#E4DBD0] bg-[#EFEAE1]/50 p-10 text-center">
            <p className="text-sm text-[#544743]">
              No sample dupattas match this filter.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isShortlisted={shortlistIds.includes(product.id)}
                onToggleShortlist={toggleShortlist}
                onSelect={setActiveProduct}
                onEnquire={onEnquireProduct}
              />
            ))}
          </div>
        )}
      </div>

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onEnquire={onEnquireProduct}
      />
    </section>
  );
}
